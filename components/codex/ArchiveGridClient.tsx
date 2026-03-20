"use client";

import Link from "next/link";
import { memo, startTransition, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import {
  getLocalizedGeniemonBaseName,
  getLocalizedGeniemonCategory,
  getLocalizedGeniemonVariantName,
} from "@/lib/geniemons";
import { ArchiveKind, ArchiveListEntry, FilterGroup, getKindLabel } from "@/lib/archive";
import { RARITY_COLORS, WedgeModType, WEDGE_TRACK_ORDER } from "@/types";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { getCharacterImageBases, getGenericEntityImageBases, getCharacterImageFormats } from "@/lib/media";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { ReleaseCornerBadge } from "@/components/codex/ReleaseStatusIndicators";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { getNestedTranslation, localizePath } from "@/lib/i18n";
import { getLocalizedWeaponType } from "@/lib/weapons";
import {
  getLocalizedWedgeModType,
  getLocalizedWedgeName,
  getLocalizedWedgeSimpleName,
  getLocalizedWedgeSuitabilityType,
  getLocalizedWedgeTrackName,
  getWedgeTrackAssetKey,
} from "@/lib/wedges";
import { getLocalizedCharacterRoleName } from "@/lib/characters";
import { getElementAssetKey, getLocalizedElementName } from "@/lib/elements";
import { getLocalizedItemCategory, getLocalizedItemNameById } from "@/lib/items";
import { VirtualizedCardGrid } from "@/components/codex/archive/VirtualizedCardGrid";

/* ─── Filter types ─────────────────────────────────────────────────── */
type TriState = "neutral" | "include" | "exclude";
type GroupState = Record<string, TriState>;
type FilterState = Record<string, GroupState>;
type SortKey = string;
type SortDirection = "asc" | "desc";
type SortOption = {
  value: SortKey;
  label: string;
};
type Dictionary = Record<string, unknown>;
type PreparedArchiveEntry = {
  entry: ArchiveListEntry;
  displayName: string;
  displaySubtitle: string;
  internalName: string;
  searchText: string;
  sortTagValues: Record<string, string>;
  imageBases: string[];
  releaseStatus: ReturnType<typeof getNormalizedReleaseStatus>;
};
type CompiledFilter = {
  key: string;
  includes: Set<string>;
  excludes: Set<string>;
};
type FilterAvailabilityMap = Record<string, Record<string, boolean>>;

const GRID_CLASS_NAME = `relative z-0 grid grid-cols-2 gap-3
sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5
xl:grid-cols-6 2xl:grid-cols-8`;

type PersistedArchiveState = {
  search: string;
  filterState: FilterState;
  isFilterOpen: boolean;
  sortKey: SortKey;
  sortDirection: SortDirection;
};

const ARCHIVE_STATE_STORAGE_PREFIX = "archive-grid-state:v1";

/* ─── Shared icon map (keep single source of truth) ──────────────── */
export const ROLE_ICON_MAP: Record<string, string> = {
  DPS: "DPS",
  Support: "Support",
  Consonance: "ConsonanceWeapon",
  WeaponDMG: "WeaponDMG",
  SkillDMG: "SkillDMG",
  Summon: "Summon",
  CrowdControl: "CrowdControl",
  Healing: "Healing",
  Shielding: "Shielding",
  SanityRecovery: "SanityRecovery",
  HPScale: "MaxHP",
  DEFScale: "DEF",
  SanityScale: "MaxSanity",
};

export const WEAPON_ICON_MAP: Record<string, string> = {
  Sword: "WeaponType_Sword",
  Claymore: "WeaponType_Claymore",
  "Dualblade": "WeaponType_Dualblade",
  Katana: "WeaponType_Katana",
  Polearm: "WeaponType_Polearm",
  Swordwhip: "WeaponType_Swordwhip",
  "Crossbow": "WeaponType_Crossbow",
  Pistol: "WeaponType_Pistol",
  "Machinegun": "WeaponType_Machinegun",
  Bow: "WeaponType_Bow",
  Shotgun: "WeaponType_Shotgun",
  "Cannon": "WeaponType_Cannon",
};

export const GENIEMON_CATEGORY_ICON_MAP: Record<string, string> = {
  Active: "Active",
  Inactive: "Inactive",
};

function getWeaponIconLookupKey(option: string): string {
  switch (option) {
    case "Greatsword":
      return "Claymore";
    case "DualBlades":
      return "Dualblade";
    default:
      return option;
  }
}

function getLocalizedAttackType(dictionary: Dictionary | undefined, attackType: string): string {
  const rawLabel = getNestedTranslation(dictionary ?? {}, `attributes.ATK_${attackType}.name`, attackType) || attackType;
  return rawLabel
    .replace(/^ATK\s+/i, "")
    .replace(/^ATQ\s+/i, "")
    .replace(/\s+ATK$/i, "")
    .replace(/\s+ATQ$/i, "")
    .trim();
}

function getArchiveFilterOptionLabel(
  groupKey: string,
  option: string,
  dictionary: Dictionary | undefined,
  useTrackShapeAsName = false,
): string {
  if (groupKey === "modType") {
    return getLocalizedWedgeModType(dictionary, option as WedgeModType) || option;
  }

  if (groupKey === "suitabilityType") {
    return getLocalizedWedgeSuitabilityType(
      dictionary,
      option as Parameters<typeof getLocalizedWedgeSuitabilityType>[1]
    );
  }

  if (groupKey === "trackType") {
    return getLocalizedWedgeTrackName(
      dictionary,
      option as Parameters<typeof getLocalizedWedgeTrackName>[1],
      useTrackShapeAsName,
    ) || option;
  }

  if (groupKey === "role") {
    return getLocalizedCharacterRoleName(dictionary, option);
  }

  if (groupKey === "playStyle") {
    return getNestedTranslation(dictionary ?? {}, `ui.playStyles.${option}`, option) || option;
  }

  if (groupKey === "attackType") {
    return getLocalizedAttackType(dictionary, option);
  }

  if (groupKey === "element" || groupKey === "suitabilityElements") {
    return getLocalizedElementName(dictionary, option);
  }

  if (groupKey === "category") {
    const localizedCategory = getNestedTranslation(dictionary ?? {}, `ui.geniemons.categories.${option}`);
    if (localizedCategory) return localizedCategory;
    const localizedItemCategory = getNestedTranslation(dictionary ?? {}, `categories.${option}`);
    if (localizedItemCategory) return localizedItemCategory;
  }

  if (
    groupKey === "type"
    || groupKey === "preferredMelee"
    || groupKey === "preferredRanged"
    || groupKey === "meleeType"
    || groupKey === "rangedType"
  ) {
    return getLocalizedWeaponType(dictionary, option) || option;
  }

  return option;
}

/* ─── Pure helpers ─────────────────────────────────────────────────── */
function nextTriState(cur: TriState): TriState {
  if (cur === "neutral") return "include";
  if (cur === "include") return "exclude";
  return "neutral";
}

function isTriState(value: unknown): value is TriState {
  return value === "neutral" || value === "include" || value === "exclude";
}

function sanitizeFilterState(value: unknown): FilterState {
  if (!value || typeof value !== "object") return {};

  const nextState: FilterState = {};
  for (const [groupKey, groupValue] of Object.entries(value as Record<string, unknown>)) {
    if (!groupValue || typeof groupValue !== "object") continue;

    const nextGroup: GroupState = {};
    for (const [option, mode] of Object.entries(groupValue as Record<string, unknown>)) {
      if (isTriState(mode)) {
        nextGroup[option] = mode;
      }
    }

    if (Object.keys(nextGroup).length > 0) {
      nextState[groupKey] = nextGroup;
    }
  }

  return nextState;
}

function getArchiveStateStorageKey(kind: ArchiveKind): string {
  return `${ARCHIVE_STATE_STORAGE_PREFIX}:${kind}`;
}

function toArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function compileFilter(key: string, state: GroupState | undefined): CompiledFilter | null {
  if (!state) return null;

  const includes = new Set<string>();
  const excludes = new Set<string>();

  for (const [option, mode] of Object.entries(state)) {
    if (mode === "include") {
      includes.add(option);
    } else if (mode === "exclude") {
      excludes.add(option);
    }
  }

  if (includes.size === 0 && excludes.size === 0) return null;

  return {
    key,
    includes,
    excludes,
  };
}

function buildCompiledFilters(
  filterState: FilterState,
  filterGroups: FilterGroup[],
  kind: ArchiveKind
): CompiledFilter[] {
  const nextFilters: CompiledFilter[] = [];

  if (kind === "weapons") {
    const combinedWeaponTypeState = {
      ...(filterState.meleeType ?? {}),
      ...(filterState.rangedType ?? {}),
    };
    const compiledWeaponType = compileFilter("weaponType", combinedWeaponTypeState);
    if (compiledWeaponType) {
      nextFilters.push(compiledWeaponType);
    }
  }

  for (const group of filterGroups) {
    if (kind === "weapons" && (group.key === "meleeType" || group.key === "rangedType")) {
      continue;
    }

    const compiledFilter = compileFilter(group.key, filterState[group.key]);
    if (compiledFilter) {
      nextFilters.push(compiledFilter);
    }
  }

  return nextFilters;
}

function matchesCompiledFilter(value: string | string[] | undefined, filter: CompiledFilter): boolean {
  const values = toArray(value);
  if (filter.includes.size > 0 && !values.some((item) => filter.includes.has(item))) return false;
  if (filter.excludes.size > 0 && values.some((item) => filter.excludes.has(item))) return false;
  return true;
}

function getEntryFilterValue(entry: ArchiveListEntry, filterKey: string): string | string[] | undefined {
  if (filterKey === "weaponType") {
    return entry.tags.meleeType || entry.tags.rangedType;
  }
  return entry.tags[filterKey];
}

function isSortDirection(value: unknown): value is SortDirection {
  return value === "asc" || value === "desc";
}

function getAvailableSortOptions(
  entries: ArchiveListEntry[],
  filterGroups: FilterGroup[],
  showInternalIds: boolean,
  showInternalNames: boolean
): SortOption[] {
  const options: SortOption[] = [{ value: "name", label: "Name" }];

  if (showInternalIds) {
    options.push({ value: "id", label: "ID" });
  }

  if (showInternalNames && entries.some((entry) => typeof entry.tags.internalName === "string")) {
    options.push({ value: "internalName", label: "Internal Name" });
  }

  for (const group of filterGroups) {
    options.push({
      value: `tag:${group.key}`,
      label: group.label,
    });
  }

  return options;
}

function getSortLabel(sortKey: SortKey, sortOptions: SortOption[]): string {
  return sortOptions.find((option) => option.value === sortKey)?.label || "Name";
}

function getCharacterArchiveName(entry: ArchiveListEntry, dictionary: Dictionary | undefined): string {
  if (!dictionary || !entry.dataId) return entry.title;
  return getNestedTranslation(dictionary, `characters.${entry.dataId}.name`) || entry.title;
}

function getEntryDisplayName(entry: ArchiveListEntry, kind: ArchiveKind, dictionary: Dictionary | undefined): string {
  if (dictionary && kind === "characters") {
    return getCharacterArchiveName(entry, dictionary);
  }
  if (dictionary && kind === "weapons") {
    return getNestedTranslation(dictionary, `weapon.${entry.id}.name`) || entry.title;
  }
  if (dictionary && kind === "geniemons") {
    return getLocalizedGeniemonBaseName(dictionary, { id: entry.id, name: entry.title });
  }
  if (dictionary && kind === "wedges") {
    return getLocalizedWedgeName(dictionary, {
      id: entry.id,
      typeKey: entry.typeKey,
      name: entry.title,
    });
  }
  if (dictionary && kind === "items") {
    return getLocalizedItemNameById(dictionary, entry.dataId ?? entry.id, entry.title);
  }
  return entry.title;
}

function getEntrySortTagValue(entry: ArchiveListEntry, tagKey: string): string {
  const value = entry.tags[tagKey];
  if (Array.isArray(value)) return value.join(" / ");
  return value ?? "";
}

function getEntryInternalName(entry: ArchiveListEntry): string {
  return typeof entry.tags.internalName === "string" ? entry.tags.internalName : "";
}

function getEntryPrimaryTitle(
  entry: ArchiveListEntry,
  kind: ArchiveKind,
  dictionary: Dictionary | undefined,
  showInternalNames: boolean
): string {
  const internalName = getEntryInternalName(entry);
  if (showInternalNames && internalName) {
    return internalName;
  }
  return getEntryDisplayName(entry, kind, dictionary);
}

function getArchiveEntrySubtitle(
  entry: ArchiveListEntry,
  kind: ArchiveKind,
  dictionary: Dictionary | undefined
): string {
  if (kind === "characters") {
    return (entry.roles ?? []).map((role) => getLocalizedCharacterRoleName(dictionary, role)).join(" / ");
  }

  if (kind === "geniemons") {
    return getLocalizedGeniemonCategory(dictionary, entry.subtitle);
  }

  if (kind === "wedges") {
    const suitabilityType = typeof entry.tags.suitabilityType === "string" ? entry.tags.suitabilityType : "";
    const modType = typeof entry.tags.modType === "string" ? entry.tags.modType : "";
    const wedgeCategory = typeof entry.tags.wedgeCategory === "string" ? entry.tags.wedgeCategory : "";
    const localizedSuitability = suitabilityType
      ? getLocalizedWedgeSuitabilityType(
        dictionary,
        suitabilityType as Parameters<typeof getLocalizedWedgeSuitabilityType>[1]
      )
      : "";
    const localizedModType = modType
      ? getLocalizedWedgeModType(dictionary, modType as WedgeModType) || modType
      : "";

    return [localizedSuitability, localizedModType, wedgeCategory === "Core" ? "Core" : ""]
      .filter(Boolean)
      .join(" / ");
  }

  if (kind === "items") {
    return getLocalizedItemCategory(dictionary, entry.subtitle);
  }

  if (kind !== "weapons") return entry.subtitle;

  const category = typeof entry.tags.category === "string" ? entry.tags.category : "";
  const rawType = typeof entry.tags.meleeType === "string"
    ? entry.tags.meleeType
    : typeof entry.tags.rangedType === "string"
      ? entry.tags.rangedType
      : "";
  const attackType = typeof entry.tags.attackType === "string" ? entry.tags.attackType : "";
  const weaponKind = typeof entry.tags.weaponKind === "string" ? entry.tags.weaponKind : "";
  const localizedType = rawType ? (getLocalizedWeaponType(dictionary, rawType) || rawType) : "";

  return [category, localizedType, attackType, weaponKind === "Consonance" ? "Consonance" : ""]
    .filter(Boolean)
    .join(" / ");
}

function compareArchiveIds(a: string, b: string): number {
  const aNumber = Number(a);
  const bNumber = Number(b);
  if (Number.isFinite(aNumber) && Number.isFinite(bNumber)) {
    return aNumber - bNumber;
  }
  return a.localeCompare(b);
}

function compareArchiveEntries(
  a: ArchiveListEntry,
  b: ArchiveListEntry,
  sortKey: SortKey,
  sortDirection: SortDirection,
  kind: ArchiveKind,
  dictionary: Dictionary | undefined
): number {
  let result = 0;

  if (sortKey === "id") {
    result = compareArchiveIds(a.dataId ?? a.id, b.dataId ?? b.id);
  } else if (sortKey === "internalName") {
    result = getEntryInternalName(a).localeCompare(getEntryInternalName(b));
  } else if (sortKey.startsWith("tag:")) {
    const tagKey = sortKey.slice(4);
    if (tagKey === "trackType") {
      const aTrackIndex = WEDGE_TRACK_ORDER.indexOf(getEntrySortTagValue(a, tagKey) as typeof WEDGE_TRACK_ORDER[number]);
      const bTrackIndex = WEDGE_TRACK_ORDER.indexOf(getEntrySortTagValue(b, tagKey) as typeof WEDGE_TRACK_ORDER[number]);
      if (aTrackIndex >= 0 && bTrackIndex >= 0) {
        result = aTrackIndex - bTrackIndex;
      } else if (aTrackIndex >= 0) {
        result = -1;
      } else if (bTrackIndex >= 0) {
        result = 1;
      } else {
        result = getEntrySortTagValue(a, tagKey).localeCompare(getEntrySortTagValue(b, tagKey));
      }
    } else {
      result = getEntrySortTagValue(a, tagKey).localeCompare(getEntrySortTagValue(b, tagKey));
    }
  } else {
    result = getEntryDisplayName(a, kind, dictionary).localeCompare(getEntryDisplayName(b, kind, dictionary));
  }

  if (result === 0) {
    result = compareArchiveIds(a.dataId ?? a.id, b.dataId ?? b.id);
  }

  if (result === 0) {
    result = getEntryDisplayName(a, kind, dictionary).localeCompare(getEntryDisplayName(b, kind, dictionary));
  }

  return sortDirection === "asc" ? result : -result;
}

function resolveEntryImageBases(kind: ArchiveKind, entry: ArchiveListEntry, imageName?: string): string[] {
  if (kind === "characters") {
    const name = typeof entry.tags.internalName === "string" ? entry.tags.internalName : entry.title;
    return getCharacterImageBases(name, entry.head ?? entry.icon);
  }
  if (kind === "weapons") return getGenericEntityImageBases("weapons", entry.icon);
  if (kind === "wedges") return getGenericEntityImageBases("wedges", entry.icon);
  if (kind === "geniemons") return getGenericEntityImageBases("geniemons", imageName ?? entry.icon);
  return getGenericEntityImageBases("items", entry.icon, {
    category: typeof entry.tags.category === "string" ? entry.tags.category : undefined,
    type: typeof entry.tags.type === "string" ? entry.tags.type : undefined,
    subtype: typeof entry.tags.subtype === "string" ? entry.tags.subtype : undefined,
  });
}

function prepareArchiveEntry(
  entry: ArchiveListEntry,
  kind: ArchiveKind,
  dictionary: Dictionary | undefined,
  now: Date | null
): PreparedArchiveEntry {
  const displayName = getEntryDisplayName(entry, kind, dictionary);
  const displaySubtitle = getArchiveEntrySubtitle(entry, kind, dictionary);
  const internalName = getEntryInternalName(entry);
  const variantTitles = kind === "geniemons" && dictionary
    ? (entry.imageVariants ?? []).map((variant) =>
      getLocalizedGeniemonVariantName(dictionary, { id: entry.id, name: entry.title }, variant)
    )
    : [];

  const searchText = [
    displayName,
    internalName,
    entry.id,
    entry.dataId ?? "",
    entry.title,
    entry.subtitle,
    displaySubtitle,
    ...variantTitles,
  ]
    .filter(Boolean)
    .join("\n")
    .toLowerCase();

  const sortTagValues = Object.fromEntries(
    Object.keys(entry.tags).map((tagKey) => [tagKey, getEntrySortTagValue(entry, tagKey)])
  );

  return {
    entry,
    displayName,
    displaySubtitle,
    internalName,
    searchText,
    sortTagValues,
    imageBases: resolveEntryImageBases(kind, entry),
    releaseStatus: getNormalizedReleaseStatus(entry.release, now),
  };
}

function getVariantChipLabel(label: string): string {
  const normalized = label.trim().toLowerCase();
  if (normalized === "miraculous") return "01";
  if (normalized === "ardent") return "02";
  if (normalized === "shiny") return "03";
  return label.length <= 4 ? label : label.slice(0, 3);
}

function getVividRarityCardBackground(rarity?: number): string {
  switch (rarity) {
    case 2:
      return "linear-gradient(180deg, rgba(44,116,71,0.96) 0%, rgba(28,77,50,0.98) 100%)";
    case 3:
      return "linear-gradient(180deg, rgba(56,103,176,0.96) 0%, rgba(35,68,120,0.98) 100%)";
    case 4:
      return "linear-gradient(180deg, rgba(152,86,188,0.96) 0%, rgba(104,52,142,0.98) 100%)";
    case 5:
      return "linear-gradient(180deg, rgba(184,145,54,0.96) 0%, rgba(122,92,25,0.98) 100%)";
    default:
      return "linear-gradient(180deg, rgba(112,118,132,0.92) 0%, rgba(78,84,98,0.97) 100%)";
  }
}

function getElegantRarityCardBackground(rarity?: number): string {
  switch (rarity) {
    case 2:
      return `radial-gradient(circle at 50% 34%, rgba(78, 214, 126, 0.46) 0%, rgba(78, 214, 126, 0.24) 16%, rgba(78, 214, 126, 0.11) 30%, transparent 56%), linear-gradient(180deg, rgba(28,72,56,0.97) 0%, rgba(18,49,38,0.99) 48%, rgba(11,31,24,1) 100%)`;
    case 3:
      return `radial-gradient(circle at 50% 34%, rgba(96, 196, 255, 0.48) 0%, rgba(96, 196, 255, 0.25) 16%, rgba(96, 196, 255, 0.11) 30%, transparent 56%), linear-gradient(180deg, rgba(32,64,110,0.97) 0%, rgba(22,42,80,0.99) 48%, rgba(14,25,56,1) 100%)`;
    case 4:
      return `radial-gradient(circle at 50% 34%, rgba(255, 128, 214, 0.52) 0%, rgba(255, 128, 214, 0.28) 16%, rgba(255, 128, 214, 0.13) 30%, transparent 56%), linear-gradient(180deg, rgba(90,40,102,0.97) 0%, rgba(60,25,76,0.99) 48%, rgba(36,16,52,1) 100%)`;
    case 5:
      return `radial-gradient(circle at 50% 34%, rgba(255, 208, 92, 0.52) 0%, rgba(255, 208, 92, 0.28) 16%, rgba(255, 208, 92, 0.12) 30%, transparent 58%), linear-gradient(180deg, rgba(108,78,30,0.97) 0%, rgba(74,52,20,0.99) 48%, rgba(49,34,13,1) 100%)`;
    default:
      return "radial-gradient(circle at 50% 34%, rgba(232, 236, 242, 0.24) 0%, rgba(232, 236, 242, 0.11) 18%, transparent 42%), linear-gradient(180deg, rgba(76,80,92,0.97) 0%, rgba(54,58,69,0.99) 48%, rgba(34,37,46,1) 100%)";
  }
}

function ArchiveEntryCard({
  preparedEntry,
  kind,
  isCharOrWeapon,
  dictionary,
}: {
  preparedEntry: PreparedArchiveEntry;
  kind: ArchiveKind;
  isCharOrWeapon: boolean;
  dictionary: Dictionary | undefined;
}) {
  const { entry, displayName, displaySubtitle, imageBases, internalName, releaseStatus } = preparedEntry;
  const currentLocale = useCurrentLocale();
  const { highContrast, showInternalIds, showInternalNames, showWedgesSimpleName, useTrackShapeAsName, useVividRarityTheme } = useCodexSettings();
  const rarityColor = entry.rarity ? RARITY_COLORS[entry.rarity] : "rgba(255,255,255,0.18)";
  const isChar = kind === "characters";
  const isGeniemon = kind === "geniemons";
  const usesRarityTheme = kind === "geniemons" || kind === "wedges" || kind === "items";
  const isConsonanceWeapon = kind === "weapons" && entry.tags.weaponKind === "Consonance";
  const imageVariants = kind === "geniemons" ? entry.imageVariants ?? [] : [];
  const [selectedVariantId, setSelectedVariantId] = useState(entry.defaultImageVariantId ?? imageVariants[0]?.id);
  const selectedVariant = imageVariants.find((variant) => variant.id === selectedVariantId) ?? imageVariants[0];
  const isShinyActiveGeniemon = isGeniemon && entry.tags.category === "Active" && selectedVariant?.id === "shiny";

  const cardBg = isCharOrWeapon
    ? "linear-gradient(175deg, rgba(164,111,50,0.85) 0%, rgba(188,133,56,0.95) 100%)"
    : usesRarityTheme
      ? useVividRarityTheme
        ? getVividRarityCardBackground(entry.rarity)
        : getElegantRarityCardBackground(entry.rarity)
      : "linear-gradient(175deg, rgba(83,71,128,0.85) 0%, rgba(67,55,103,0.95) 100%)";

  const displayTitle = isGeniemon && !showInternalNames
    ? dictionary && selectedVariant
      ? getLocalizedGeniemonVariantName(dictionary, { id: entry.id, name: entry.title }, selectedVariant)
      : dictionary
        ? getLocalizedGeniemonBaseName(dictionary, { id: entry.id, name: entry.title })
        : entry.title
    : showInternalNames && internalName
      ? internalName
      : kind === "wedges" && showWedgesSimpleName
        ? getLocalizedWedgeSimpleName(dictionary, {
          id: entry.id,
          name: entry.title,
        }) || displayName
      : displayName;
  const detailHref = isGeniemon && selectedVariant?.id
    ? localizePath(currentLocale, `/archive/${kind}/${entry.id}?variant=${encodeURIComponent(selectedVariant.id)}`)
    : localizePath(currentLocale, `/archive/${kind}/${entry.id}`);
  const infoPanelClass = highContrast
    ? "border-t border-[rgba(255,176,88,0.24)] bg-[linear-gradient(180deg,rgba(38,26,19,0.98)_0%,rgba(24,17,13,0.99)_55%,rgba(13,10,10,1)_100%)] text-[rgba(255,197,110,0.98)]"
    : "border-t border-[rgba(255,255,255,0.1)] bg-[rgba(234,230,218,0.98)] text-[#2c2940]";
  const titleClass = highContrast
    ? "text-[rgba(255,189,98,0.98)] group-hover:text-[rgba(255,214,132,1)]"
    : "group-hover:text-black";
  const subtitleClass = highContrast
    ? "text-[rgba(232,170,95,0.76)]"
    : "opacity-55";
  const idBadgeClass = highContrast
    ? "border-[rgba(255,176,88,0.24)] bg-[rgba(255,176,88,0.12)] text-[rgba(255,197,110,0.88)]"
    : "border-[rgba(44,41,64,0.14)] bg-[rgba(44,41,64,0.06)] text-[rgba(44,41,64,0.7)]";

  return (
    <article
      className="group archive-card relative flex flex-col overflow-hidden rounded-xl
        border transition-all duration-300
        hover:z-20 hover:scale-[1.04]
        hover:shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
      style={{
        borderColor: rarityColor,
        contentVisibility: "auto",
        contain: "layout paint style",
      }}
    >
      {/* Card background */}
      <div className="absolute inset-0 z-0" style={{ background: cardBg }} />
      <ReleaseCornerBadge badgeKind={releaseStatus.badgeKind} />

      {/* Element / track badges */}
      <div className="absolute top-1.5 left-1.5 z-20 flex flex-col gap-1">
        {kind === "wedges" && (entry.trackType || entry.element) ? (
	          <div className="flex items-center gap-1">
	            {entry.trackType && (
		              <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded
			                bg-[rgba(0,0,0,0.45)]">
                <SmartImage
	                  bases={[`/common/polarity/${getWedgeTrackAssetKey(entry.trackType as Parameters<typeof getWedgeTrackAssetKey>[0])}`]}
                  alt={entry.trackType}
                  width={18}
                  height={18}
	                  className="h-4 w-4"
                  formats={["svg"]}
                />
              </div>
            )}
	            {entry.element && (
		              <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded
			                bg-[rgba(0,0,0,0.45)]">
                <SmartImage
                  bases={[`/common/elements/${getElementAssetKey(entry.element)}`]}
                  alt={entry.element}
	                  className="h-5 w-5"
                  formats={["webp"]}
                  fallback={null}
                />
              </div>
            )}
          </div>
        ) : (
          <>
            {(entry.element || isConsonanceWeapon) && (
	              <div className="flex items-center gap-1">
	                {entry.element && (
		                  <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded
			                    bg-[rgba(0,0,0,0.45)]">
                    <SmartImage
                      bases={[`/common/elements/${getElementAssetKey(entry.element)}`]}
                      alt={entry.element}
	                      className="h-5 w-5"
                      formats={["webp"]} fallback={null}
                    />
                  </div>
                )}
	                {isConsonanceWeapon && ROLE_ICON_MAP.Consonance && (
		                  <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded
			                    bg-[rgba(0,0,0,0.45)]">
                    <SmartImage
                      bases={[`/common/role_type/${ROLE_ICON_MAP.Consonance}`]}
                      alt="Consonance"
                      width={16}
                      height={16}
                      formats={["svg"]}
	                      className="h-4 w-4"
                      fallback={null}
                    />
                  </div>
                )}
              </div>
            )}
	            {entry.trackType && (
		              <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded
			                bg-[rgba(0,0,0,0.45)]">
                <SmartImage
	                  bases={[`/common/polarity/${getWedgeTrackAssetKey(entry.trackType as Parameters<typeof getWedgeTrackAssetKey>[0])}`]}
                  alt={entry.trackType} width={18} height={18}
	                  className="h-4 w-4"
                  formats={["svg"]}
                />
              </div>
            )}
          </>
        )}
      </div>

      {/* Image */}
      <div
        className={`relative z-10 overflow-hidden ${isGeniemon ? "flex-none" : "aspect-[3/4]"} ${isShinyActiveGeniemon ? "geniemon-shiny-stage geniemon-shiny-stage-hover" : ""}`}
        style={isGeniemon ? { height: 220, minHeight: 220 } : undefined}
      >
        {isShinyActiveGeniemon && (
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <div className="geniemon-shiny-backdrop" />
            <div className="geniemon-shiny-sweep" />
          </div>
        )}
	        <Link href={detailHref} className="absolute inset-0 z-10 block">
	          <div className="archive-card-overlay absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.38)] via-[rgba(0,0,0,0.08)] to-transparent
	            opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10" />
	          <SmartImage
	            bases={selectedVariant?.icon ? resolveEntryImageBases(kind, entry, selectedVariant.icon) : imageBases}
	            alt={selectedVariant ? `${displayTitle} ${selectedVariant.label}` : displayTitle}
	            className={`archive-card-media h-full w-full ${isCharOrWeapon ? "object-cover scale-105" : isGeniemon ? "object-contain p-5" : "object-contain p-3"}
			              relative z-0 transition-transform duration-500 group-hover:scale-110`}
            formats={isChar ? getCharacterImageFormats(entry.head ?? entry.icon) : isGeniemon ? ["webp"] : ["webp", "png"]}
            fallback={
              <div className="flex h-full w-full items-center justify-center
	                bg-[rgba(0,0,0,0.2)] text-[9px] text-[rgba(255,255,255,0.35)]">
                {selectedVariant?.icon ?? entry.icon}
              </div>
            }
          />
        </Link>
      </div>

      {imageVariants.length > 1 && (
        <div
          className="absolute inset-x-0 z-30 flex justify-center px-2"
          style={isGeniemon ? { top: 184 } : undefined}
        >
		          <div className="archive-card-variants flex items-center gap-1 rounded-full border border-[rgba(255,255,255,0.16)]
		            bg-[rgba(12,10,20,0.88)] px-1.5 py-1">
            {imageVariants.map((variant) => {
              const isSelected = variant.id === selectedVariant?.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  aria-label={`Show ${variant.label} ${displayTitle}`}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className="min-w-6 rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] transition-all"
                  style={{
                    backgroundColor: isSelected ? (variant.accentColor ?? "rgba(255,255,255,0.18)") : "transparent",
                    color: isSelected ? "#ffffff" : "rgba(255,255,255,0.72)",
                    boxShadow: isSelected ? "0 0 18px rgba(255,255,255,0.18)" : "none",
                  }}
                >
                  {getVariantChipLabel(variant.label)}
                </button>
              );
            })}
          </div>
        </div>
      )}

	      <Link href={detailHref} className="relative z-10 flex flex-grow flex-col">
	        {/* Info panel */}
	        <div className={`relative flex flex-grow flex-col px-2 py-2 ${infoPanelClass}`}>
	          <div className="flex items-center gap-1.5">
	            <p className={`line-clamp-1 min-w-0 flex-1 text-[12px] font-bold leading-tight transition-colors ${titleClass}`}>
	              {displayTitle}
	            </p>
	            {showInternalIds && entry.dataId && (
	              <span className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none ${idBadgeClass}`}>
	                {entry.dataId}
	              </span>
	            )}
	          </div>
	          <p className={`mt-0.5 line-clamp-1 text-[9px] font-medium ${subtitleClass}`}>
	            {displaySubtitle}
	          </p>

          {/* Rarity diamonds */}
          {entry.rarity && (
            <div className="mt-1.5 flex gap-0.5">
              {[...Array(entry.rarity)].map((_, i) => (
                <div key={i} className="h-1.5 w-1.5 rotate-45 rounded-[1px]"
                  style={{ backgroundColor: rarityColor }} />
              ))}
            </div>
          )}
        </div>
      </Link>

      {/* Bottom gold accent bar */}
	      <div className="archive-card-accent absolute inset-x-0 bottom-0 h-[2px] scale-x-0 origin-left
	        bg-gradient-to-r from-[var(--accent-gold)] to-[var(--accent-purple)]
	        transition-transform duration-300 group-hover:scale-x-100" />
    </article>
  );
}

const MemoArchiveEntryCard = memo(ArchiveEntryCard);

type ArchivePreparedGridProps = {
  preparedEntries: PreparedArchiveEntry[];
  kind: ArchiveKind;
  isCharOrWeapon: boolean;
  dictionary: Dictionary | undefined;
};

function ArchivePreparedGrid({
  preparedEntries,
  kind,
  isCharOrWeapon,
  dictionary,
}: ArchivePreparedGridProps) {
  return (
    <VirtualizedCardGrid
      items={preparedEntries}
      gridClassName={GRID_CLASS_NAME}
      getItemKey={(preparedEntry) => `${kind}-${preparedEntry.entry.id}`}
      renderItem={(preparedEntry) => (
        <MemoArchiveEntryCard
          preparedEntry={preparedEntry}
          kind={kind}
          isCharOrWeapon={isCharOrWeapon}
          dictionary={dictionary}
        />
      )}
      virtualizationThreshold={120}
      measurementCacheKey={`archive-${kind}`}
    />
  );
}

const MemoArchivePreparedGrid = memo(ArchivePreparedGrid);

type WeaponArchiveSectionsProps = {
  preparedEntries: PreparedArchiveEntry[];
  kind: ArchiveKind;
  isCharOrWeapon: boolean;
  dictionary: Dictionary | undefined;
};

function WeaponArchiveSections({
  preparedEntries,
  kind,
  isCharOrWeapon,
  dictionary,
}: WeaponArchiveSectionsProps) {
  const entriesByCategory = useMemo(
    () => ({
      Melee: preparedEntries.filter((preparedEntry) => preparedEntry.entry.tags.category === "Melee"),
      Ranged: preparedEntries.filter((preparedEntry) => preparedEntry.entry.tags.category === "Ranged"),
    }),
    [preparedEntries]
  );

  return (
    <div className="flex flex-col gap-20 md:gap-28 mt-4 pt-2">
      {["Melee", "Ranged"].map((cat, index) => {
        const catEntries = entriesByCategory[cat as keyof typeof entriesByCategory];
        if (catEntries.length === 0) return null;

        return (
          <div key={cat} className="flex flex-col gap-6">
            {index > 0 && (
              <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent mb-2" />
            )}
            <div className="flex items-center gap-4 relative">
              <div className="h-8 w-1.5 rounded-full bg-gradient-to-b from-[var(--accent-gold)] to-[var(--accent-purple)]" />
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white/95 uppercase italic">
                {cat} <span className="opacity-50 not-italic font-light">Weapons</span>
              </h2>
              <span className="text-[10px] font-bold bg-white/10 px-2 py-0.5 rounded-full text-white/40 mb-1">
                {catEntries.length}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-[rgba(255,255,255,0.15)] to-transparent" />

              <div className="absolute -left-10 -top-10 h-32 w-48 bg-[var(--accent-gold)]/5 blur-[60px] pointer-events-none" />
            </div>
            <MemoArchivePreparedGrid
              preparedEntries={catEntries}
              kind={kind}
              isCharOrWeapon={isCharOrWeapon}
              dictionary={dictionary}
            />
          </div>
        );
      })}
    </div>
  );
}

const MemoWeaponArchiveSections = memo(WeaponArchiveSections);

/* ─── Component ────────────────────────────────────────────────────── */
export function ArchiveGridClient({
  kind,
  entries,
  filterGroups,
  dictionary,
}: {
  kind: ArchiveKind;
  entries: ArchiveListEntry[];
  filterGroups: FilterGroup[];
  dictionary?: Dictionary;
}) {
  const { showUnreleasedContent, showInternalIds, showInternalNames, useTrackShapeAsName } = useCodexSettings();
  const [search, setSearch] = useState("");
  const [filterState, setFilterState] = useState<FilterState>({});
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const [sortMenuPosition, setSortMenuPosition] = useState<{ top: number; left: number; minWidth: number } | null>(null);
  const [loadedStateKind, setLoadedStateKind] = useState<ArchiveKind | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [now] = useState<Date | null>(() => new Date());
  const deferredSearch = useDeferredValue(search);
  const deferredFilterState = useDeferredValue(filterState);
  const sortOptions = useMemo(
    () => getAvailableSortOptions(entries, filterGroups, showInternalIds, showInternalNames),
    [entries, filterGroups, showInternalIds, showInternalNames]
  );
  const sortMenuRef = useRef<HTMLDivElement | null>(null);
  const sortMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const sortMenuListRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      const isInsideTrigger = sortMenuRef.current?.contains(target);
      const isInsideMenu = sortMenuListRef.current?.contains(target);
      if (!isInsideTrigger && !isInsideMenu) {
        setIsSortMenuOpen(false);
      }
    }

    window.addEventListener("mousedown", handlePointerDown);
    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    if (!isSortMenuOpen) return;

    function updateSortMenuPosition() {
      const rect = sortMenuButtonRef.current?.getBoundingClientRect();
      if (!rect) return;

      const minWidth = Math.max(220, Math.round(rect.width));
      const left = Math.min(
        window.innerWidth - minWidth - 12,
        Math.max(12, rect.right - minWidth)
      );

      setSortMenuPosition({
        top: Math.round(rect.bottom + 6),
        left: Math.round(left),
        minWidth,
      });
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsSortMenuOpen(false);
      }
    }

    updateSortMenuPosition();
    window.addEventListener("resize", updateSortMenuPosition);
    window.addEventListener("scroll", updateSortMenuPosition, true);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", updateSortMenuPosition);
      window.removeEventListener("scroll", updateSortMenuPosition, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSortMenuOpen]);

  useEffect(() => {
    const nextState: PersistedArchiveState = {
      search: "",
      filterState: {},
      isFilterOpen: true,
      sortKey: "name",
      sortDirection: "asc",
    };

    try {
      const rawState = window.localStorage.getItem(getArchiveStateStorageKey(kind));
      if (rawState) {
        const parsedState = JSON.parse(rawState) as Partial<PersistedArchiveState>;
        nextState.search = typeof parsedState.search === "string" ? parsedState.search : "";
        nextState.filterState = sanitizeFilterState(parsedState.filterState);
        nextState.isFilterOpen = typeof parsedState.isFilterOpen === "boolean" ? parsedState.isFilterOpen : true;
        nextState.sortKey = typeof parsedState.sortKey === "string" ? parsedState.sortKey : "name";
        nextState.sortDirection = isSortDirection(parsedState.sortDirection) ? parsedState.sortDirection : "asc";
      }
    } catch {
      // Ignore malformed persisted state and fall back to defaults.
    }

    const frame = window.requestAnimationFrame(() => {
      setLoadedStateKind(null);
      setSearch(nextState.search);
      setFilterState(nextState.filterState);
      setIsFilterOpen(nextState.isFilterOpen);
      setSortKey(sortOptions.some((option) => option.value === nextState.sortKey) ? nextState.sortKey : sortOptions[0]?.value ?? "name");
      setSortDirection(nextState.sortDirection);
      setIsSortMenuOpen(false);
      setLoadedStateKind(kind);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [kind, sortOptions]);

  useEffect(() => {
    if (!sortOptions.some((option) => option.value === sortKey)) {
      const frame = window.requestAnimationFrame(() => {
        setSortKey("name");
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [sortKey, sortOptions]);

  useEffect(() => {
    if (loadedStateKind !== kind) return;

    const persistedState: PersistedArchiveState = {
      search,
      filterState,
      isFilterOpen,
      sortKey,
      sortDirection,
    };

    try {
      window.localStorage.setItem(getArchiveStateStorageKey(kind), JSON.stringify(persistedState));
    } catch {
      // Ignore storage write failures.
    }
  }, [filterState, isFilterOpen, kind, loadedStateKind, search, sortDirection, sortKey]);

  const preparedEntries = useMemo(
    () => entries.map((entry) => prepareArchiveEntry(entry, kind, dictionary, now)),
    [dictionary, entries, kind, now]
  );

  const compiledFilters = useMemo(
    () => buildCompiledFilters(deferredFilterState, filterGroups, kind),
    [deferredFilterState, filterGroups, kind]
  );

  const searchablePreparedEntries = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();

    return preparedEntries.filter((preparedEntry) => {
      if (!showUnreleasedContent && !preparedEntry.releaseStatus.isReleased) return false;
      if (query && !preparedEntry.searchText.includes(query)) return false;
      return true;
    });
  }, [deferredSearch, preparedEntries, showUnreleasedContent]);

  const filteredPreparedEntries = useMemo(() => {
    return searchablePreparedEntries.filter((preparedEntry) => {
      for (const filter of compiledFilters) {
        const entryValue = getEntryFilterValue(preparedEntry.entry, filter.key);

        if (!matchesCompiledFilter(entryValue, filter)) {
          return false;
        }
      }

      return true;
    });
  }, [compiledFilters, searchablePreparedEntries]);

  const filterAvailability = useMemo<FilterAvailabilityMap>(() => {
    if (!hasHydrated) return {};

    const availability: FilterAvailabilityMap = {};

    for (const group of filterGroups) {
      const groupAvailability: Record<string, boolean> = {};
      const filterStateWithoutGroup: FilterState = { ...deferredFilterState };
      delete filterStateWithoutGroup[group.key];

      for (const option of group.options) {
        const mode = deferredFilterState[group.key]?.[option] ?? "neutral";
        if (mode !== "neutral") {
          groupAvailability[option] = true;
          continue;
        }

        const nextFilterState: FilterState = {
          ...filterStateWithoutGroup,
          [group.key]: {
            [option]: "include",
          },
        };
        const nextCompiledFilters = buildCompiledFilters(nextFilterState, filterGroups, kind);

        groupAvailability[option] = searchablePreparedEntries.some((preparedEntry) =>
          nextCompiledFilters.every((filter) =>
            matchesCompiledFilter(getEntryFilterValue(preparedEntry.entry, filter.key), filter)
          )
        );
      }

      availability[group.key] = groupAvailability;
    }

    return availability;
  }, [deferredFilterState, filterGroups, hasHydrated, kind, searchablePreparedEntries]);

  const sortedPreparedEntries = useMemo(() => {
    const nextEntries = [...filteredPreparedEntries];

    nextEntries.sort((a, b) => {
      return compareArchiveEntries(a.entry, b.entry, sortKey, sortDirection, kind, dictionary);
    });

    return nextEntries;
  }, [dictionary, filteredPreparedEntries, kind, sortDirection, sortKey]);

  const isCharOrWeapon = kind === "characters" || kind === "weapons";

  function scrollArchiveToTop() {
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function toggleFilter(groupKey: string, option: string) {
    startTransition(() => {
      setFilterState((prev) => {
        const group = prev[groupKey] ?? {};
        return {
          ...prev,
          [groupKey]: { ...group, [option]: nextTriState(group[option] ?? "neutral") },
        };
      });
    });
  }

  function clearFilter(groupKey: string, option: string) {
    startTransition(() => {
      setFilterState((prev) => {
        const group = { ...(prev[groupKey] ?? {}) };
        delete group[option];
        if (Object.keys(group).length === 0) {
          const nextState = { ...prev };
          delete nextState[groupKey];
          return nextState;
        }
        return {
          ...prev,
          [groupKey]: group,
        };
      });
    });
  }

  return (
    <>
      <section ref={sectionRef} className="relative isolate overflow-visible rounded-2xl border border-[var(--panel-border)]
      glass-panel-solid p-5 md:p-6 shadow-2xl fade-up">

        {/* Ambient blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full
          bg-[rgba(140,80,220,0.12)] blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full
          bg-[rgba(184,148,80,0.08)] blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col gap-5">

          {/* ── Header ───────────────────────────────────────────── */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
                <span className="opacity-35">Archive / </span>
                <span className="gradient-text-gold">{getKindLabel(kind)}</span>
              </h1>
              <p className="mt-1 text-sm text-[var(--text-faint)]">
                {sortedPreparedEntries.length} {getKindLabel(kind).toLowerCase()}
                {sortedPreparedEntries.length !== 1 ? "s" : ""} shown
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
              {/* Search */}
              <div className="relative flex-grow md:w-80">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search database…"
                  className="input-field py-2.5 pl-10 pr-4 text-sm"
                />
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgba(255,255,255,0.3)] pointer-events-none">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
              </div>

              {/* Filter toggle */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`btn-ghost ${isFilterOpen ? "active" : ""}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                Filters
              </button>
            </div>
          </div>

          {/* ── Filters ──────────────────────────────────────────── */}
          {isFilterOpen && (
            <div className="relative z-40 space-y-2 rounded-xl border border-[rgba(255,255,255,0.07)]
	            bg-[rgba(0,0,0,0.25)] p-4 shadow-inner
	            animate-in fade-in slide-in-from-top-2 duration-200">

              {filterGroups.map((group) => (
                <div
                  key={group.key}
                  className="flex flex-col gap-1 rounded-lg bg-[rgba(255,255,255,0.01)] px-1.5 py-1 ring-1 ring-inset ring-[rgba(255,255,255,0.025)] md:flex-row md:items-center"
                >
                  {(() => {
                    const localizedGroupLabel = getNestedTranslation(dictionary ?? {}, `ui.archive.filters.${group.key}`, group.label) || group.label;
                    return (
                      <p className="min-w-[130px] text-[9px] font-bold uppercase tracking-[0.2em]
	                  text-[var(--text-faint)] md:text-right md:pr-3">
                        {localizedGroupLabel}
                      </p>
                    );
                  })()}
                  <div className="flex flex-wrap gap-1.5">
                    {group.options.map((option) => {
                      const mode = filterState[group.key]?.[option] ?? "neutral";
                      const isAvailable = filterAvailability[group.key]?.[option] ?? true;
                      const isTrack = group.key === "trackType";
                      const isElement = group.key === "element" || group.key === "suitabilityElements";
                      const isRole = group.key === "role";
                      const isWeaponKind = group.key === "weaponKind";
                      const isWeaponType = group.key === "type" || group.key === "preferredMelee" || group.key === "preferredRanged" || group.key === "meleeType" || group.key === "rangedType";
                      const isWeaponFamily = isWeaponType || group.key === "modType";
                      const isGeniemonCategory = kind === "geniemons" && group.key === "category";
                      const localizedFilterOptionLabel = getArchiveFilterOptionLabel(group.key, option, dictionary, useTrackShapeAsName);
                      const weaponIconLookupKey = getWeaponIconLookupKey(option);

                      const modeClass =
                        mode === "include"
                          ? "border-[rgba(80,220,140,0.5)] bg-[rgba(80,220,140,0.12)] text-white shadow-[0_0_10px_rgba(80,220,140,0.18)]"
                          : mode === "exclude"
                            ? "border-[rgba(240,80,100,0.5)] bg-[rgba(240,80,100,0.12)] text-white shadow-[0_0_10px_rgba(240,80,100,0.18)]"
                            : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-[var(--text-muted)] hover:border-[rgba(255,255,255,0.18)] hover:text-white";
                      const availabilityClass = mode !== "neutral" || isAvailable
                        ? ""
                        : "opacity-45 border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.015)] text-[rgba(185,178,205,0.46)] hover:border-[rgba(255,255,255,0.08)] hover:text-[rgba(215,208,232,0.68)]";
                      const iconOpacityClass = mode === "neutral"
                        ? isAvailable
                          ? "opacity-80"
                          : "opacity-35"
                        : "opacity-100";

                      return (
                        <button
                          key={`${group.key}-${option}`}
                          type="button"
                          onClick={() => toggleFilter(group.key, option)}
                          onContextMenu={(event) => {
                            event.preventDefault();
                            clearFilter(group.key, option);
                          }}
                          title={!isAvailable && mode === "neutral" ? "No matching entries with current filters" : undefined}
                          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1
	                          text-xs font-semibold transition-all duration-150 ${modeClass} ${availabilityClass}`}
                        >
                          {isElement && (
                            <SmartImage
                              bases={[`/common/elements/${getElementAssetKey(option)}`]}
                              alt={option} width={15} height={15} formats={["webp"]}
                              className={`${iconOpacityClass} transition-opacity`}
                            />
                          )}
                          {isTrack && (
                            <SmartImage
                              bases={[`/common/polarity/${getWedgeTrackAssetKey(option as Parameters<typeof getWedgeTrackAssetKey>[0])}`]}
                              alt={option} width={13} height={13} formats={["svg"]}
                              className={`${iconOpacityClass} transition-opacity`}
                            />
                          )}
                          {isRole && ROLE_ICON_MAP[option] && (
                            <SmartImage
                              bases={[`/common/role_type/${ROLE_ICON_MAP[option]}`]}
                              alt={option} width={13} height={13} formats={["svg"]}
                              className={`${iconOpacityClass} transition-opacity`}
                            />
                          )}
                          {isWeaponKind && option === "Consonance" && ROLE_ICON_MAP.Consonance && (
                            <SmartImage
                              bases={[`/common/role_type/${ROLE_ICON_MAP.Consonance}`]}
                              alt={option}
                              width={13}
                              height={13}
                              formats={["svg"]}
                              className={`${iconOpacityClass} transition-opacity`}
                            />
                          )}
                          {isWeaponFamily && WEAPON_ICON_MAP[weaponIconLookupKey] && (
                            <SmartImage
                              bases={[`/common/weapon_type/${WEAPON_ICON_MAP[weaponIconLookupKey]}`]}
                              alt={localizedFilterOptionLabel} width={15} height={15} formats={["svg"]}
                              className={`${iconOpacityClass} transition-opacity`}
                            />
                          )}
                          {isGeniemonCategory && GENIEMON_CATEGORY_ICON_MAP[option] && (
                            <SmartImage
                              bases={[`/common/geniemon/${GENIEMON_CATEGORY_ICON_MAP[option]}`]}
                              alt={option}
                              width={15}
                              height={15}
                              formats={["svg"]}
                              className={`${iconOpacityClass} transition-opacity`}
                            />
                          )}
                          {localizedFilterOptionLabel}
                          {mode !== "neutral" && (
                            <span className="font-bold ml-1">{mode === "include" ? "●" : "×"}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-[rgba(255,255,255,0.05)] pt-2
		              text-[10px] italic text-[rgba(255,255,255,0.25)]">
                <span>{getNestedTranslation(dictionary ?? {}, "ui.archive.help.filterHint", "Click once to include · twice to exclude · third click or right click resets")}</span>
                <button
                  type="button"
                  onClick={() => {
                    startTransition(() => {
                      setFilterState({});
                    });
                  }}
                  className="not-italic font-semibold text-[var(--accent-gold)] opacity-80 transition-opacity hover:opacity-100"
                >
                  {getNestedTranslation(dictionary ?? {}, "ui.archive.actions.clearFilters", "Clear filters")}
                </button>
                <div ref={sortMenuRef} className="ml-auto flex items-center gap-2 not-italic">
                  <div className="relative z-40">
                    <button
                      ref={sortMenuButtonRef}
                      type="button"
                      onClick={() => setIsSortMenuOpen((current) => !current)}
                      className="inline-flex min-w-[148px] items-center justify-between gap-3 rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[rgba(255,255,255,0.22)]"
                      aria-haspopup="listbox"
                      aria-expanded={isSortMenuOpen}
                    >
                      <span className="text-[rgba(255,255,255,0.55)]">Sort by</span>
                      <span>{getSortLabel(sortKey, sortOptions)}</span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-transform ${isSortMenuOpen ? "rotate-180" : ""}`}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      scrollArchiveToTop();
                      startTransition(() => {
                        setSortDirection((current) => current === "asc" ? "desc" : "asc");
                      });
                    }}
                    className="rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[rgba(255,255,255,0.22)]"
                  >
                    {sortDirection === "asc" ? "Asc" : "Desc"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── Grid / Empty state ───────────────────────────────── */}
          {sortedPreparedEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl
	            border-2 border-dashed border-[rgba(255,255,255,0.08)]
	            bg-[rgba(255,255,255,0.01)] py-20 text-[var(--text-muted)]">
              <svg className="mb-4 opacity-15" width="56" height="56" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <p className="text-lg font-light">No entries matched the current filters</p>
              <button
                onClick={() => {
                  startTransition(() => {
                    setFilterState({});
                  });
                }}
                className="mt-4 text-sm font-semibold text-[var(--accent-gold)] underline underline-offset-4 opacity-70 hover:opacity-100 transition-opacity"
              >
                Reset all filters
              </button>
            </div>
          ) : kind === "weapons" ? (
            <MemoWeaponArchiveSections
              preparedEntries={sortedPreparedEntries}
              kind={kind}
              isCharOrWeapon={isCharOrWeapon}
              dictionary={dictionary}
            />
          ) : (
            <MemoArchivePreparedGrid
              preparedEntries={sortedPreparedEntries}
              kind={kind}
              isCharOrWeapon={isCharOrWeapon}
              dictionary={dictionary}
            />
          )}
        </div>
      </section>
      {isSortMenuOpen && sortMenuPosition && typeof document !== "undefined"
        ? createPortal(
          <div
            ref={sortMenuListRef}
            role="listbox"
            className="fixed z-[200] overflow-hidden rounded-lg border"
            style={{
              top: sortMenuPosition.top,
              left: sortMenuPosition.left,
              minWidth: sortMenuPosition.minWidth,
              borderColor: "rgba(255,255,255,0.14)",
              backgroundColor: "rgba(34,23,53,0.98)",
              boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
            }}
          >
            {sortOptions.map((option) => {
              const isSelected = option.value === sortKey;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    scrollArchiveToTop();
                    startTransition(() => {
                      setSortKey(option.value);
                      setIsSortMenuOpen(false);
                    });
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${isSelected
                    ? "bg-[rgba(203,132,46,0.16)] text-white"
                    : "text-[rgba(255,255,255,0.78)] hover:bg-[rgba(255,255,255,0.06)] hover:text-white"
                    }`}
                >
                  <span>{option.label}</span>
                  {isSelected ? <span className="text-[var(--accent-gold)]">Current</span> : null}
                </button>
              );
            })}
          </div>,
          document.body
        )
        : null}
    </>
  );
}


