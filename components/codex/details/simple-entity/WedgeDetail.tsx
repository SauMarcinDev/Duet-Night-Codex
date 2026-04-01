"use client";

import { useMemo, useState } from "react";
import { ReleaseNoticeBanner, ReleaseNoticeToggleBadge } from "@/components/codex/ReleaseStatusIndicators";
import { DetailSlider } from "@/components/codex/details/common/DetailSlider";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import type { DetailDictionary } from "@/components/codex/details/simple-entity/common";
import { useHydratedFlag } from "@/components/codex/hooks/useHydratedFlag";
import {
  buildWedgePolarityMap,
  getWedgeRarityAccent,
  getWedgeTrackAccent,
  resolveWedgeEffectDescription,
} from "@/components/codex/details/simple-entity/wedgeDetailUtils";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { getLocalizedArchiveWedgeCategory } from "@/lib/archiveLocalization";
import { getElementAssetKey, getLocalizedElementName } from "@/lib/elements";
import { getNestedTranslation } from "@/lib/i18n";
import { getGenericEntityImageBases } from "@/lib/media";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { getAssetPath } from "@/lib/assets";
import {
  formatSignedWedgeValue,
  formatWedgeValue,
  getLocalizedWedgeAttributeDescription,
  getLocalizedWedgeAttributeLabel,
  getLocalizedWedgeModType,
  getLocalizedWedgeName,
  getLocalizedWedgeSources,
  getLocalizedWedgeSuitabilityType,
  getLocalizedWedgeTrackName,
  getWedgeTrackAssetKey,
} from "@/lib/wedges";
import { DemonWedge } from "@/types";

type WedgeDetailProps = {
  entity: DemonWedge;
  dictionary?: DetailDictionary;
};

export function WedgeDetail({ entity, dictionary }: WedgeDetailProps) {
  const { showInternalIds, useTrackShapeAsName } = useCodexSettings();
  const hasHydrated = useHydratedFlag();
  const [now] = useState<Date | null>(() => new Date());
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
  const polarityMap = useMemo(() => buildWedgePolarityMap(dictionary), [dictionary]);
  const effectDescription = useMemo(
    () => resolveWedgeEffectDescription({
      dictionary,
      entity,
      normalizedLevel,
      useTrackShapeAsName,
    }),
    [dictionary, entity, normalizedLevel, useTrackShapeAsName]
  );
  const trackAccent = useMemo(() => getWedgeTrackAccent(entity.trackType), [entity.trackType]);
  const rarityAccent = useMemo(() => getWedgeRarityAccent(entity.rarity), [entity.rarity]);
  const rarityFilled = entity.rarity;
  const rarityEmpty = Math.max(0, 5 - rarityFilled);
  const toleranceCostValue = formatWedgeValue(entity.toleranceCost[normalizedLevel] ?? entity.toleranceCost[0]);
  const isLegendaryWedge = entity.rarity >= 5;
  const trackWatermarkUrl = entity.trackType ? getAssetPath(`/common/polarity/${trackAssetKey}.svg`) : null;

  return (
    <>
      <ReleaseNoticeBanner
        badgeKind={releaseStatus.badgeKind}
        releaseDate={releaseStatus.releaseDate}
        noticeKey={`wedge:${String(entity.id)}`}
      />

      <section
        className="relative mx-auto mt-2 h-auto overflow-hidden rounded-xl bg-[var(--panel-bg)] transition-all duration-300 md:mt-4"
        style={{
          border: `1px solid ${rarityAccent.border}`,
          boxShadow: `0 10px 40px -10px ${rarityAccent.shadow}`,
          backgroundImage: `linear-gradient(155deg, ${rarityAccent.panelBg} 0%, transparent 34%)`,
        }}
      >
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute inset-[-10%] opacity-80 mix-blend-screen"
            style={{
              background: `
                 radial-gradient(circle at 10% 20%, ${rarityAccent.sparkle} 0%, transparent 22%),
                 radial-gradient(circle at 90% 80%, ${rarityAccent.sparkle} 0%, transparent 22%),
                 radial-gradient(circle at 50% 50%, ${rarityAccent.sparkle} 0%, transparent 35%)
               `,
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
          <div className="relative flex min-h-[360px] flex-col overflow-hidden border-b border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.15)] md:min-h-0 md:border-b-0 md:border-r">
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
                  <span className="text-lg font-bold text-white opacity-60">{"\u25c6"}</span>
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center">
                  <ReleaseNoticeToggleBadge
                    badgeKind={releaseStatus.badgeKind}
                    releaseDate={releaseStatus.releaseDate}
                    noticeKey={`wedge:${String(entity.id)}`}
                  />
                </div>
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
                      style={{
                        borderColor: trackAccent.border,
                        backgroundColor: "rgba(6,6,12,0.28)",
                        color: trackAccent.color,
                      }}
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
                    {entity.rarity}
                    {"\u2605"}
                  </span>
                  <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                    {getLocalizedWedgeSuitabilityType(dictionary, entity.suitability.type)}
                  </span>

                  {entity.suitability.elements?.map((element) => {
                    const localizedName = getLocalizedElementName(dictionary, element);

                    return (
                      <span
                        key={localizedName}
                        className="flex items-center gap-1 rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm"
                      >
                        <SmartImage
                          bases={[`/common/elements/${getElementAssetKey(element)}`]}
                          alt={localizedName}
                          width={14}
                          height={14}
                          formats={["webp"]}
                          className="h-3.5 w-3.5"
                        />
                        {localizedName}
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

            <div className="relative flex h-full min-h-[320px] w-full flex-1 items-center justify-center p-12 pt-24 md:min-h-0">
              <SmartImage
                bases={getGenericEntityImageBases("wedges", entity.icon)}
                alt={typeof entity.name === "string" ? entity.name : String(entity.id)}
                className="relative z-10 h-full w-full max-h-[240px] object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.80)] transition-transform duration-500 ease-out hover:scale-[1.03]"
                formats={["webp"]}
                fallback={<span className="text-white opacity-30">{entity.icon}</span>}
              />
            </div>

            <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.30)] px-4 py-3 backdrop-blur-md">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">{rarityLabel}</span>
                <span
                  className="text-sm font-bold leading-none tracking-tight"
                  style={{ color: rarityAccent.color, textShadow: `0 0 12px ${rarityAccent.shadow}` }}
                >
                  {"\u2605".repeat(rarityFilled)}
                  <span style={{ opacity: 0.35 }}>{"\u2606".repeat(rarityEmpty)}</span>
                </span>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">{toleranceCostLabel}</span>
                <span
                  className="text-sm font-bold leading-none"
                  style={{ color: rarityAccent.color, textShadow: `0 0 10px ${rarityAccent.textGlow}` }}
                >
                  {"\u25c6"} {toleranceCostValue}
                </span>
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 pb-6 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.18)] [&::-webkit-scrollbar]:w-1.5">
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
                  style={{
                    borderColor: rarityAccent.panelBorder,
                    backgroundColor: rarityAccent.badgeBg,
                    color: rarityAccent.color,
                    boxShadow: `0 0 18px ${rarityAccent.textGlow}`,
                  }}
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

            {entity.attributes.length > 0 && (
              <div
                className="overflow-hidden rounded-xl border bg-[rgba(25,18,45,0.60)] shadow-lg backdrop-blur-md"
                style={{ borderColor: rarityAccent.panelBorder, boxShadow: `0 12px 30px -18px ${rarityAccent.shadow}` }}
              >
                <div
                  className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] px-4 py-3"
                  style={{ borderLeft: `3px solid ${rarityAccent.color}` }}
                >
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white" style={{ textShadow: `0 0 14px ${rarityAccent.textGlow}` }}>
                    {attributesLabel}
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2">
                  {entity.attributes.map((attribute) => {
                    const description = getLocalizedWedgeAttributeDescription(dictionary, attribute.label);
                    const rawValue = attribute.values[normalizedLevel] ?? attribute.values[0];
                    const value = `${formatSignedWedgeValue(rawValue)}${attribute.isPercentage ? "%" : ""}`;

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
                          {value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {effectDescription && (
              <div
                className="overflow-hidden rounded-xl border bg-[rgba(25,18,45,0.60)] shadow-lg backdrop-blur-md"
                style={{ borderColor: rarityAccent.panelBorder, boxShadow: `0 12px 30px -18px ${rarityAccent.shadow}` }}
              >
                <div
                  className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] px-4 py-3"
                  style={{ borderLeft: `3px solid ${rarityAccent.color}` }}
                >
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white" style={{ textShadow: `0 0 14px ${rarityAccent.textGlow}` }}>
                    {effectLabel}
                  </h2>
                  {entity.effect?.requiredCount != null && (
                    <span
                      className="rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{
                        borderColor: rarityAccent.panelBorder,
                        backgroundColor: rarityAccent.badgeBg,
                        color: rarityAccent.color,
                      }}
                    >
                      {"\u00d7"}{entity.effect.requiredCount}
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
