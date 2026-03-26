"use client";

import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import type { DetailDictionary } from "@/components/codex/details/simple-entity/common";
import { useHydratedFlag } from "@/components/codex/details/simple-entity/useHydratedFlag";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { getItemRarityAccent } from "@/components/codex/details/simple-entity/itemDetailUtils";
import { getNestedTranslation } from "@/lib/i18n";
import {
  getLocalizedItemCategory,
  getLocalizedItemDescription,
  getLocalizedItemEffect,
  getLocalizedItemLabel,
  getLocalizedItemName,
  getLocalizedItemSources,
  getLocalizedItemType,
} from "@/lib/items";
import { getGenericEntityImageBases } from "@/lib/media";
import { Item } from "@/types";

type ItemDetailProps = {
  entity: Item;
  dictionary?: DetailDictionary;
};

export function ItemDetail({ entity, dictionary }: ItemDetailProps) {
  const { showInternalIds } = useCodexSettings();
  const hasHydrated = useHydratedFlag();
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
  const rarityEmpty = Math.max(0, 5 - rarityFilled);
  const isLegendary = entity.rarity >= 5;

  return (
    <section
      className="relative mx-auto mt-2 max-w-6xl overflow-hidden rounded-xl bg-[var(--panel-bg)] transition-all duration-300 md:mt-4"
      style={{
        border: `1px solid ${accent.border}`,
        boxShadow: `0 10px 40px -12px ${accent.shadow}`,
        backgroundImage: `linear-gradient(155deg, ${accent.panelBg} 0%, transparent 40%)`,
      }}
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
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
        {isLegendary && (
          <div
            className="absolute inset-x-[-15%] top-[-18%] h-[38%] rotate-[-6deg] blur-3xl"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${accent.sheen} 22%, transparent 55%)`,
            }}
          />
        )}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-0">
        <div className="flex w-full items-start justify-between gap-3 border-b border-[rgba(255,255,255,0.06)] px-4 py-3">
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

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="rounded border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                {localizedCategory}
              </span>
              {localizedType && (
                <span className="rounded border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3f4f6] backdrop-blur-sm">
                  {localizedType}
                </span>
              )}
              <span
                className="rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                style={{
                  borderColor: accent.border,
                  backgroundColor: accent.badgeBg,
                  color: accent.color,
                  boxShadow: `0 0 12px ${accent.textGlow}`,
                }}
              >
                {rarityFilled}
                {"\u2605"}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-0.5 pt-1">
            <span className="text-[9px] font-bold uppercase tracking-[0.20em] text-[var(--text-muted)]">
              {rarityLabel}
            </span>
            <span
              className="text-sm font-bold leading-none tracking-tight"
              style={{ color: accent.color, textShadow: `0 0 12px ${accent.shadow}` }}
            >
              {"\u2605".repeat(rarityFilled)}
              <span style={{ opacity: 0.32 }}>{"\u2606".repeat(rarityEmpty)}</span>
            </span>
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden bg-[rgba(0,0,0,0.12)] py-6">
          <div
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={{
              background: `radial-gradient(ellipse 60% 60% at 50% 55%, ${accent.glow} 0%, transparent 70%)`,
            }}
          />

          <div className="relative z-10 flex h-[220px] w-[220px] items-center justify-center md:h-[280px] md:w-[280px]">
            <SmartImage
              bases={getGenericEntityImageBases("items", entity.icon, {
                category: entity.category,
                type: entity.type,
              })}
              alt={displayName}
              className="h-full w-full object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.80)] transition-transform duration-500 ease-out hover:scale-[1.04]"
              formats={["webp"]}
              fallback={<span className="font-mono text-sm text-white opacity-30">{entity.icon}</span>}
            />
          </div>

          <div
            className="pointer-events-none absolute bottom-0 left-[10%] right-[10%] h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${accent.border}, transparent)` }}
          />
        </div>

        <div className="grid w-full grid-cols-1 gap-2.5 p-3 md:grid-cols-2">
          <div
            className={`overflow-hidden rounded-xl border backdrop-blur-md${!effectText && sourceLines.length === 0 ? " md:col-span-2" : ""}`}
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
            <div className="px-4 py-3">
              <p className="text-sm italic leading-relaxed text-[var(--text-muted)]">
                {description
                  ? <>&ldquo;{description}&rdquo;</>
                  : <span className="not-italic opacity-50">{descriptionPendingLabel}</span>}
              </p>
            </div>
          </div>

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
              <div className="px-4 py-3">
                <p className="text-sm font-semibold leading-relaxed" style={{ color: accent.color }}>
                  {effectText}
                </p>
              </div>
            </div>
          )}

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
              <div className="space-y-1 px-4 py-3">
                {(entity.source ?? []).map((src, index) => {
                  const text = sourceLines[index] ?? String(src.text);

                  return (
                    <div key={`item-source-${index}-${text}`} className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--text-muted)]">
                        {"\u2022"} {text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex w-full flex-wrap items-center gap-4 border-t border-[rgba(255,255,255,0.05)] px-4 py-2">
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
