"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ReleaseNoticeBanner, ReleaseNoticeToggleBadge } from "@/components/codex/ReleaseStatusIndicators";
import { GeniemonSkillBlock, type DetailDictionary } from "@/components/codex/details/simple-entity/common";
import { useHydratedFlag } from "@/components/codex/hooks/useHydratedFlag";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { getElementAssetKey, getLocalizedElementName } from "@/lib/elements";
import {
  applyGeniemonSkillParams,
  getGeniemonVariantById,
  getGeniemonVariants,
  getLocalizedGeniemonCategory,
  getLocalizedGeniemonLocation,
  getLocalizedGeniemonText,
  getLocalizedGeniemonVariantLabel,
  getLocalizedGeniemonVariantName,
} from "@/lib/geniemons";
import {
  getInactiveGeniemonTraitMeta,
  getInactiveGeniemonTraitRarityTheme,
  type InactiveGeniemonTraitRarity,
  isInactiveGeniemonTraitAvailableAtRarity,
  getLocalizedInactiveGeniemonTraitDescription,
  getLocalizedInactiveGeniemonTraitName,
} from "@/lib/geniemonTraits";
import { getNestedTranslation } from "@/lib/i18n";
import { getGenericEntityImageBases, getGeniemonSkillImageBases } from "@/lib/media";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { Geniemon } from "@/types";

const ASCENSION_OPTIONS = [
  { value: 0, label: "Base" },
  { value: 1, label: "A1" },
  { value: 2, label: "A2" },
  { value: 3, label: "A3" },
] as const;

const INACTIVE_TRAIT_RARITY_OPTIONS: ReadonlyArray<{
  value: InactiveGeniemonTraitRarity;
  label: string;
}> = [
  { value: 5, label: "5★" },
  { value: 4, label: "4★" },
  { value: 3, label: "3★" },
] as const;

type GeniemonDetailProps = {
  entity: Geniemon;
  dictionary?: DetailDictionary;
  initialVariantId?: string;
};

export function GeniemonDetail({
  entity,
  dictionary,
  initialVariantId,
}: GeniemonDetailProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showInternalIds, showInternalNames } = useCodexSettings();
  const hasHydrated = useHydratedFlag();
  const [now] = useState<Date | null>(() => new Date());
  const [ascension, setAscension] = useState(0);
  const [selectedTraitRarity, setSelectedTraitRarity] = useState<InactiveGeniemonTraitRarity>(5);
  const variants = useMemo(() => getGeniemonVariants(entity), [entity]);
  const hasVariantChoices = variants.length > 1;
  const resolvedInitialVariantId = useMemo(
    () => getGeniemonVariantById(entity, initialVariantId).id,
    [entity, initialVariantId]
  );
  const [selectedVariantId, setSelectedVariantId] = useState(resolvedInitialVariantId);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setSelectedVariantId(resolvedInitialVariantId);
      setAscension(0);
      setSelectedTraitRarity(5);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [entity, resolvedInitialVariantId, variants]);

  const releaseStatus = useMemo(() => getNormalizedReleaseStatus(entity, now), [entity, now]);
  const localizedElementName = getLocalizedElementName(dictionary, entity.element);
  const localizedCategoryName = getLocalizedGeniemonCategory(dictionary, entity.category);
  const localizedLocationName = getLocalizedGeniemonLocation(dictionary, entity.location);
  const selectedVariant = getGeniemonVariantById(entity, selectedVariantId);
  const selectedVariantLabel = hasVariantChoices
    ? getLocalizedGeniemonVariantLabel(dictionary, selectedVariant)
    : "";
  const displayName = getLocalizedGeniemonVariantName(dictionary, entity, selectedVariant);
  const shouldShowInternalIds = hasHydrated && showInternalIds;
  const shouldShowInternalNames = hasHydrated && showInternalNames;
  const titleName = shouldShowInternalNames && entity.internalName
    ? entity.internalName
    : (displayName || `Geniemon ${entity.id}`);
  const isShinyActiveGeniemon = entity.category === "Active" && selectedVariant.id === "shiny";

  const flavorText = getLocalizedGeniemonText(
    dictionary,
    entity.id,
    "description",
    typeof entity.flavorText === "string" ? entity.flavorText : "Flavor text pending."
  );

  const activeSkillDescription = "activeSkill" in entity
    ? getLocalizedGeniemonText(
      dictionary,
      entity.id,
      "skill",
      typeof entity.activeSkill.description === "string" ? entity.activeSkill.description : ""
    )
    : "";

  const passiveSkillDescription = "activeSkill" in entity
    ? getLocalizedGeniemonText(
      dictionary,
      entity.id,
      "passive",
      typeof entity.passiveSkill.description === "string" ? entity.passiveSkill.description : ""
    )
    : "";

  const resolvedActiveSkillDescription = "activeSkill" in entity
    ? applyGeniemonSkillParams(activeSkillDescription, entity.activeSkill.params, ascension)
    : "";
  const resolvedPassiveSkillDescription = "activeSkill" in entity
    ? applyGeniemonSkillParams(passiveSkillDescription, entity.passiveSkill.params, ascension)
    : "";

  const categoryIcon = `/common/geniemon/${entity.category}`;
  const rarityFilled = entity.rarity;
  const rarityEmpty = Math.max(0, 5 - rarityFilled);
  const selectedTraitRarityTheme = getInactiveGeniemonTraitRarityTheme(selectedTraitRarity);
  const visibleInactiveTraits = useMemo(
    () => "activeSkill" in entity
      ? []
      : entity.traits
        .filter((trait) => isInactiveGeniemonTraitAvailableAtRarity(trait, selectedTraitRarity))
        .slice()
        .reverse(),
    [entity, selectedTraitRarity]
  );
  const handleVariantSelect = useCallback((variantId: string) => {
    setSelectedVariantId(variantId);

    const params = new URLSearchParams(searchParams.toString());
    if (hasVariantChoices) {
      params.set("variant", variantId);
    } else {
      params.delete("variant");
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [hasVariantChoices, pathname, router, searchParams]);

  return (
    <>
      <ReleaseNoticeBanner
        badgeKind={releaseStatus.badgeKind}
        releaseDate={releaseStatus.releaseDate}
        noticeKey={`geniemon:${String(entity.id)}`}
      />

      <section className="relative mx-auto mt-2 h-auto overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[var(--panel-bg)] shadow-2xl md:mt-4">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-[-5%] top-[-10%] h-[70%] w-[60%] bg-[radial-gradient(circle_at_center,rgba(140,80,220,0.09),transparent_60%)] blur-3xl mix-blend-screen" />
          <div className="absolute bottom-[10%] left-[5%] h-[50%] w-[40%] bg-[radial-gradient(circle_at_center,rgba(90,50,170,0.06),transparent_60%)] blur-2xl mix-blend-screen" />
        </div>

        <div className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-2">
          <div className="relative flex min-h-[360px] flex-col overflow-hidden border-b border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.15)] md:min-h-0 md:border-b-0 md:border-r">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(140,80,220,0.13)_0%,transparent_65%)] mix-blend-screen" />

            {isShinyActiveGeniemon && (
              <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <div className="geniemon-shiny-backdrop" />
                <div className="geniemon-shiny-sweep" />
              </div>
            )}

            <div className="absolute left-0 top-0 z-20 flex w-full items-start gap-3 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(0,0,0,0.50)] shadow backdrop-blur-md">
                <SmartImage
                  bases={[categoryIcon]}
                  alt={localizedCategoryName}
                  width={28}
                  height={28}
                  formats={["svg"]}
                  className="h-6 w-6 opacity-90"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center">
                  <ReleaseNoticeToggleBadge
                    badgeKind={releaseStatus.badgeKind}
                    releaseDate={releaseStatus.releaseDate}
                    noticeKey={`geniemon:${String(entity.id)}`}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1
                    className={`line-clamp-2 min-w-0 font-display text-xl font-bold text-white drop-shadow-sm md:line-clamp-none${isShinyActiveGeniemon ? " text-glow-gold" : ""}`}
                  >
                    {titleName}
                  </h1>
                  {shouldShowInternalIds && (
                    <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                      {entity.id}
                    </span>
                  )}
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <span className="flex items-center gap-1 rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                    <SmartImage
                      bases={[`/common/elements/${getElementAssetKey(entity.element)}`]}
                      alt={localizedElementName}
                      width={12}
                      height={12}
                      formats={["webp"]}
                      className="h-3 w-3"
                    />
                    {localizedElementName}
                  </span>

                  <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                    {localizedCategoryName}
                  </span>
                </div>
              </div>
            </div>

            <div
              className={`relative flex h-full min-h-[360px] w-full flex-1 items-center justify-center p-12 pt-24 md:min-h-0${isShinyActiveGeniemon ? " geniemon-shiny-stage" : ""}`}
            >
              <SmartImage
                bases={getGenericEntityImageBases("geniemons", selectedVariant.icon)}
                alt={
                  typeof entity.name === "string"
                    ? (selectedVariantLabel ? `${entity.name} ${selectedVariantLabel}` : entity.name)
                    : String(entity.id)
                }
                className="relative z-10 h-full w-full max-h-[250px] object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.80)] transition-transform duration-500 ease-out"
                formats={["webp"]}
                fallback={<span className="text-white opacity-30">{selectedVariant.icon}</span>}
              />

              {hasVariantChoices && (
                <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.45)] p-1 backdrop-blur-md shadow-xl">
                  {variants.map((variant) => {
                    const isSelected = variant.id === selectedVariant.id;

                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => handleVariantSelect(variant.id)}
                        className="rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all"
                        style={{
                          backgroundColor: isSelected
                            ? (variant.accentColor ?? "rgba(168,100,220,0.25)")
                            : "transparent",
                          color: isSelected ? "#ffffff" : "rgba(255,255,255,0.5)",
                          boxShadow: isSelected
                            ? `0 0 15px ${variant.accentColor ? `${variant.accentColor}44` : "rgba(168,100,220,0.3)"}`
                            : "none",
                        }}
                      >
                        {getLocalizedGeniemonVariantLabel(dictionary, variant)}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.30)] px-4 py-3 backdrop-blur-md">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
                  {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.location", "Location")}
                </span>
                <span className="text-xs font-semibold text-white">{localizedLocationName}</span>
              </div>

              <div className="flex flex-col items-end gap-0.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
                  {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.rarity", "Rarity")}
                </span>
                <span className="text-sm font-bold leading-none tracking-tight text-[var(--accent-gold)] text-glow-gold">
                  {"\u2605".repeat(rarityFilled)}
                  <span className="text-[rgba(240,192,96,0.40)]">{"\u2606".repeat(rarityEmpty)}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 pb-6 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.18)] [&::-webkit-scrollbar]:w-1.5">
            {"activeSkill" in entity ? (
              <>
                <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.60)] p-4 shadow-lg backdrop-blur-md">
                  <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
                    <div className="h-3.5 w-1 rounded-full bg-[var(--accent-purple)]" />
                    {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.ascensionLevel", "Ascension Level")}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {ASCENSION_OPTIONS.map((option) => {
                      const isSelected = option.value === ascension;

                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => setAscension(option.value)}
                          className="rounded-md border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] transition-all"
                          style={{
                            borderColor: isSelected ? "rgba(184,85,224,0.50)" : "rgba(255,255,255,0.10)",
                            backgroundColor: isSelected ? "rgba(168,100,220,0.22)" : "rgba(255,255,255,0.04)",
                            color: isSelected ? "#ffffff" : "var(--text-muted)",
                            boxShadow: isSelected ? "0 0 12px rgba(168,100,220,0.28)" : "none",
                          }}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <GeniemonSkillBlock
                  accentColor="var(--accent-gold)"
                  title={getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.activeSkill", "Active Skill") || "Active Skill"}
                  description={resolvedActiveSkillDescription}
                  cooldown={"cooldown" in entity.activeSkill ? entity.activeSkill.cooldown : undefined}
                  iconBases={entity.activeSkillIcon ? getGeniemonSkillImageBases(entity.activeSkillIcon) : undefined}
                  iconFormats={["webp"]}
                />

                <GeniemonSkillBlock
                  accentColor="var(--accent-purple)"
                  title={getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.passiveSkill", "Passive Skill") || "Passive Skill"}
                  description={resolvedPassiveSkillDescription}
                  iconBases={["/common/geniemon/Passive"]}
                  iconFormats={["svg"]}
                />
              </>
            ) : (
              <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.60)] p-4 shadow-lg backdrop-blur-md">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
                    <div className="h-3.5 w-1 rounded-full bg-[var(--accent-purple)]" />
                    {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.traits", "Traits")}
                  </h2>
                  <TraitRaritySelector
                    selectedRarity={selectedTraitRarity}
                    onSelect={setSelectedTraitRarity}
                  />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {visibleInactiveTraits.map((trait, index) => {
                    const traitMeta = getInactiveGeniemonTraitMeta(trait);
                    const localizedTrait = getLocalizedInactiveGeniemonTraitName(dictionary, trait);
                    const localizedDescription = getLocalizedInactiveGeniemonTraitDescription(
                      dictionary,
                      trait,
                      selectedTraitRarity
                    );

                    return (
                      <div
                        key={`${trait}-${index}`}
                        className="group rounded-xl border px-3 py-3 shadow-sm transition-all"
                        style={{
                          borderColor: selectedTraitRarityTheme.borderColor,
                          backgroundColor: selectedTraitRarityTheme.backgroundColor,
                          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.03), 0 0 20px ${selectedTraitRarityTheme.glowColor}`,
                        }}
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <TraitIconBadge
                            iconPath={traitMeta?.iconPath}
                            accentColor={selectedTraitRarityTheme.accentColor}
                            glowColor={selectedTraitRarityTheme.glowColor}
                            label={localizedTrait}
                          />

                          <div className="min-w-0 flex-1">
                            <p
                              className="line-clamp-1 text-sm font-semibold tracking-[0.01em]"
                              style={{ color: selectedTraitRarityTheme.accentColor }}
                            >
                              {localizedTrait}
                            </p>
                            {localizedDescription ? (
                              <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-[rgba(255,255,255,0.68)]">
                                {localizedDescription}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedVariant.description && (
              <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(25,18,45,0.45)] px-4 py-3 shadow-md backdrop-blur-md">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">Variant Note</p>
                <p className="text-sm text-[rgba(255,255,255,0.72)]">{selectedVariant.description}</p>
              </div>
            )}

            <div className="rounded-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(12,8,25,0.55)] px-4 py-4 shadow-inner backdrop-blur-md">
              <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--text-faint)]">
                {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.fieldNotes", "Field Notes")}
              </p>
              <p className="text-sm italic leading-relaxed text-[var(--text-muted)]">
                &ldquo;{flavorText}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function TraitRaritySelector({
  selectedRarity,
  onSelect,
}: {
  selectedRarity: InactiveGeniemonTraitRarity;
  onSelect: (rarity: InactiveGeniemonTraitRarity) => void;
}) {
  return (
    <div className="flex items-center gap-0.5 rounded-full border border-[rgba(229,180,92,0.18)] bg-[linear-gradient(180deg,rgba(49,35,18,0.8)_0%,rgba(24,17,10,0.86)_100%)] p-0.5 shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
      {INACTIVE_TRAIT_RARITY_OPTIONS.map((option) => {
        const isSelected = option.value === selectedRarity;
        const theme = getInactiveGeniemonTraitRarityTheme(option.value);

        return (
          <button
            key={option.value}
            type="button"
            title={`${option.value} Star Traits`}
            aria-pressed={isSelected}
            onClick={() => onSelect(option.value)}
            className="min-w-8 rounded-full border px-2.5 py-0.5 text-[9px] font-bold tracking-[0.18em] transition-all"
            style={{
              borderColor: isSelected ? theme.borderColor : "rgba(229,180,92,0.08)",
              background: isSelected
                ? `linear-gradient(180deg, ${theme.glowColor} 0%, rgba(255,255,255,0.03) 100%)`
                : "rgba(255,255,255,0.01)",
              color: isSelected ? theme.accentColor : "rgba(243,214,150,0.68)",
              boxShadow: isSelected ? `0 0 12px ${theme.glowColor}` : "none",
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function TraitIconBadge({
  iconPath,
  accentColor,
  glowColor,
  label,
}: {
  iconPath?: string;
  accentColor?: string;
  glowColor?: string;
  label: string;
}) {
  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.22)]"
      style={{ boxShadow: glowColor ? `0 0 18px ${glowColor}` : undefined }}
      aria-hidden="true"
      title={label}
    >
      {iconPath && accentColor ? (
        <span
          className="block h-6 w-6"
          style={{
            backgroundColor: accentColor,
            WebkitMaskImage: `url(${iconPath})`,
            maskImage: `url(${iconPath})`,
            WebkitMaskPosition: "center",
            maskPosition: "center",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
            maskSize: "contain",
          }}
        />
      ) : (
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {label.slice(0, 3)}
        </span>
      )}
    </div>
  );
}
