"use client";

import { DetailSlider } from "@/components/codex/details/common/DetailSlider";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import {
  formatModifierText,
  formatStatNumber,
  StatsGridItem,
  StatModifierBucket,
} from "@/components/codex/details/weapon/weaponDetailUtils";

function WeaponStatTooltipContent({
  label,
  baseValue,
  finalValue,
  modifierText,
  changeAppliedLabel,
}: {
  label: string;
  baseValue: string;
  finalValue: string;
  modifierText: string;
  changeAppliedLabel: string;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--accent-gold)]">
        {label}
      </p>
      <p className="text-sm font-bold leading-snug text-white">
        {baseValue} {"->"} {finalValue}
      </p>
      <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.88)]">
        {changeAppliedLabel}: {modifierText}
      </p>
    </div>
  );
}

function WeaponMultipliersPanel({
  multipliersLabel,
  multipliers,
  getLabel,
}: {
  multipliersLabel: string;
  multipliers: Array<{ label: string; value: number; isPercentage?: boolean; suffix?: string }>;
  getLabel: (label: string, suffix?: string) => { label: string; suffix: string };
}) {
  if (multipliers.length === 0) return null;

  const splitIndex = Math.ceil(multipliers.length / 2);
  const firstColumn = multipliers.slice(0, splitIndex);
  const secondColumn = multipliers.slice(splitIndex);

  const renderMultiplierItem = (
    multiplier: { label: string; value: number; isPercentage?: boolean; suffix?: string },
    index: number
  ) => {
    const localized = getLabel(multiplier.label, multiplier.suffix);

    return (
      <div
        key={`${multiplier.label}-${index}`}
        className="group flex items-center justify-between bg-[rgba(25,18,45,0.65)] px-4 py-2 transition-colors hover:bg-[rgba(255,255,255,0.04)]"
      >
        <span className="mr-2 truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] transition-colors group-hover:text-white">
          {localized.label}
        </span>
        <span className="shrink-0 text-sm font-bold text-white drop-shadow-sm group-hover:text-[var(--accent-gold)]">
          {multiplier.value}{multiplier.isPercentage ? "%" : ""}{localized.suffix ? ` ${localized.suffix}` : ""}
        </span>
      </div>
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.65)] pb-2 shadow-lg backdrop-blur-md">
      <div className="border-b border-[rgba(255,255,255,0.06)] px-4 py-3" style={{ borderLeft: "3px solid rgba(255,255,255,0.25)" }}>
        <h2 className="text-sm font-bold uppercase tracking-wider text-white">{multipliersLabel}</h2>
      </div>
      <div className="grid grid-cols-1 gap-px bg-[rgba(255,255,255,0.03)] p-0 pb-2 sm:grid-cols-2">
        <div className="grid gap-px">
          {firstColumn.map((multiplier, index) => renderMultiplierItem(multiplier, index))}
        </div>
        <div className="grid gap-px">
          {secondColumn.map((multiplier, index) => renderMultiplierItem(multiplier, splitIndex + index))}
        </div>
      </div>
    </div>
  );
}

type WeaponStatsPanelProps = {
  enhancementLabel: string;
  levelShortLabel: string;
  baseLabel: string;
  level: number;
  setLevel: (value: number) => void;
  smelt: number;
  setSmelt: (value: number) => void;
  isConsonanceWeapon: boolean;
  baseAttributesLabel: string;
  hasSkillBasedModifiers: boolean;
  shouldApplySkillEffects: boolean;
  onToggleSkillEffects: () => void;
  applySkillLabel: string;
  toggleOnLabel: string;
  toggleOffLabel: string;
  enableSkillEffectsLabel: string;
  disableSkillEffectsLabel: string;
  localizedAttackStatLabel: string;
  atkIsModified: boolean;
  atkIsPreferenceModified: boolean;
  atkDisplay: string;
  atkRaw: number;
  skillAdjustedAtkRaw: number;
  preferenceBonus: number;
  skillAttributeDecimals: number;
  skillStatModifiers: Partial<Record<string, StatModifierBucket>>;
  changeAppliedLabel: string;
  preferenceBonusLabel: string;
  preferenceDescriptionLabel: string;
  bonusAddedTemplate: string;
  levelExpMax: number;
  expToNextLabel: string;
  statsGrid: StatsGridItem[];
  multipliersLabel: string;
  multipliers: Array<{ label: string; value: number; isPercentage?: boolean; suffix?: string }>;
  getMultiplierLabel: (label: string, suffix?: string) => { label: string; suffix: string };
};

export function WeaponStatsPanel({
  enhancementLabel,
  levelShortLabel,
  baseLabel,
  level,
  setLevel,
  smelt,
  setSmelt,
  isConsonanceWeapon,
  baseAttributesLabel,
  hasSkillBasedModifiers,
  shouldApplySkillEffects,
  onToggleSkillEffects,
  applySkillLabel,
  toggleOnLabel,
  toggleOffLabel,
  enableSkillEffectsLabel,
  disableSkillEffectsLabel,
  localizedAttackStatLabel,
  atkIsModified,
  atkIsPreferenceModified,
  atkDisplay,
  atkRaw,
  skillAdjustedAtkRaw,
  preferenceBonus,
  skillAttributeDecimals,
  skillStatModifiers,
  changeAppliedLabel,
  preferenceBonusLabel,
  preferenceDescriptionLabel,
  bonusAddedTemplate,
  levelExpMax,
  expToNextLabel,
  statsGrid,
  multipliersLabel,
  multipliers,
  getMultiplierLabel,
}: WeaponStatsPanelProps) {
  return (
    <>
      <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.65)] shadow-lg backdrop-blur-md">
        <div className="border-b border-[rgba(255,255,255,0.06)] px-4 py-2.5">
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{enhancementLabel}</p>
        </div>
        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-center gap-3">
            <span className="w-[76px] shrink-0 rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.08)] px-2 py-1.5 text-center text-[12px] font-bold tracking-wide text-white shadow-sm">
              {levelShortLabel}&nbsp;{level}
            </span>
            <div className="flex-1">
              <DetailSlider min={1} max={80} value={level} onChange={setLevel} />
            </div>
          </div>

          {!isConsonanceWeapon && (
            <div className="flex items-center gap-3">
              <span className="w-[76px] shrink-0 rounded-lg border border-[rgba(203,132,46,0.35)] bg-[rgba(203,132,46,0.14)] px-2 py-1.5 text-center text-[12px] font-bold tracking-wide text-[#cb842e] shadow-sm">
                {smelt === 1 ? baseLabel : `+${smelt - 1}`}
              </span>
              <div className="flex-1">
                <DetailSlider min={1} max={6} value={smelt} onChange={setSmelt} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.65)] shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(255,255,255,0.06)] px-4 py-3" style={{ borderLeft: "3px solid rgba(203,132,46,0.8)" }}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">{baseAttributesLabel}</h2>

          {hasSkillBasedModifiers && (
            <button
              type="button"
              onClick={onToggleSkillEffects}
              className="inline-flex items-center gap-2 rounded-md border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] transition-all"
              style={{
                borderColor: shouldApplySkillEffects ? "rgba(240,192,96,0.42)" : "rgba(255,255,255,0.12)",
                background: shouldApplySkillEffects
                  ? "linear-gradient(135deg, rgba(90,61,18,0.42) 0%, rgba(62,38,18,0.28) 100%)"
                  : "rgba(255,255,255,0.04)",
                boxShadow: shouldApplySkillEffects ? "0 0 12px rgba(203,132,46,0.18)" : "none",
                color: "white",
              }}
              title={shouldApplySkillEffects ? disableSkillEffectsLabel : enableSkillEffectsLabel}
            >
              <span>{applySkillLabel}</span>
              <span
                className="inline-flex min-w-[28px] items-center justify-center rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.12em]"
                style={{
                  color: shouldApplySkillEffects ? "#1f1307" : "rgba(255,255,255,0.7)",
                  background: shouldApplySkillEffects ? "rgba(255,214,112,0.95)" : "rgba(255,255,255,0.08)",
                }}
              >
                {shouldApplySkillEffects ? toggleOnLabel : toggleOffLabel}
              </span>
            </button>
          )}
        </div>
        <div className="px-4 pt-4 pb-6">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2">
            {atkIsModified ? (
              <FloatingTooltip
                preferredPlacement="left"
                tooltipClassName="w-64"
                content={atkIsPreferenceModified
                  ? (
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--accent-gold)]">{preferenceBonusLabel}</p>
                      <p className="text-sm font-bold leading-snug text-white">{formatStatNumber(skillAdjustedAtkRaw, skillAttributeDecimals)} {"->"} {atkDisplay}</p>
                      <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.88)]">{preferenceDescriptionLabel}</p>
                      <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.74)]">{bonusAddedTemplate.replace("{value}", formatStatNumber(preferenceBonus, skillAttributeDecimals))}</p>
                    </div>
                  )
                  : (
                    <WeaponStatTooltipContent
                      label={localizedAttackStatLabel}
                      baseValue={formatStatNumber(atkRaw, skillAttributeDecimals)}
                      finalValue={atkDisplay}
                      modifierText={formatModifierText(skillStatModifiers.ATK, skillAttributeDecimals)}
                      changeAppliedLabel={changeAppliedLabel}
                    />
                  )}
              >
                <div className="relative col-span-1 flex cursor-help flex-col gap-0.5 rounded-lg border border-[rgba(240,192,96,0.18)] bg-[rgba(203,132,46,0.08)] px-3 py-1.5 pr-8" style={{ boxShadow: "inset 0 0 0 1px rgba(203,132,46,0.12)" }}>
                  <span className="text-[9px] uppercase tracking-widest text-[var(--text-muted)] opacity-80">{localizedAttackStatLabel}</span>
                  <span className="inline-flex items-center gap-1 font-display text-2xl font-bold text-[#f3c975] drop-shadow-[0_0_10px_rgba(240,192,96,0.4)]">
                    {atkDisplay}
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[rgba(240,192,96,0.35)] bg-[rgba(240,192,96,0.12)] text-[9px] font-black leading-none text-[var(--accent-gold)]">?</span>
                  </span>
                </div>
              </FloatingTooltip>
            ) : (
              <div className="col-span-1 flex flex-col gap-0.5 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.28)] px-3 py-1.5">
                <span className="text-[9px] uppercase tracking-widest text-[var(--text-muted)] opacity-80">{localizedAttackStatLabel}</span>
                <span className="font-display text-2xl font-bold text-[#f3c975] drop-shadow-[0_0_10px_rgba(240,192,96,0.3)]">{atkDisplay}</span>
              </div>
            )}

            <div className="col-span-1 flex flex-col justify-center gap-0.5 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.28)] px-3 py-1.5">
              <span className="text-[9px] uppercase tracking-widest text-[var(--text-muted)] opacity-80">{expToNextLabel}</span>
              <span className="text-base font-bold text-[#e5e7eb]">{levelExpMax.toLocaleString()}</span>
            </div>

            {statsGrid.map((stat) => {
              const statCard = (
                <div
                  key={stat.label}
                  className={`relative flex flex-col gap-0.5 rounded-lg border px-3 py-1.5 transition-colors ${stat.isSkillModified ? "cursor-help border-[rgba(240,192,96,0.16)] bg-[rgba(203,132,46,0.06)]" : "border-[rgba(255,255,255,0.05)] bg-[rgba(0,0,0,0.22)] hover:bg-[rgba(255,255,255,0.03)]"}`}
                >
                  <span className="truncate text-[9px] uppercase tracking-wider text-[var(--text-muted)] opacity-80">{stat.label}</span>
                  <span className={`inline-flex items-center gap-1 text-base font-bold ${stat.isSkillModified ? "text-[#f3c975]" : "text-[#f3f4f6]"}`}>
                    {stat.value}
                    {stat.isSkillModified && (
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[rgba(240,192,96,0.35)] bg-[rgba(240,192,96,0.12)] text-[9px] font-black leading-none text-[var(--accent-gold)]">?</span>
                    )}
                  </span>
                </div>
              );

              if (!stat.isSkillModified || !stat.tooltip) return statCard;

              return (
                <FloatingTooltip
                  key={stat.label}
                  preferredPlacement="left"
                  tooltipClassName="w-64"
                  content={(
                    <WeaponStatTooltipContent
                      label={stat.label}
                      baseValue={stat.baseValue}
                      finalValue={stat.value}
                      modifierText={stat.modifierText ?? ""}
                      changeAppliedLabel={changeAppliedLabel}
                    />
                  )}
                >
                  {statCard}
                </FloatingTooltip>
              );
            })}
          </div>
        </div>
      </div>

      <WeaponMultipliersPanel
        multipliersLabel={multipliersLabel}
        multipliers={multipliers}
        getLabel={getMultiplierLabel}
      />
    </>
  );
}
