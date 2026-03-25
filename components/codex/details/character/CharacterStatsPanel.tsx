import { Character } from "@/types";
import { ReactNode } from "react";
import { StatIcon } from "@/components/codex/stats/StatIcon";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { DetailSlider } from "@/components/codex/details/common/DetailSlider";
import { CollapsiblePanel } from "@/components/codex/details/common/CollapsiblePanel";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { getTraitAssetBases, getTraitMeta } from "@/lib/traits";

type Translator = (key: string, params?: Record<string, string | number>) => string | null;

type CurrentStats = {
  hp: number;
  atk: number;
  def: number;
  shield: number;
  sanity: number;
};

type CharacterStatsPanelProps = {
  character: Character;
  t: Translator;
  level: number;
  onLevelChange: (value: number) => void;
  currentStats: CurrentStats;
  stepExp: number;
  totalExp: number;
  elementAtkLabel: string;
  atkFractionDigits: number;
};

export function CharacterStatsPanel({
  character,
  t,
  level,
  onLevelChange,
  currentStats,
  stepExp,
  totalExp,
  elementAtkLabel,
  atkFractionDigits,
}: CharacterStatsPanelProps) {
  const levelShortLabel = t("ui.labels.levelShort") || "Lv.";

  return (
    <CollapsiblePanel title={t("ui.characterDetail.panels.stats") || "Stats & Overview"}>
      <div className="space-y-2 sm:space-y-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.15)] bg-[rgba(30,25,50,0.85)] p-2.5 sm:p-4 backdrop-blur-md shadow-2xl">
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <span className="text-2xl font-bold bg-gradient-to-r from-[var(--accent-gold)] to-white bg-clip-text text-transparent">
              {levelShortLabel} {level}
            </span>
          </div>

          <DetailSlider min={1} max={80} value={level} onChange={onLevelChange} />

          <div className="mt-4 space-y-1.5 sm:mt-5 sm:space-y-2">
            <StatRow
              label={elementAtkLabel}
              value={currentStats.atk}
              stat="atk"
              fractionDigits={atkFractionDigits}
            />
            <StatRow label={t("Hp.name") || "HP"} value={currentStats.hp} stat="hp" />
            <StatRow label={t("ES.name") || "Shield"} value={currentStats.shield} stat="shield" />
            <StatRow label={t("DEF.name") || "DEF"} value={currentStats.def} stat="def" />
            <StatRow label={t("MaxSp.name") || "Max Sanity"} value={currentStats.sanity} stat="sanity" />
          </div>

          <div className="mt-3 flex flex-col gap-1.5 rounded-md border border-[rgba(255,255,255,0.05)] bg-[rgba(0,0,0,0.3)] p-2.5 sm:mt-4 sm:p-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[var(--text-muted)]">
                {t("ui.characterDetail.stats.stepExp") || "Step EXP"}
              </span>
              <span className="font-mono text-white">{stepExp.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm border-t border-[rgba(255,255,255,0.1)] pt-1.5 mt-1">
              <span className="text-[var(--accent-gold)] font-semibold uppercase text-[10px] tracking-widest">
                {t("ui.characterDetail.stats.totalCumulativeExp") || "Total Cumulative EXP"}
              </span>
              <span className="font-mono text-white font-bold">{totalExp.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[rgba(255,255,255,0.15)] bg-[rgba(30,25,50,0.85)] p-2.5 sm:p-4 backdrop-blur-md">
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            <InfoCard
              label={t("ui.profile.gender") || "Gender"}
              value={t(`ui.profile.genderOptions.${character.profileStats.gender.toLowerCase()}`) || character.profileStats.gender}
              valuePrefix={<GenderSymbol gender={character.profileStats.gender} />}
            />
            <InfoCard
              label={t("ui.profile.allegiance") || "Allegiance"}
              value={t(character.profileStats.allegiance) || character.profileStats.allegiance}
            />
            <InfoCard
              label={t("ui.profile.birthplace") || "Birthplace"}
              value={t(character.profileStats.birthplace) || character.profileStats.birthplace}
            />
            <div>
              <InfoCard
                label={t("ui.profile.birthday") || "Birthday"}
                value={character.profileStats.birthday}
              />
            </div>
          </div>

          <div className="mt-2.5 border-t border-[rgba(255,255,255,0.08)] pt-2 sm:mt-3 sm:pt-2.5">
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {t("ui.profile.traits") || "Traits"}
            </span>
            <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
              {character.profileStats.traits?.slice(0, 3).map((trait, index) => {
                const traitMeta = getTraitMeta(trait);
                const localizedTrait = traitMeta
                  ? (t(`ui.traits.${traitMeta.slug}.name`) || trait)
                  : trait;
                const localizedDescription = traitMeta
                  ? (t(`ui.traits.${traitMeta.slug}.description`) || "")
                  : "";

                return (
                  <FloatingTooltip
                    key={`${trait}-${index}`}
                    disabled={!localizedDescription}
                    tooltipClassName="w-56 text-center"
                    preferredPlacement="top"
                    content={
                      <>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                          {localizedTrait}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                          {localizedDescription}
                        </p>
                      </>
                    }
                  >
                    <div className="group/trait flex h-full min-w-0 flex-col items-center gap-1 rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] px-2 py-2 text-center shadow-sm transition-all hover:border-[rgba(184,158,103,0.3)] hover:bg-[rgba(255,255,255,0.08)]">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.22)]">
                        <SmartImage
                          bases={getTraitAssetBases(trait)}
                          alt={`${localizedTrait} icon`}
                          width={18}
                          height={18}
                          className="h-4.5 w-4.5 opacity-90 transition-transform group-hover/trait:scale-105"
                          formats={["svg"]}
                          fallback={
                            <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                              {localizedTrait.slice(0, 3)}
                            </span>
                          }
                        />
                      </div>
                      <span className="line-clamp-2 min-w-0 text-[10px] font-bold uppercase leading-tight tracking-[0.08em] text-white">
                        {localizedTrait}
                      </span>
                    </div>
                  </FloatingTooltip>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </CollapsiblePanel>
  );
}

function StatRow({
  label,
  value,
  stat,
  fractionDigits = 0,
}: {
  label: string;
  value: number;
  stat: string;
  fractionDigits?: number;
}) {
  const valueText = value.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: fractionDigits,
  });

  return (
    <div className="flex items-center justify-between rounded-md bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] px-3 py-2 transition-colors hover:bg-[rgba(255,255,255,0.08)]">
      <div className="flex items-center gap-3">
        <StatIcon stat={stat} className="h-7 w-7 opacity-90" />
        <span className="text-sm font-medium text-[var(--text-muted)]">{label}</span>
      </div>
      <span className="font-mono text-lg font-bold text-white">{valueText}</span>
    </div>
  );
}

function InfoCard({
  label,
  value,
  valuePrefix,
}: {
  label: string;
  value: string;
  valuePrefix?: ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-md border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] px-2.5 py-2">
      <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
        {label}
      </p>
      <div className="flex min-w-0 items-center gap-2">
        {valuePrefix}
        <p className="min-w-0 truncate text-sm font-semibold text-white">
          {value}
        </p>
      </div>
    </div>
  );
}

function GenderSymbol({ gender }: { gender: Character["profileStats"]["gender"] }) {
  const isFemale = gender === "Female";
  const strokeColor = isFemale ? "#F08AC1" : "#76B9FF";

  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center">
      {isFemale ? (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="10" cy="10" r="5.5" stroke={strokeColor} strokeWidth="1.9" />
          <path d="M10 15.5V22M7 19H13" stroke={strokeColor} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="9" cy="15" r="5.5" stroke={strokeColor} strokeWidth="1.9" />
          <path d="M13 11L20 4M15.5 4H20V8.5" stroke={strokeColor} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}
