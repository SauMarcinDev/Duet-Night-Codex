import { ArchiveKind, ArchiveListEntry, FilterGroup } from "@/lib/archive";
import {
  getArchiveRarityLabel,
  getLocalizedArchiveWeaponCategory,
  getLocalizedArchiveWeaponKind,
  getLocalizedArchiveWedgeCategory,
} from "@/lib/archiveLocalization";
import { getLocalizedCharacterRoleName } from "@/lib/characters";
import { getElementAssetKey, getLocalizedElementName } from "@/lib/elements";
import {
  getLocalizedGeniemonBaseName,
  getLocalizedGeniemonCategory,
  getLocalizedGeniemonVariantName,
} from "@/lib/geniemons";
import { getNestedTranslation } from "@/lib/i18n";
import { getLocalizedItemCategory, getLocalizedItemNameById, getLocalizedItemType } from "@/lib/items";
import { getCharacterImageBases, getGenericEntityImageBases } from "@/lib/media";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { getLocalizedWeaponType } from "@/lib/weapons";
import { ALL_WEAPON_PREFERENCE } from "@/lib/weapons";
import {
  getLocalizedWedgeModType,
  getLocalizedWedgeName,
  getLocalizedWedgeSuitabilityType,
  getLocalizedWedgeTrackName,
} from "@/lib/wedges";
import {
  DEFAULT_ARCHIVE_STATE,
  FilterState,
  getArchiveStateStorageKey,
  parsePersistedArchiveState,
  SortDirection,
  SortKey,
  TriState,
} from "@/lib/codex-persistence";
import { RARITY_COLORS, WedgeModType, WEDGE_TRACK_ORDER } from "@/types";

export type Dictionary = Record<string, unknown>;

export type PreparedArchiveEntry = {
  entry: ArchiveListEntry;
  displayName: string;
  displaySubtitle: string;
  internalName: string;
  searchText: string;
  sortTagValues: Record<string, string>;
  imageBases: string[];
  releaseStatus: ReturnType<typeof getNormalizedReleaseStatus>;
};

export type SortOption = {
  value: SortKey;
  label: string;
};

export type FilterAvailabilityMap = Record<string, Record<string, boolean>>;

type GroupState = Record<string, TriState>;
type CompiledFilter = {
  key: string;
  includes: Set<string>;
  excludes: Set<string>;
};

export const GRID_CLASS_NAME = `relative z-0 grid grid-cols-2 gap-3
sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5
xl:grid-cols-6 2xl:grid-cols-8`;

export function getWeaponIconLookupKey(option: string): string {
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

export function getArchiveFilterOptionLabel(
  groupKey: string,
  option: string,
  kind: ArchiveKind,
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
    if (kind === "weapons") {
      return getLocalizedArchiveWeaponCategory(dictionary, option);
    }
    const localizedCategory = getNestedTranslation(dictionary ?? {}, `ui.geniemons.categories.${option}`);
    if (localizedCategory) return localizedCategory;
    const localizedItemCategory = getNestedTranslation(dictionary ?? {}, `categories.${option}`);
    if (localizedItemCategory) return localizedItemCategory;
  }

  if (groupKey === "weaponKind") {
    return getLocalizedArchiveWeaponKind(dictionary, option);
  }

  if (groupKey === "wedgeCategory") {
    return getLocalizedArchiveWedgeCategory(dictionary, option);
  }

  if (groupKey === "type") {
    return getLocalizedItemType(dictionary, option);
  }

  if (groupKey === "rarity") {
    return getArchiveRarityLabel(option);
  }

  if (
    groupKey === "preferredMelee"
    || groupKey === "preferredRanged"
    || groupKey === "meleeType"
    || groupKey === "rangedType"
  ) {
    if (option === ALL_WEAPON_PREFERENCE) {
      return getNestedTranslation(dictionary ?? {}, "ui.labels.all", "All") || "All";
    }
    return getLocalizedWeaponType(dictionary, option) || option;
  }

  return option;
}

export function nextTriState(cur: TriState): TriState {
  if (cur === "neutral") return "include";
  if (cur === "include") return "exclude";
  return "neutral";
}

export function toArray(value: string | string[] | undefined): string[] {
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

export function buildCompiledFilters(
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

    const compiledFilter = compileFilter(group.key, filterState[group.key] as GroupState | undefined);
    if (compiledFilter) {
      nextFilters.push(compiledFilter);
    }
  }

  return nextFilters;
}

export function matchesCompiledFilter(value: string | string[] | undefined, filter: CompiledFilter): boolean {
  const values = toArray(value);
  if (filter.includes.size > 0 && !values.some((item) => filter.includes.has(item))) return false;
  if (filter.excludes.size > 0 && values.some((item) => filter.excludes.has(item))) return false;
  return true;
}

export function getEntryFilterValue(entry: ArchiveListEntry, filterKey: string): string | string[] | undefined {
  if (filterKey === "weaponType") {
    return entry.tags.meleeType || entry.tags.rangedType;
  }
  return entry.tags[filterKey];
}

export function getAvailableSortOptions(
  entries: ArchiveListEntry[],
  filterGroups: FilterGroup[],
  dictionary: Dictionary | undefined,
  showInternalIds: boolean,
  showInternalNames: boolean
): SortOption[] {
  const options: SortOption[] = [{
    value: "name",
    label: getNestedTranslation(dictionary ?? {}, "ui.archive.sortOptions.name", "Name") || "Name",
  }];

  if (showInternalIds) {
    options.push({
      value: "id",
      label: getNestedTranslation(dictionary ?? {}, "ui.archive.sortOptions.id", "ID") || "ID",
    });
  }

  if (showInternalNames && entries.some((entry) => typeof entry.tags.internalName === "string")) {
    options.push({
      value: "internalName",
      label: getNestedTranslation(dictionary ?? {}, "ui.archive.sortOptions.internalName", "Internal Name") || "Internal Name",
    });
  }

  for (const group of filterGroups) {
    options.push({
      value: `tag:${group.key}`,
      label: getNestedTranslation(dictionary ?? {}, `ui.archive.filters.${group.key}`, group.label) || group.label,
    });
  }

  return options;
}

export function getSortLabel(sortKey: SortKey, sortOptions: SortOption[]): string {
  return sortOptions.find((option) => option.value === sortKey)?.label || sortOptions[0]?.label || "Name";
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
    const localizedWedgeCategory = wedgeCategory === "Core"
      ? getLocalizedArchiveWedgeCategory(dictionary, wedgeCategory)
      : "";

    return [localizedSuitability, localizedModType, localizedWedgeCategory]
      .filter(Boolean)
      .join(" / ");
  }

  if (kind === "items") {
    const category = typeof entry.tags.category === "string" ? entry.tags.category : "";
    const type = typeof entry.tags.type === "string" ? entry.tags.type : "";
    const localizedCategory = category ? getLocalizedItemCategory(dictionary, category) : "";
    const localizedType = type ? getLocalizedItemType(dictionary, type) : "";
    return [localizedCategory, localizedType].filter(Boolean).join(" / ");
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
  const localizedCategory = category ? getLocalizedArchiveWeaponCategory(dictionary, category) : "";
  const localizedType = rawType ? (getLocalizedWeaponType(dictionary, rawType) || rawType) : "";
  const localizedAttackType = attackType ? getLocalizedAttackType(dictionary, attackType) : "";
  const localizedWeaponKind = weaponKind === "Consonance"
    ? getLocalizedArchiveWeaponKind(dictionary, weaponKind)
    : "";

  return [localizedCategory, localizedType, localizedAttackType, localizedWeaponKind]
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

export function comparePreparedArchiveEntries(
  a: PreparedArchiveEntry,
  b: PreparedArchiveEntry,
  sortKey: SortKey,
  sortDirection: SortDirection
): number {
  let result = 0;
  const aEntry = a.entry;
  const bEntry = b.entry;

  if (sortKey === "id") {
    result = compareArchiveIds(aEntry.dataId ?? aEntry.id, bEntry.dataId ?? bEntry.id);
  } else if (sortKey === "internalName") {
    result = a.internalName.localeCompare(b.internalName);
  } else if (sortKey.startsWith("tag:")) {
    const tagKey = sortKey.slice(4);
    if (tagKey === "trackType") {
      const aTrackIndex = WEDGE_TRACK_ORDER.indexOf(a.sortTagValues[tagKey] as typeof WEDGE_TRACK_ORDER[number]);
      const bTrackIndex = WEDGE_TRACK_ORDER.indexOf(b.sortTagValues[tagKey] as typeof WEDGE_TRACK_ORDER[number]);
      if (aTrackIndex >= 0 && bTrackIndex >= 0) {
        result = aTrackIndex - bTrackIndex;
      } else if (aTrackIndex >= 0) {
        result = -1;
      } else if (bTrackIndex >= 0) {
        result = 1;
      } else {
        result = (a.sortTagValues[tagKey] ?? "").localeCompare(b.sortTagValues[tagKey] ?? "");
      }
    } else {
      result = (a.sortTagValues[tagKey] ?? "").localeCompare(b.sortTagValues[tagKey] ?? "");
    }
  } else {
    result = a.displayName.localeCompare(b.displayName);
  }

  if (result === 0) {
    result = compareArchiveIds(aEntry.dataId ?? aEntry.id, bEntry.dataId ?? bEntry.id);
  }

  if (result === 0) {
    result = a.displayName.localeCompare(b.displayName);
  }

  return sortDirection === "asc" ? result : -result;
}

export function resolveEntryImageBases(kind: ArchiveKind, entry: ArchiveListEntry, imageName?: string): string[] {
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
  });
}

export function getWorkerFilterValues(entry: ArchiveListEntry): Record<string, string[]> {
  const filterValues: Record<string, string[]> = {};

  for (const [key, value] of Object.entries(entry.tags)) {
    filterValues[key] = toArray(value);
  }

  const combinedWeaponType = entry.tags.meleeType || entry.tags.rangedType;
  if (combinedWeaponType) {
    filterValues.weaponType = toArray(combinedWeaponType);
  }

  return filterValues;
}

export function prepareArchiveEntry(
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

export function getVariantChipLabel(label: string): string {
  const normalized = label.trim().toLowerCase();
  if (normalized === "miraculous") return "01";
  if (normalized === "ardent") return "02";
  if (normalized === "shiny") return "03";
  return label.length <= 4 ? label : label.slice(0, 3);
}

export function getVividRarityCardBackground(rarity?: number): string {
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

export function getElegantRarityCardBackground(rarity?: number): string {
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

export function getInitialArchiveState(kind: ArchiveKind) {
  if (typeof window === "undefined") return DEFAULT_ARCHIVE_STATE;

  try {
    const rawState = window.localStorage.getItem(getArchiveStateStorageKey(kind));
    return rawState ? parsePersistedArchiveState(JSON.parse(rawState)) : DEFAULT_ARCHIVE_STATE;
  } catch {
    return DEFAULT_ARCHIVE_STATE;
  }
}

export function getRarityColor(rarity?: number): string {
  if (rarity && rarity in RARITY_COLORS) {
    return RARITY_COLORS[rarity as keyof typeof RARITY_COLORS];
  }
  return "rgba(255,255,255,0.18)";
}

export function getElementIconBase(element: string): string {
  return `/common/elements/${getElementAssetKey(element)}`;
}
