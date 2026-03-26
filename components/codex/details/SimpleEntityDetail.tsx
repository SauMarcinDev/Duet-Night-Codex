"use client";

import { useEffect, useMemo, useState } from "react";
import { DetailSlider } from "@/components/codex/details/common/DetailSlider";
import {
  applyGeniemonSkillParams,
  getGeniemonVariantById,
  getGeniemonVariants,
  getLocalizedGeniemonCategory,
  getLocalizedGeniemonLocation,
  getLocalizedGeniemonText,
  getLocalizedGeniemonTraitName,
  getLocalizedGeniemonVariantLabel,
  getLocalizedGeniemonVariantName,
} from "@/lib/geniemons";
import { DemonWedge, Geniemon, Item } from "@/types";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { getGenericEntityImageBases, getGeniemonSkillImageBases } from "@/lib/media";
import { ReleaseNoticeBanner } from "@/components/codex/ReleaseStatusIndicators";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { getNestedTranslation } from "@/lib/i18n";
import { getElementAssetKey, getLocalizedElementName } from "@/lib/elements";
import { getLocalizedArchiveWedgeCategory } from "@/lib/archiveLocalization";
import {
	formatSignedWedgeValue,
	formatWedgeValue,
	getLocalizedWedgeAttributeDescription,
	getLocalizedWedgeAttributeLabel,
	getLocalizedWedgeModType,
	getLocalizedWedgeName,
	getLocalizedWedgeSources,
	getLocalizedWedgeSuitabilityType,
	getWedgeTrackByTranslationKey,
	getLocalizedWedgeTrackName,
	getWedgeTrackAssetKey,
} from "@/lib/wedges";
import {
  getLocalizedItemCategory,
  getLocalizedItemDescription,
  getLocalizedItemEffect,
  getLocalizedItemLabel,
  getLocalizedItemName,
  getLocalizedItemSources,
  getLocalizedItemType,
} from "@/lib/items";

// ─────────────────────────────────────────────────────────────────────────────
// GeniemonDetail — cinematic two-column layout
// ─────────────────────────────────────────────────────────────────────────────

export function GeniemonDetail({
  entity,
  dictionary,
  initialVariantId,
}: {
  entity: Geniemon;
  dictionary?: Record<string, unknown>;
  initialVariantId?: string;
}) {
  const { showInternalIds, showInternalNames } = useCodexSettings();
  const [now] = useState<Date | null>(() => new Date());
  const [hasHydrated, setHasHydrated] = useState(false);
  const [ascension, setAscension] = useState(0);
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
    });
    return () => window.cancelAnimationFrame(frame);
  }, [entity, resolvedInitialVariantId, variants]);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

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

  return (
    <>
      <ReleaseNoticeBanner badgeKind={releaseStatus.badgeKind} releaseDate={releaseStatus.releaseDate} />

      <section className="relative mx-auto mt-2 h-auto overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[var(--panel-bg)] shadow-2xl md:mt-4">

        {/* Ambient background glows */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-[-5%] top-[-10%] h-[70%] w-[60%] bg-[radial-gradient(circle_at_center,rgba(140,80,220,0.09),transparent_60%)] blur-3xl mix-blend-screen" />
          <div className="absolute bottom-[10%] left-[5%] h-[50%] w-[40%] bg-[radial-gradient(circle_at_center,rgba(90,50,170,0.06),transparent_60%)] blur-2xl mix-blend-screen" />
        </div>

        <div className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-2">

          {/* ════════════════════════════════════════
              LEFT PANEL — sprite + identity strip
          ════════════════════════════════════════ */}
          <div className="relative flex min-h-[360px] flex-col overflow-hidden border-b border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.15)] md:min-h-0 md:border-b-0 md:border-r">

            {/* Center radial glow behind sprite */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(140,80,220,0.13)_0%,transparent_65%)] mix-blend-screen" />

            {/* Shiny FX */}
            {isShinyActiveGeniemon && (
              <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <div className="geniemon-shiny-backdrop" />
                <div className="geniemon-shiny-sweep" />
              </div>
            )}

            {/* ── Top identity bar ── */}
            <div className="absolute left-0 top-0 z-20 flex w-full items-start gap-3 p-4">
              {/* Category icon chip */}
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
                {/* Name + ID badge */}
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

                {/* Tags row: element + category */}
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {/* Element badge */}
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

                  {/* Category badge */}
                  <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
	                    {localizedCategoryName}
                  </span>
                </div>
              </div>
            </div>

            {/* ── Sprite stage ── */}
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

                {/* Variant Switcher — Bottom Center */}
                {hasVariantChoices && (
                  <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.45)] p-1 backdrop-blur-md shadow-xl">
                    {variants.map((variant) => {
                      const isSel = variant.id === selectedVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className="rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all"
                          style={{
                            backgroundColor: isSel
                              ? (variant.accentColor ?? "rgba(168,100,220,0.25)")
                              : "transparent",
                            color: isSel ? "#ffffff" : "rgba(255,255,255,0.5)",
                            boxShadow: isSel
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

            {/* ── Bottom identity strip ── */}
            <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.30)] px-4 py-3 backdrop-blur-md">
              <div className="flex flex-col gap-0.5">
	                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
                    {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.location", "Location")}
                  </span>
	                <span className="text-xs font-semibold text-white">{localizedLocationName}</span>
              </div>

              {/* Rarity stars */}
              <div className="flex flex-col items-end gap-0.5">
	                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
                    {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.rarity", "Rarity")}
                  </span>
                <span className="text-sm font-bold leading-none tracking-tight text-[var(--accent-gold)] text-glow-gold">
                  {"★".repeat(rarityFilled)}
                  <span className="text-[rgba(240,192,96,0.40)]">{"☆".repeat(rarityEmpty)}</span>
                </span>
              </div>
            </div>
          </div>

          {/* ════════════════════════════════════════
              RIGHT PANEL — skills + flavor text
          ════════════════════════════════════════ */}
          <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 pb-6 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.18)] [&::-webkit-scrollbar]:w-1.5">

            {"activeSkill" in entity ? (
              <>
                {/* Ascension level selector */}
                <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.60)] p-4 shadow-lg backdrop-blur-md">
                  <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
                    <div className="h-3.5 w-1 rounded-full bg-[var(--accent-purple)]" />
	                    {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.ascensionLevel", "Ascension Level")}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { value: 0, label: "Base" },
                      { value: 1, label: "A1" },
                      { value: 2, label: "A2" },
                      { value: 3, label: "A3" },
                    ].map((option) => {
                      const isSel = option.value === ascension;
                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => setAscension(option.value)}
                          className="rounded-md border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] transition-all"
                          style={{
                            borderColor: isSel ? "rgba(184,85,224,0.50)" : "rgba(255,255,255,0.10)",
                            backgroundColor: isSel ? "rgba(168,100,220,0.22)" : "rgba(255,255,255,0.04)",
                            color: isSel ? "#ffffff" : "var(--text-muted)",
                            boxShadow: isSel ? "0 0 12px rgba(168,100,220,0.28)" : "none",
                          }}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active skill block */}
                <GeniemonSkillBlock
                  accentColor="var(--accent-gold)"
	                  title={getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.activeSkill", "Active Skill") || "Active Skill"}
                  description={resolvedActiveSkillDescription}
                  cooldown={"cooldown" in entity.activeSkill ? entity.activeSkill.cooldown : undefined}
                  iconBases={entity.activeSkillIcon ? getGeniemonSkillImageBases(entity.activeSkillIcon) : undefined}
                  iconFormats={["webp"]}
                />

                {/* Passive skill block */}
                <GeniemonSkillBlock
                  accentColor="var(--accent-purple)"
	                  title={getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.passiveSkill", "Passive Skill") || "Passive Skill"}
                  description={resolvedPassiveSkillDescription}
                  iconBases={["/common/geniemon/Passive"]}
                  iconFormats={["svg"]}
                />
              </>
            ) : (
              /* Inactive Geniemon — traits */
              <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.60)] p-4 shadow-lg backdrop-blur-md">
                <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
                  <div className="h-3.5 w-1 rounded-full bg-[var(--accent-purple)]" />
	                  {getNestedTranslation(dictionary ?? {}, "ui.geniemons.labels.traits", "Traits")}
                </h2>
                <div className="flex flex-wrap gap-2">
	                  {entity.traits.map((trait, index) => (
	                    <span
	                      key={`${trait}-${index}`}
                      className="rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] px-3 py-1 text-sm text-white"
                    >
	                      {getLocalizedGeniemonTraitName(dictionary, trait)}
	                    </span>
	                  ))}
                </div>
              </div>
            )}

            {/* Variant note (optional) */}
            {selectedVariant.description && (
              <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(25,18,45,0.45)] px-4 py-3 shadow-md backdrop-blur-md">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">Variant Note</p>
                <p className="text-sm text-[rgba(255,255,255,0.72)]">{selectedVariant.description}</p>
              </div>
            )}

            {/* Flavor text / field notes */}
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

// ─────────────────────────────────────────────────────────────────────────────
// GeniemonSkillBlock — premium skill card with left accent bar
// ─────────────────────────────────────────────────────────────────────────────

function GeniemonSkillBlock({
  title,
  description,
  accentColor,
  cooldown,
  iconBases,
  iconFormats,
}: {
  title: string;
  description: string | number;
  accentColor: string;
  cooldown?: number | string;
  iconBases?: string[];
  iconFormats?: string[];
}) {
  return (
    <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.60)] shadow-lg backdrop-blur-md overflow-hidden">
      {/* Card header */}
      <div
        className="flex items-center gap-3 px-4 py-3 border-b border-[rgba(255,255,255,0.06)]"
        style={{ borderLeft: `3px solid ${accentColor}` }}
      >
        {iconBases && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.30)]">
            <SmartImage
              bases={iconBases}
              alt={title}
              width={32}
              height={32}
              formats={iconFormats}
              className="h-8 w-8 object-contain"
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
          {cooldown != null && (
            <p className="mt-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
              CD:&nbsp;
              <span style={{ color: accentColor }}>
                {typeof cooldown === "number" ? `${cooldown}s` : cooldown}
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Description body */}
      <div className="px-4 py-3">
        <FormattedText text={description} className="text-sm leading-relaxed text-[var(--text-muted)]" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// WedgeDetail
// ─────────────────────────────────────────────────────────────────────────────

export function WedgeDetail({
  entity,
  dictionary,
}: {
  entity: DemonWedge;
  dictionary?: Record<string, unknown>;
}) {
  const { showInternalIds, useTrackShapeAsName } = useCodexSettings();
  const [now] = useState<Date | null>(() => new Date());
  const [hasHydrated, setHasHydrated] = useState(false);
  const [level, setLevel] = useState(0);
  const releaseStatus = useMemo(() => getNormalizedReleaseStatus(entity, now), [entity, now]);
  const shouldShowInternalIds = hasHydrated && showInternalIds;
  const normalizedLevel = Math.max(0, Math.min(level, entity.maxLevel));
  const displayName = getLocalizedWedgeName(dictionary, entity);
  const sourceLines = getLocalizedWedgeSources(dictionary, entity.source);
  const blueprintSourceLines = getLocalizedWedgeSources(dictionary, entity.blueprintSources);
  const localizedModType = getLocalizedWedgeModType(dictionary, entity.suitability.modType);
  const rarityLabel = getNestedTranslation(dictionary ?? {}, "ui.labels.rarity", "Rarity") ?? "Rarity";
  const toleranceCostLabel = getNestedTranslation(
    dictionary ?? {},
    "ui.labels.demonWedgeTolerance",
    "Demon Wedge Tolerance"
  ) ?? "Demon Wedge Tolerance";
  const enhancementLevelLabel = getNestedTranslation(
    dictionary ?? {},
    "ui.labels.enhancementLevel",
    "Enhancement Level"
  ) ?? "Enhancement Level";
  const attributesLabel = getNestedTranslation(dictionary ?? {}, "ui.labels.attributes", "Attributes") ?? "Attributes";
  const effectLabel = getNestedTranslation(dictionary ?? {}, "ui.labels.effect", "Effect") ?? "Effect";
  const sourceLabel = getNestedTranslation(dictionary ?? {}, "ui.labels.source", "Source") ?? "Source";
  const blueprintSourceLabel = getNestedTranslation(
    dictionary ?? {},
    "sources.labels.blueprintSources",
    "Blueprint Sources"
  ) ?? "Blueprint Sources";
  const localizedTrackType = getLocalizedWedgeTrackName(dictionary, entity.trackType, useTrackShapeAsName);
  const trackAssetKey = getWedgeTrackAssetKey(entity.trackType);
  const polarityMap = useMemo(() => {
    const currentTracks = ["Assault", "Sustain", "Ability", "Specialisation"] as const;
    const legacyTrackAliases = {
      Assault: "Flame",
      Sustain: "Moon",
      Ability: "Diamond",
      Specialisation: "Circle",
    } as const;
    return currentTracks.reduce<Record<string, string>>((acc, track) => {
      const localized = getLocalizedWedgeTrackName(dictionary, track, false) || track;
      const localizedAlt = getLocalizedWedgeTrackName(dictionary, track, true) || track;
      acc[localized] = track;
      acc[localizedAlt] = track;
      acc[track] = track;
      acc[legacyTrackAliases[track]] = track;
      return acc;
    }, {});
  }, [dictionary]);
  const effectKey = typeof entity.effect?.description === "string"
    && entity.effect.description.includes(".")
    && /^[A-Za-z0-9_.-]+$/.test(entity.effect.description)
    ? entity.effect.description
    : null;
  const effectTemplate = entity.effect
    ? (effectKey
      ? getNestedTranslation(dictionary ?? {}, effectKey)
      : String(entity.effect.description))
    : null;
  const effectDescription = effectTemplate
    ? (entity.effect?.params?.reduce((text, param, index) => {
      const formattedValue = param.text
        ? (
          (typeof param.text === "string" && param.text.includes("."))
            ? (() => {
              const track = getWedgeTrackByTranslationKey(param.text);
              if (track) {
                return getLocalizedWedgeTrackName(dictionary, track, useTrackShapeAsName) || param.text;
              }
              return getNestedTranslation(dictionary ?? {}, param.text, param.text) || param.text;
            })()
            : String(param.text)
        )
        : (() => {
          const rawValue = param.values?.[normalizedLevel] ?? param.values?.[0];
          if (rawValue === undefined) return "";
          return `<H>${formatWedgeValue(rawValue)}${param.isPercentage ? "%" : ""}</H>`;
        })();
      return text.replace(new RegExp(`\\{${index}\\}`, "g"), formattedValue);
    }, effectTemplate) ?? effectTemplate)
    : null;


  // ── Track-based accent color theming ────────────────────────────────
  const trackAccent = useMemo(() => {
    switch (entity.trackType) {
      case "Assault":        return { color: "rgba(255,110,50,0.95)",  glow: "rgba(255,100,40,0.22)",  bg: "rgba(255,90,30,0.12)",  border: "rgba(255,110,50,0.40)" };
      case "Sustain":        return { color: "rgba(80,160,255,1.00)",  glow: "rgba(60,140,255,0.20)",  bg: "rgba(60,120,255,0.10)", border: "rgba(80,160,255,0.38)" };
      case "Ability":        return { color: "rgba(80,230,220,1.00)",  glow: "rgba(60,210,200,0.18)",  bg: "rgba(50,200,190,0.10)", border: "rgba(80,230,220,0.38)" };
      case "Specialisation": return { color: "rgba(200,120,255,1.00)", glow: "rgba(160,80,255,0.20)",  bg: "rgba(140,70,240,0.10)", border: "rgba(200,120,255,0.38)" };
      default:        return { color: "rgba(240,192,96,1.00)",  glow: "rgba(203,132,46,0.16)",  bg: "rgba(203,132,46,0.08)", border: "rgba(240,192,96,0.32)" };
    }
  }, [entity.trackType]);

  // ── Rarity visual effects ──────────────────────────────────────────
  const rarityAccent = useMemo(() => {
    switch (entity.rarity) {
      case 5:
        return {
          color: "#f6c85d",
          border: "rgba(246,200,93,0.52)",
          shadow: "rgba(246,200,93,0.30)",
          sparkle: "rgba(246,200,93,0.14)",
          panelBg: "rgba(246,200,93,0.10)",
          panelBorder: "rgba(246,200,93,0.22)",
          badgeBg: "rgba(246,200,93,0.16)",
          textGlow: "rgba(246,200,93,0.26)",
          sheen: "rgba(255,244,205,0.22)",
        };
      case 4:
        return {
          color: "#b68cff",
          border: "rgba(182,140,255,0.46)",
          shadow: "rgba(182,140,255,0.28)",
          sparkle: "rgba(182,140,255,0.12)",
          panelBg: "rgba(182,140,255,0.09)",
          panelBorder: "rgba(182,140,255,0.20)",
          badgeBg: "rgba(182,140,255,0.14)",
          textGlow: "rgba(182,140,255,0.24)",
          sheen: "rgba(226,210,255,0.16)",
        };
      case 3:
        return {
          color: "#79b4ff",
          border: "rgba(121,180,255,0.52)",
          shadow: "rgba(121,180,255,0.30)",
          sparkle: "rgba(121,180,255,0.15)",
          panelBg: "rgba(121,180,255,0.13)",
          panelBorder: "rgba(121,180,255,0.24)",
          badgeBg: "rgba(121,180,255,0.18)",
          textGlow: "rgba(121,180,255,0.28)",
          sheen: "rgba(214,231,255,0.16)",
        };
      case 2:
        return {
          color: "#57dcc8",
          border: "rgba(87,220,200,0.50)",
          shadow: "rgba(87,220,200,0.28)",
          sparkle: "rgba(87,220,200,0.14)",
          panelBg: "rgba(87,220,200,0.12)",
          panelBorder: "rgba(87,220,200,0.22)",
          badgeBg: "rgba(87,220,200,0.17)",
          textGlow: "rgba(87,220,200,0.26)",
          sheen: "rgba(198,246,238,0.14)",
        };
      case 1:
      default:
        return {
          color: "#d4d7de",
          border: "rgba(212,215,222,0.48)",
          shadow: "rgba(212,215,222,0.24)",
          sparkle: "rgba(212,215,222,0.13)",
          panelBg: "rgba(212,215,222,0.11)",
          panelBorder: "rgba(212,215,222,0.22)",
          badgeBg: "rgba(212,215,222,0.16)",
          textGlow: "rgba(212,215,222,0.24)",
          sheen: "rgba(245,247,250,0.14)",
        };
    }
  }, [entity.rarity]);

  const rarityFilled = entity.rarity;
  const rarityEmpty  = Math.max(0, 5 - rarityFilled);
  const toleranceCostValue = formatWedgeValue(entity.toleranceCost[normalizedLevel] ?? entity.toleranceCost[0]);
  const isLegendaryWedge = entity.rarity >= 5;
  const trackWatermarkUrl = entity.trackType ? `/common/polarity/${trackAssetKey}.svg` : null;

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  return (
    <>
      <ReleaseNoticeBanner badgeKind={releaseStatus.badgeKind} releaseDate={releaseStatus.releaseDate} />

      <section
        className="relative mx-auto mt-2 h-auto overflow-hidden rounded-xl bg-[var(--panel-bg)] md:mt-4 transition-all duration-300"
        style={{
          border: `1px solid ${rarityAccent.border}`,
          boxShadow: `0 10px 40px -10px ${rarityAccent.shadow}`,
          backgroundImage: `linear-gradient(155deg, ${rarityAccent.panelBg} 0%, transparent 34%)`,
        }}
      >

        {/* Ambient background glows */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {/* Rarity Sparkle / Glow */}
          <div 
            className="absolute inset-[-10%] mix-blend-screen opacity-80"
            style={{ 
               background: `
                 radial-gradient(circle at 10% 20%, ${rarityAccent.sparkle} 0%, transparent 22%),
                 radial-gradient(circle at 90% 80%, ${rarityAccent.sparkle} 0%, transparent 22%),
                 radial-gradient(circle at 50% 50%, ${rarityAccent.sparkle} 0%, transparent 35%)
               `
            }}
          />
          {isLegendaryWedge && (
            <div
              className="absolute inset-x-[-15%] top-[-18%] h-[42%] rotate-[-6deg] blur-3xl"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${rarityAccent.sheen} 18%, transparent 52%)`,
              }}
            />
          )}
          {/* Track background subtle light */}
          <div
            className="absolute right-[-5%] top-[-10%] h-[70%] w-[60%] blur-3xl mix-blend-screen"
            style={{ background: `radial-gradient(circle at center, ${trackAccent.glow}, transparent 60%)` }}
          />
          <div
            className="absolute bottom-[10%] left-[5%] h-[50%] w-[40%] blur-2xl mix-blend-screen"
            style={{ background: `radial-gradient(circle at center, ${trackAccent.bg}, transparent 60%)` }}
          />
        </div>

        <div className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-2">

          {/* ════════ LEFT PANEL — image + identity ════════ */}
	          <div className="relative flex min-h-[360px] flex-col overflow-hidden border-b border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.15)] md:min-h-0 md:border-b-0 md:border-r">

	            {/* Radial glow behind image */}
		            <div
		              className="pointer-events-none absolute inset-0 mix-blend-screen"
		              style={{ background: `radial-gradient(circle at 50% 60%, ${rarityAccent.panelBg} 0%, transparent 68%)` }}
		            />
	                {trackWatermarkUrl && (
	                  <div
	                    className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 opacity-[0.16] mix-blend-screen"
	                    style={{
	                      background: `linear-gradient(180deg, ${trackAccent.color} 0%, ${trackAccent.glow} 100%)`,
                      maskImage: `url(${trackWatermarkUrl})`,
                      WebkitMaskImage: `url(${trackWatermarkUrl})`,
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                      filter: `drop-shadow(0 0 18px ${trackAccent.glow})`,
                    }}
                  />
                )}

	            {/* Top identity bar */}
            <div className="absolute left-0 top-0 z-20 flex w-full items-start gap-3 p-4">
              {entity.trackType ? (
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-[rgba(0,0,0,0.50)] shadow backdrop-blur-md"
                  style={{ borderColor: trackAccent.border, boxShadow: `0 0 16px ${trackAccent.glow}` }}
                >
                  <SmartImage
                    bases={[`/common/polarity/${trackAssetKey}`]}
                    alt={entity.trackType}
                    width={26}
                    height={26}
                    formats={["svg"]}
                    className="h-6 w-6 opacity-90"
                  />
                </div>
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(0,0,0,0.50)] shadow backdrop-blur-md">
                  <span className="text-lg font-bold text-white opacity-60">◆</span>
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="line-clamp-2 min-w-0 font-display text-xl font-bold text-white drop-shadow-sm md:line-clamp-none">
                    {displayName}
                  </h1>
                  {shouldShowInternalIds && (
                    <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                      {entity.id}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
	                  {entity.trackType && (
	                    <span
	                      className="rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em]"
	                      style={{ borderColor: trackAccent.border, backgroundColor: "rgba(6,6,12,0.28)", color: trackAccent.color }}
	                    >
	                      {localizedTrackType || entity.trackType}
	                    </span>
	                  )}
                    <span
                      className="rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                      style={{
                        borderColor: rarityAccent.panelBorder,
                        backgroundColor: rarityAccent.badgeBg,
                        color: rarityAccent.color,
                        boxShadow: `0 0 14px ${rarityAccent.textGlow}`,
                      }}
                    >
                      {entity.rarity}★
                    </span>
	                  <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
	                    {getLocalizedWedgeSuitabilityType(dictionary, entity.suitability.type)}
	                  </span>
                  
                  {entity.suitability.elements?.map((el) => {
                    const locName = getLocalizedElementName(dictionary, el);
                    return (
                      <span key={locName} className="flex items-center gap-1 rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                        <SmartImage
                          bases={[`/common/elements/${getElementAssetKey(el)}`]}
                          alt={locName}
                          width={14}
                          height={14}
                          formats={["webp"]}
                          className="h-3.5 w-3.5"
                        />
                        {locName}
                      </span>
                    );
                  })}

                  {localizedModType && (
                    <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                      {localizedModType}
                    </span>
                  )}

                  {entity.category === "Core" && (
                    <span className="rounded border border-[rgba(240,192,96,0.32)] bg-[rgba(240,192,96,0.14)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3c975] backdrop-blur-sm">
                      {getLocalizedArchiveWedgeCategory(dictionary, entity.category)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Image stage */}
            <div className="relative flex h-full min-h-[320px] w-full flex-1 items-center justify-center p-12 pt-24 md:min-h-0">
	              <SmartImage
	                bases={getGenericEntityImageBases("wedges", entity.icon)}
	                alt={typeof entity.name === "string" ? entity.name : String(entity.id)}
	                className="relative z-10 h-full w-full max-h-[240px] object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.80)] transition-transform duration-500 ease-out hover:scale-[1.03]"
	                formats={["webp"]}
	                fallback={<span className="text-white opacity-30">{entity.icon}</span>}
	              />
            </div>

            {/* Bottom identity strip */}
            <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.30)] px-4 py-3 backdrop-blur-md">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">{rarityLabel}</span>
                <span 
                  className="text-sm font-bold leading-none tracking-tight"
                  style={{ color: rarityAccent.color, textShadow: `0 0 12px ${rarityAccent.shadow}` }}
                >
                  {"★".repeat(rarityFilled)}
                  <span style={{ opacity: 0.35 }}>{"☆".repeat(rarityEmpty)}</span>
                </span>
              </div>
	              <div className="flex flex-col items-end gap-0.5">
		                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">{toleranceCostLabel}</span>
	                <span className="text-sm font-bold leading-none" style={{ color: rarityAccent.color, textShadow: `0 0 10px ${rarityAccent.textGlow}` }}>
	                  ◆ {toleranceCostValue}
	                </span>
	              </div>
            </div>
          </div>

          {/* ════════ RIGHT PANEL — level slider + stats ════════ */}
          <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 pb-6 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.18)] [&::-webkit-scrollbar]:w-1.5">

            {/* Level slider */}
	            <div
                className="overflow-hidden rounded-xl border bg-[rgba(25,18,45,0.60)] shadow-lg backdrop-blur-md"
                style={{ borderColor: rarityAccent.panelBorder, boxShadow: `0 12px 30px -18px ${rarityAccent.shadow}` }}
              >
	              <div className="border-b border-[rgba(255,255,255,0.06)] px-4 py-2.5">
		                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{enhancementLevelLabel}</p>
	              </div>
	              <div className="flex items-center gap-3 p-4">
	                <span
	                  className="w-[76px] shrink-0 rounded-lg border px-2 py-1.5 text-center text-[12px] font-bold tracking-wide text-white shadow-sm"
	                  style={{ borderColor: rarityAccent.panelBorder, backgroundColor: rarityAccent.badgeBg, color: rarityAccent.color, boxShadow: `0 0 18px ${rarityAccent.textGlow}` }}
	                >
	                  +{normalizedLevel}
	                </span>
                <div className="flex-1">
                  <DetailSlider min={0} max={entity.maxLevel} value={normalizedLevel} onChange={setLevel} />
                </div>
                <span className="shrink-0 text-[11px] font-semibold text-[var(--text-muted)]">
                  / +{entity.maxLevel}
                </span>
              </div>
            </div>

	            {/* Attributes */}
	            {entity.attributes.length > 0 && (
		              <div
                    className="overflow-hidden rounded-xl border bg-[rgba(25,18,45,0.60)] shadow-lg backdrop-blur-md"
                    style={{ borderColor: rarityAccent.panelBorder, boxShadow: `0 12px 30px -18px ${rarityAccent.shadow}` }}
                  >
		                <div
		                  className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] px-4 py-3"
		                  style={{ borderLeft: `3px solid ${rarityAccent.color}` }}
		                >
			                  <h2 className="text-sm font-bold uppercase tracking-wider text-white" style={{ textShadow: `0 0 14px ${rarityAccent.textGlow}` }}>{attributesLabel}</h2>
		                </div>
	                <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2">
	                  {entity.attributes.map((attribute) => {
	                    const description = getLocalizedWedgeAttributeDescription(dictionary, attribute.label);
	                    const rawValue = attribute.values[normalizedLevel] ?? attribute.values[0];
	                    const valueStr = `${formatSignedWedgeValue(rawValue)}${attribute.isPercentage ? "%" : ""}`;
	                    return (
	                      <div
	                        key={String(attribute.label)}
	                        className="flex flex-col gap-1 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.28)] px-3 py-2.5"
	                      >
	                        <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)] opacity-80">
	                          {getLocalizedWedgeAttributeLabel(dictionary, attribute.label)}
	                        </span>
	                        {description && (
	                          <span className="text-[10px] leading-relaxed text-[rgba(255,255,255,0.45)]">
	                            {description}
	                          </span>
	                        )}
		                        <span
		                          className="font-display text-2xl font-bold"
		                          style={{ color: rarityAccent.color, textShadow: `0 0 14px ${rarityAccent.textGlow}` }}
		                        >
		                          {valueStr}
		                        </span>
	                      </div>
	                    );
	                  })}
	                </div>
	              </div>
	            )}

            {/* Effect block */}
            {effectDescription && (
	              <div
                className="overflow-hidden rounded-xl border bg-[rgba(25,18,45,0.60)] shadow-lg backdrop-blur-md"
                style={{ borderColor: rarityAccent.panelBorder, boxShadow: `0 12px 30px -18px ${rarityAccent.shadow}` }}
              >
	                <div
	                  className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] px-4 py-3"
	                  style={{ borderLeft: `3px solid ${rarityAccent.color}` }}
	                >
		                  <h2 className="text-sm font-bold uppercase tracking-wider text-white" style={{ textShadow: `0 0 14px ${rarityAccent.textGlow}` }}>{effectLabel}</h2>
	                  {entity.effect?.requiredCount != null && (
	                    <span
	                      className="rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]"
	                      style={{ borderColor: rarityAccent.panelBorder, backgroundColor: rarityAccent.badgeBg, color: rarityAccent.color }}
	                    >
	                      ×{entity.effect.requiredCount}
	                    </span>
                  )}
                </div>
                <div className="px-4 py-3">
                  <FormattedText
                    text={effectDescription}
                    className="text-sm leading-relaxed text-[var(--text-muted)]"
                    polarityMap={polarityMap}
                  />
                </div>
              </div>
            )}

	            {/* Source */}
		            <div className="rounded-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(12,8,25,0.55)] px-4 py-4 shadow-inner backdrop-blur-md">
		              <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--text-faint)]">{sourceLabel}</p>
		              <div className="space-y-1">
		                {sourceLines.map((line, index) => (
		                  <p key={`source-${index}-${line}`} className="text-sm font-semibold text-[var(--text-muted)]">
		                    {line}
		                  </p>
		                ))}
		                {blueprintSourceLines.length > 0 && (
		                  <>
		                    <p className="pt-2 text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--text-faint)]">{blueprintSourceLabel}</p>
		                    {blueprintSourceLines.map((line, index) => (
		                      <p key={`blueprint-source-${index}-${line}`} className="text-sm font-semibold text-[var(--text-muted)]">
		                        {line}
		                      </p>
	                    ))}
	                  </>
	                )}
	              </div>
	            </div>

          </div>
        </div>
      </section>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ItemDetail — "Collector's Display Case" layout
// A centered showcase card that lets the item art breathe, with rarity-reactive
// ambient glows, glassmorphism info chips, and source-kind icon mapping.
// Intentionally more compact than character/weapon/wedge pages.
// ─────────────────────────────────────────────────────────────────────────────

/** Maps ItemSourceKind to a unicode glyph used as a small icon chip. */
const SOURCE_KIND_GLYPH: Record<string, string> = {
  dungeon:     "⚔",
  shop:        "🛒",
  forge:       "🔨",
  quest:       "📜",
  fishing:     "🎣",
  collection:  "📦",
  gacha:       "🎰",
  achievement: "🏆",
  challenge:   "🏅",
  event:       "🎉",
  walnut:      "🌰",
  unknown:     "❓",
};

/** Rarity → accent colours (mirrors WedgeDetail's system). */
function getItemRarityAccent(rarity: number) {
  switch (rarity) {
    case 5: return {
      color: "#f6c85d",
      border: "rgba(246,200,93,0.48)",
      shadow: "rgba(246,200,93,0.28)",
      glow:   "rgba(246,200,93,0.14)",
      panelBg: "rgba(246,200,93,0.08)",
      badgeBg: "rgba(246,200,93,0.16)",
      textGlow: "rgba(246,200,93,0.24)",
      sheen: "rgba(255,244,205,0.20)",
    };
    case 4: return {
      color: "#b68cff",
      border: "rgba(182,140,255,0.42)",
      shadow: "rgba(182,140,255,0.24)",
      glow:   "rgba(182,140,255,0.11)",
      panelBg: "rgba(182,140,255,0.08)",
      badgeBg: "rgba(182,140,255,0.14)",
      textGlow: "rgba(182,140,255,0.22)",
      sheen: "rgba(226,210,255,0.14)",
    };
    case 3: return {
      color: "#79b4ff",
      border: "rgba(121,180,255,0.42)",
      shadow: "rgba(121,180,255,0.24)",
      glow:   "rgba(121,180,255,0.12)",
      panelBg: "rgba(121,180,255,0.09)",
      badgeBg: "rgba(121,180,255,0.15)",
      textGlow: "rgba(121,180,255,0.24)",
      sheen: "rgba(214,231,255,0.14)",
    };
    case 2: return {
      color: "#57dcc8",
      border: "rgba(87,220,200,0.42)",
      shadow: "rgba(87,220,200,0.22)",
      glow:   "rgba(87,220,200,0.11)",
      panelBg: "rgba(87,220,200,0.08)",
      badgeBg: "rgba(87,220,200,0.14)",
      textGlow: "rgba(87,220,200,0.22)",
      sheen: "rgba(198,246,238,0.12)",
    };
    default: return {
      color: "#d4d7de",
      border: "rgba(212,215,222,0.36)",
      shadow: "rgba(212,215,222,0.18)",
      glow:   "rgba(212,215,222,0.10)",
      panelBg: "rgba(212,215,222,0.07)",
      badgeBg: "rgba(212,215,222,0.12)",
      textGlow: "rgba(212,215,222,0.20)",
      sheen: "rgba(245,247,250,0.10)",
    };
  }
}

export function ItemDetail({
  entity,
  dictionary,
}: {
  entity: Item;
  dictionary?: Record<string, unknown>;
}) {
  const { showInternalIds } = useCodexSettings();
  const [hasHydrated, setHasHydrated] = useState(false);
  const shouldShowInternalIds = hasHydrated && showInternalIds;
  const displayName = getLocalizedItemName(dictionary, entity);
  const description = getLocalizedItemDescription(dictionary, entity);
  const sourceLines = getLocalizedItemSources(dictionary, entity);
  const effectText = getLocalizedItemEffect(dictionary, entity.effect);
  const categoryLabel = getLocalizedItemLabel(dictionary, "category", "Category");
  const typeLabel = getLocalizedItemLabel(dictionary, "type", "Type");
  const sourceLabel = getLocalizedItemLabel(dictionary, "source", "Source");
  const effectLabel = getLocalizedItemLabel(dictionary, "effect", "Effect");
  const rarityLabel = getNestedTranslation(dictionary ?? {}, "ui.labels.rarity", "Rarity") ?? "Rarity";
  const descriptionLabel = getNestedTranslation(dictionary ?? {}, "ui.labels.description", "Description") ?? "Description";
  const descriptionPendingLabel = getNestedTranslation(
    dictionary ?? {},
    "ui.labels.descriptionPending",
    "Description pending"
  ) ?? "Description pending";
  const localizedCategory = getLocalizedItemCategory(dictionary, entity.category);
  const localizedType = entity.type ? getLocalizedItemType(dictionary, entity.type) : null;

  const accent = getItemRarityAccent(entity.rarity);
  const rarityFilled = entity.rarity;
  const rarityEmpty  = Math.max(0, 5 - rarityFilled);
  const isLegendary  = entity.rarity >= 5;

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  return (
    <section
      className="relative mx-auto mt-2 overflow-hidden rounded-xl bg-[var(--panel-bg)] md:mt-4 transition-all duration-300"
      style={{
        border: `1px solid ${accent.border}`,
        boxShadow: `0 10px 40px -12px ${accent.shadow}`,
        backgroundImage: `linear-gradient(155deg, ${accent.panelBg} 0%, transparent 40%)`,
      }}
    >
      {/* ── Ambient background glows ── */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Corner sparkles driven by rarity */}
        <div
          className="absolute inset-[-10%] opacity-70 mix-blend-screen"
          style={{
            background: `
              radial-gradient(circle at 15% 15%, ${accent.glow} 0%, transparent 28%),
              radial-gradient(circle at 85% 85%, ${accent.glow} 0%, transparent 28%),
              radial-gradient(circle at 50% 50%, ${accent.glow} 0%, transparent 40%)
            `,
          }}
        />
        {/* Legendary diagonal sheen sweep */}
        {isLegendary && (
          <div
            className="absolute inset-x-[-15%] top-[-18%] h-[38%] rotate-[-6deg] blur-3xl"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${accent.sheen} 22%, transparent 55%)`,
            }}
          />
        )}
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center gap-0">

        {/* ══════════════════════════════════════════
            TOP BAND — identity strip
        ══════════════════════════════════════════ */}
        <div className="flex w-full items-start justify-between gap-3 border-b border-[rgba(255,255,255,0.06)] px-5 py-4">

          {/* Left: name + ID + badges */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-bold text-white drop-shadow-sm md:text-3xl">
                {displayName}
              </h1>
              {shouldShowInternalIds && (
                <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                  {entity.id}
                </span>
              )}
            </div>

            {/* Tag row */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {/* Category */}
              <span className="rounded border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                {localizedCategory}
              </span>
              {/* Type (if present) */}
              {localizedType && (
                <span className="rounded border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                  {localizedType}
                </span>
              )}
              {/* Rarity badge */}
              <span
                className="rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                style={{
                  borderColor: accent.border,
                  backgroundColor: accent.badgeBg,
                  color: accent.color,
                  boxShadow: `0 0 12px ${accent.textGlow}`,
                }}
              >
                {rarityFilled}★
              </span>
            </div>
          </div>

          {/* Right: rarity stars */}
          <div className="flex shrink-0 flex-col items-end gap-0.5 pt-1">
            <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
              {rarityLabel}
            </span>
            <span
              className="text-sm font-bold leading-none tracking-tight"
              style={{ color: accent.color, textShadow: `0 0 12px ${accent.shadow}` }}
            >
              {"★".repeat(rarityFilled)}
              <span style={{ opacity: 0.32 }}>{"☆".repeat(rarityEmpty)}</span>
            </span>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            SHOWCASE — large centered item art
        ══════════════════════════════════════════ */}
        <div className="relative flex w-full items-center justify-center overflow-hidden bg-[rgba(0,0,0,0.12)] py-10">

          {/* Radial pedestal glow behind the icon */}
          <div
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={{
              background: `radial-gradient(ellipse 60% 60% at 50% 55%, ${accent.glow} 0%, transparent 70%)`,
            }}
          />

          {/* Item icon — large showcase size */}
          <div className="relative z-10 flex h-[200px] w-[200px] items-center justify-center md:h-[240px] md:w-[240px]">
            <SmartImage
              bases={getGenericEntityImageBases("items", entity.icon, {
                category: entity.category,
                type: entity.type,
              })}
              alt={displayName}
              className="h-full w-full object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.80)] transition-transform duration-500 ease-out hover:scale-[1.04]"
              formats={["webp"]}
              fallback={
                <span className="font-mono text-sm text-white opacity-30">{entity.icon}</span>
              }
            />
          </div>

          {/* Bottom subtle gradient line under showcase */}
          <div
            className="pointer-events-none absolute bottom-0 left-[10%] right-[10%] h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${accent.border}, transparent)` }}
          />
        </div>

        {/* ══════════════════════════════════════════
            INFO GRID — description / effect / source
        ══════════════════════════════════════════ */}
        <div className="grid w-full grid-cols-1 gap-3 p-4 md:grid-cols-2">

          {/* Description panel — spans full width if no effect or source */}
          <div
            className={`overflow-hidden rounded-xl border backdrop-blur-md${
              !effectText && sourceLines.length === 0 ? " md:col-span-2" : ""
            }`}
            style={{
              borderColor: "rgba(255,255,255,0.07)",
              backgroundColor: "rgba(25,18,45,0.60)",
              boxShadow: `0 8px 24px -12px ${accent.shadow}`,
            }}
          >
            <div
              className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] px-4 py-3"
              style={{ borderLeft: `3px solid ${accent.color}` }}
            >
              <h2
                className="text-sm font-bold uppercase tracking-wider text-white"
                style={{ textShadow: `0 0 12px ${accent.textGlow}` }}
              >
                {descriptionLabel}
              </h2>
            </div>
            <div className="px-4 py-4">
              <p className="text-sm italic leading-relaxed text-[var(--text-muted)]">
                {description
                  ? <>&ldquo;{description}&rdquo;</>
                  : <span className="not-italic opacity-50">{descriptionPendingLabel}</span>
                }
              </p>
            </div>
          </div>

          {/* Effect panel (conditional) */}
          {effectText && (
            <div
              className="overflow-hidden rounded-xl border backdrop-blur-md"
              style={{
                borderColor: "rgba(255,255,255,0.07)",
                backgroundColor: "rgba(25,18,45,0.60)",
                boxShadow: `0 8px 24px -12px ${accent.shadow}`,
              }}
            >
              <div
                className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] px-4 py-3"
                style={{ borderLeft: `3px solid ${accent.color}` }}
              >
                <h2
                  className="text-sm font-bold uppercase tracking-wider text-white"
                  style={{ textShadow: `0 0 12px ${accent.textGlow}` }}
                >
                  {effectLabel}
                </h2>
              </div>
              <div className="px-4 py-4">
                <p
                  className="text-sm font-semibold leading-relaxed"
                  style={{ color: accent.color }}
                >
                  {effectText}
                </p>
              </div>
            </div>
          )}

          {/* Source panel (conditional) */}
          {sourceLines.length > 0 && (
            <div
              className="overflow-hidden rounded-xl border backdrop-blur-md"
              style={{
                borderColor: "rgba(255,255,255,0.05)",
                backgroundColor: "rgba(12,8,25,0.55)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03)",
              }}
            >
              <div className="border-b border-[rgba(255,255,255,0.05)] px-4 py-3">
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--text-faint)]">
                  {sourceLabel}
                </p>
              </div>
              <div className="space-y-1.5 px-4 py-4">
                {(entity.source ?? []).map((src, index) => {
                  const glyph = SOURCE_KIND_GLYPH[src.kind ?? "unknown"] ?? "•";
                  const text = sourceLines[index] ?? String(src.text);
                  return (
                    <div
                      key={`item-source-${index}-${text}`}
                      className="flex items-center gap-2"
                    >
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] text-[11px] leading-none"
                        title={src.kind ?? "unknown"}
                        aria-label={src.kind ?? "unknown"}
                      >
                        {glyph}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-muted)]">
                        {text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ── Metadata footer strip ── */}
        <div className="flex w-full flex-wrap items-center gap-4 border-t border-[rgba(255,255,255,0.05)] px-5 py-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
              {categoryLabel}
            </span>
            <span className="text-xs font-semibold text-white">{localizedCategory}</span>
          </div>
          {localizedType && (
            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
                {typeLabel}
              </span>
              <span className="text-xs font-semibold text-white">{localizedType}</span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Legacy SkillBlock — kept for backward compatibility if referenced elsewhere
// ─────────────────────────────────────────────────────────────────────────────

function SkillBlock({
  title,
  description,
  iconBases,
  iconFormats,
}: {
  title: string;
  description: string | number;
  iconBases?: string[];
  iconFormats?: string[];
}) {
  return (
    <div className="rounded-md bg-[rgba(255,255,255,0.06)] p-3">
      <div className="flex items-center gap-2">
        {iconBases && (
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)]">
            <SmartImage
              bases={iconBases}
              alt={title}
              width={36}
              height={36}
              formats={iconFormats}
              className="h-9 w-9 object-contain"
            />
          </div>
        )}
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="text-sm text-[var(--text-muted)]">
        <FormattedText text={description} className="text-[var(--text-muted)]" />
      </div>
    </div>
  );
}

// Keep export to avoid breaking unused-import errors if consumed externally
export { SkillBlock };
