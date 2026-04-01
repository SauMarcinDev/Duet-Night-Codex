"use client";

import Link from "next/link";
import { memo, useMemo, useState } from "react";
import { CharacterSkinSelector } from "@/components/codex/common/CharacterSkinSelector";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { VirtualizedCardGrid } from "@/components/codex/archive/VirtualizedCardGrid";
import { usePersistedCharacterSkin } from "@/components/codex/hooks/usePersistedCharacterSkin";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { ReleaseCornerBadge } from "@/components/codex/ReleaseStatusIndicators";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import {
  ROLE_ICON_MAP,
} from "@/components/codex/archive/archiveGridIcons";
import {
  Dictionary,
  getElegantRarityCardBackground,
  getElementIconBase,
  getRarityColor,
  getVariantChipLabel,
  getVividRarityCardBackground,
  GRID_CLASS_NAME,
  PreparedArchiveEntry,
  resolveEntryImageBases,
} from "@/components/codex/archive/archiveGridUtils";
import { getCharacterImageFormats } from "@/lib/media";
import { getNestedTranslation, localizePath } from "@/lib/i18n";
import { getLocalizedArchiveWeaponCategory } from "@/lib/archiveLocalization";
import {
  getCharacterSkinAssetName,
  getCharacterSkinChipLabel,
  getLocalizedCharacterSkinName,
} from "@/lib/characters";
import {
  getCanonicalGeniemonVariantId,
  getLocalizedGeniemonBaseName,
  getLocalizedGeniemonVariantLabel,
  getLocalizedGeniemonVariantName,
} from "@/lib/geniemons";
import { getLocalizedWedgeSimpleName, getWedgeTrackAssetKey } from "@/lib/wedges";
import { ArchiveKind } from "@/lib/archive";

function ArchiveEntryCard({
  preparedEntry,
  kind,
  isCharOrWeapon,
  dictionary,
  disableContentVisibility = false,
}: {
  preparedEntry: PreparedArchiveEntry;
  kind: ArchiveKind;
  isCharOrWeapon: boolean;
  dictionary: Dictionary | undefined;
  disableContentVisibility?: boolean;
}) {
  const { entry, displayName, displaySubtitle, imageBases, internalName, releaseStatus } = preparedEntry;
  const currentLocale = useCurrentLocale();
  const { highContrast, showCharacterSkinSelectors, showInternalIds, showInternalNames, showWedgesSimpleName, useVividRarityTheme } = useCodexSettings();
  const rarityColor = getRarityColor(entry.rarity);
  const isChar = kind === "characters";
  const isGeniemon = kind === "geniemons";
  const characterSkins = kind === "characters" ? entry.characterSkins ?? [] : [];
  const usesRarityTheme = kind === "geniemons" || kind === "wedges" || kind === "items";
  const isConsonanceWeapon = kind === "weapons" && entry.tags.weaponKind === "Consonance";
  const imageVariants = kind === "geniemons" ? entry.imageVariants ?? [] : [];
  const hasVariantChoices = imageVariants.length > 1;
  const hasCharacterSkinChoices = characterSkins.length > 0;
  const [selectedVariantId, setSelectedVariantId] = useState(entry.defaultImageVariantId ?? imageVariants[0]?.id);
  const { selectedSkinId, setSelectedSkinId } = usePersistedCharacterSkin(
    entry.id,
    characterSkins,
    null
  );
  const selectedVariant = imageVariants.find((variant) => variant.id === selectedVariantId) ?? imageVariants[0];
  const selectedSkin = characterSkins.find((skin) => skin.id === selectedSkinId) ?? null;
  const isShinyActiveGeniemon = isGeniemon && entry.tags.category === "Active" && selectedVariant?.id === "shiny";
  const selectedVariantLabel = selectedVariant && hasVariantChoices
    ? getLocalizedGeniemonVariantLabel(dictionary, selectedVariant)
    : "";
  const selectedCharacterSkinName = selectedSkin
    ? getLocalizedCharacterSkinName(dictionary, selectedSkin)
    : null;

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
  const detailVariantId = isGeniemon
    ? getCanonicalGeniemonVariantId(
      {
        defaultVariantId: entry.defaultImageVariantId,
        variants: imageVariants,
      },
      selectedVariant?.id
    )
    : null;
  const detailHref = useMemo(() => {
    const params = new URLSearchParams();
    if (detailVariantId) params.set("variant", detailVariantId);
    if (isChar && selectedSkinId) params.set("skin", selectedSkinId);
    const query = params.toString();
    return localizePath(currentLocale, `/archive/${kind}/${entry.id}${query ? `?${query}` : ""}`);
  }, [currentLocale, detailVariantId, entry.id, isChar, kind, selectedSkinId]);
  const selectedCharacterImageName = isChar && selectedSkin
    ? getCharacterSkinAssetName(entry.head ?? entry.icon, selectedSkin.id, selectedSkin.images?.head)
    : undefined;
  const skinSelectorOptions = [
    {
      id: null,
      label: getNestedTranslation(dictionary ?? {}, "ui.labels.base", "Base") || "Base",
      title: getNestedTranslation(dictionary ?? {}, "ui.labels.base", "Base") || "Base",
    },
    ...characterSkins.map((skin) => ({
      id: skin.id,
      label: getCharacterSkinChipLabel(skin.id),
      title: getLocalizedCharacterSkinName(dictionary, skin) || getCharacterSkinChipLabel(skin.id),
    })),
  ];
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
        ...(disableContentVisibility
          ? {}
          : {
              contentVisibility: "auto",
              contain: "layout paint style",
            }),
      }}
      data-rarity={entry.rarity}
    >
      <div className="absolute inset-0 z-0" style={{ background: cardBg }} />
      <ReleaseCornerBadge badgeKind={releaseStatus.badgeKind} />

      <div className="absolute top-1.5 left-1.5 z-20 flex flex-col gap-1">
        {kind === "wedges" && (entry.trackType || entry.element) ? (
          <div className="flex items-center gap-1">
            {entry.trackType && (
              <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded bg-[rgba(0,0,0,0.45)]">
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
              <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded bg-[rgba(0,0,0,0.45)]">
                <SmartImage
                  bases={[getElementIconBase(entry.element)]}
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
                  <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded bg-[rgba(0,0,0,0.45)]">
                    <SmartImage
                      bases={[getElementIconBase(entry.element)]}
                      alt={entry.element}
                      className="h-5 w-5"
                      formats={["webp"]}
                      fallback={null}
                    />
                  </div>
                )}
                {isConsonanceWeapon && ROLE_ICON_MAP.Consonance && (
                  <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded bg-[rgba(0,0,0,0.45)]">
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
              <div className="archive-card-badge flex h-[26px] w-[26px] items-center justify-center rounded bg-[rgba(0,0,0,0.45)]">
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
          </>
        )}
      </div>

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
          <div className="archive-card-overlay absolute inset-0 z-10 bg-gradient-to-t from-[rgba(0,0,0,0.38)] via-[rgba(0,0,0,0.08)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <SmartImage
            bases={
              isChar
                ? resolveEntryImageBases(kind, entry, selectedCharacterImageName)
                : selectedVariant?.icon
                  ? resolveEntryImageBases(kind, entry, selectedVariant.icon)
                  : imageBases
            }
            alt={
              isChar && selectedCharacterSkinName
                ? `${displayTitle} ${selectedCharacterSkinName}`
                : selectedVariant && selectedVariantLabel
                  ? `${displayTitle} ${selectedVariantLabel}`
                  : displayTitle
            }
            className={`archive-card-media h-full w-full ${isCharOrWeapon ? "object-cover scale-105" : isGeniemon ? "object-contain p-5" : "object-contain p-3"} relative z-0 transition-transform duration-500 group-hover:scale-110`}
            formats={isChar ? getCharacterImageFormats(entry.head ?? entry.icon) : isGeniemon ? ["webp"] : ["webp", "png"]}
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-[rgba(0,0,0,0.2)] text-[9px] text-[rgba(255,255,255,0.35)]">
                {selectedVariant?.icon ?? entry.icon}
              </div>
            }
          />
        </Link>

      {isChar && hasCharacterSkinChoices && showCharacterSkinSelectors && (
        <div className="pointer-events-none absolute inset-x-0 bottom-2 z-30 flex justify-center px-1.5">
          <CharacterSkinSelector
            options={skinSelectorOptions}
              selectedId={selectedSkinId}
              onSelect={setSelectedSkinId}
              className="pointer-events-auto"
              size="micro"
            />
          </div>
        )}
      </div>

      {imageVariants.length > 1 && (
        <div className="absolute inset-x-0 z-30 flex justify-center px-2" style={isGeniemon ? { top: 184 } : undefined}>
          <div className="archive-card-variants flex items-center gap-1 rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(12,10,20,0.88)] px-1.5 py-1">
            {imageVariants.map((variant) => {
              const isSelected = variant.id === selectedVariant?.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  aria-label={`Show ${getLocalizedGeniemonVariantLabel(dictionary, variant)} ${displayTitle}`}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className="min-w-6 rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] transition-all"
                  style={{
                    backgroundColor: isSelected ? (variant.accentColor ?? "rgba(255,255,255,0.18)") : "transparent",
                    color: isSelected ? "#ffffff" : "rgba(255,255,255,0.72)",
                    boxShadow: isSelected ? "0 0 18px rgba(255,255,255,0.18)" : "none",
                  }}
                >
                  {getVariantChipLabel(variant.id, getLocalizedGeniemonVariantLabel(dictionary, variant))}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Link href={detailHref} className="relative z-10 flex flex-grow flex-col">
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

          {entry.rarity && (
            <div className="mt-1.5 flex gap-0.5">
              {[...Array(entry.rarity)].map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 w-1.5 rotate-45 rounded-[1px]"
                  style={{ backgroundColor: rarityColor }}
                />
              ))}
            </div>
          )}
        </div>
      </Link>

      <div className="archive-card-accent absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--accent-gold)] to-[var(--accent-purple)] transition-transform duration-300 group-hover:scale-x-100" />
    </article>
  );
}

const MemoArchiveEntryCard = memo(ArchiveEntryCard);

function ArchivePreparedGrid({
  preparedEntries,
  kind,
  isCharOrWeapon,
  dictionary,
}: {
  preparedEntries: PreparedArchiveEntry[];
  kind: ArchiveKind;
  isCharOrWeapon: boolean;
  dictionary: Dictionary | undefined;
}) {
  const shouldAlwaysVirtualize = kind === "wedges" || kind === "items";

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
      renderMeasurementItem={(preparedEntry) => (
        <MemoArchiveEntryCard
          preparedEntry={preparedEntry}
          kind={kind}
          isCharOrWeapon={isCharOrWeapon}
          dictionary={dictionary}
          disableContentVisibility
        />
      )}
      virtualizationThreshold={shouldAlwaysVirtualize ? 1 : 120}
      measurementCacheKey={`archive-${kind}`}
      estimatedRowHeight={340}
    />
  );
}

const MemoArchivePreparedGrid = memo(ArchivePreparedGrid);

function WeaponArchiveSections({
  preparedEntries,
  kind,
  isCharOrWeapon,
  dictionary,
}: {
  preparedEntries: PreparedArchiveEntry[];
  kind: ArchiveKind;
  isCharOrWeapon: boolean;
  dictionary: Dictionary | undefined;
}) {
  const entriesByCategory = useMemo(
    () => ({
      Melee: preparedEntries.filter((preparedEntry) => preparedEntry.entry.tags.category === "Melee"),
      Ranged: preparedEntries.filter((preparedEntry) => preparedEntry.entry.tags.category === "Ranged"),
    }),
    [preparedEntries]
  );

  return (
    <div className="mt-4 flex flex-col gap-20 pt-2 md:gap-28">
      {["Melee", "Ranged"].map((cat, index) => {
        const catEntries = entriesByCategory[cat as keyof typeof entriesByCategory];
        if (catEntries.length === 0) return null;
        const localizedCategory = getLocalizedArchiveWeaponCategory(dictionary, cat);

        return (
          <div key={cat} className="flex flex-col gap-6">
            {index > 0 && (
              <div className="mb-2 h-px w-full bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent" />
            )}
            <div className="relative flex items-center gap-4">
              <div className="h-8 w-1.5 rounded-full bg-gradient-to-b from-[var(--accent-gold)] to-[var(--accent-purple)]" />
              <h2 className="font-display text-2xl font-bold uppercase italic tracking-tight text-white/95 md:text-3xl">
                {localizedCategory} <span className="font-light not-italic opacity-50">Weapons</span>
              </h2>
              <span className="mb-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white/40">
                {catEntries.length}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-[rgba(255,255,255,0.15)] to-transparent" />

              <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-48 bg-[var(--accent-gold)]/5 blur-[60px]" />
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

export const MemoWeaponArchiveSections = memo(WeaponArchiveSections);
export { MemoArchivePreparedGrid };
