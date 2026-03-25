import { useEffect, useLayoutEffect, useState } from "react";
import { AttributeFormulaPart, Character, FORMULA_STAT, LocalizableValue, SKILL_FORMULA, SKILL_FORMULA_OPERATOR } from "@/types";
import { SmartImage } from "@/components/codex/media/SmartImage";
import {
  getCharacterImageBases,
  getCharacterImageFormats,
  getCharacterVideoPaths,
} from "@/lib/media";
import { DetailSlider } from "@/components/codex/details/common/DetailSlider";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { CollapsiblePanel } from "@/components/codex/details/common/CollapsiblePanel";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { ActiveBoostIds, ActiveBoostTotals, getActiveBoostMetadata } from "@/components/codex/details/character/skillTrainingBoosts";

type Translator = (key: string, params?: Record<string, string | number>) => string | null;

const useHydratingLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const SKILL_ICON_KEY_BY_VARIANT: Record<string, string> = {
  dmg: "DMG",
  damage: "DMG",
  def: "DEF",
  defence: "DEF",
  defense: "DEF",
  buff: "Buff",
  enhance: "Buff",
  highex: "HighEx",
  fire: "HighEx",
  healing: "Healing",
  heal: "Healing",
  passive: "Passive",
  phantom: "PhantomSupport",
  phantomsupport: "PhantomSupport",
  rapid: "Rapid",
  rapidfire: "Rapid",
  summon: "Summon",
  support: "Support",
};

type CharacterSkillTrainingSectionProps = {
  character: Character;
  t: Translator;
  skillLevels: Record<number, number>;
  onSkillLevelChange: (id: number, val: number) => void;
  activeBoostIds: ActiveBoostIds;
  activeBoostTotals: ActiveBoostTotals;
  onToggleBoost: (id: number) => void;
};

type SkillNode = {
  skill: Character["characterSkillTree"]["combatLine"]["combatSkill"];
  statBoosts?: [
    Character["characterSkillTree"]["combatLine"]["statBoost1"],
    Character["characterSkillTree"]["combatLine"]["statBoost2"],
  ];
  isPassive?: boolean;
  aux?: [
    Character["characterSkillTree"]["passiveLine"]["extraEffect"],
    Character["characterSkillTree"]["passiveLine"]["teamBuff"],
  ];
};

type DescriptionCarrier = {
  descriptionSections?: Array<{
    title?: string;
    description: string;
  }>;
};

const ADVANCED_STAT_TO_ATTRIBUTE_KEY: Record<string, string> = {
  skillIntensity: "SkillIntensity",
  skillRange: "SkillRange",
  skillDuration: "SkillDuration",
  skillEfficiency: "SkillEfficiency",
  morale: "Morale",
  resolve: "Resolve",
};
const ATTRIBUTE_KEY_TO_ADVANCED_STAT: Record<string, keyof Character["advancedStats"]> = {
  SkillIntensity: "skillIntensity",
  SkillRange: "skillRange",
  SkillDuration: "skillDuration",
  SkillEfficiency: "skillEfficiency",
  Morale: "morale",
  Resolve: "resolve",
};

function getDescriptionSections(node: DescriptionCarrier) {
  return node.descriptionSections ?? [];
}

type GroupedAttributesItem<T extends { group?: LocalizableValue }> =
  | { type: "group"; name: string; attrs: Array<{ attr: T; attrIdx: number }> }
  | { type: "single"; attr: T; attrIdx: number };

function groupAttributesByName<T extends { group?: LocalizableValue }>(
  attributes: T[]
): GroupedAttributesItem<T>[] {
  const grouped: GroupedAttributesItem<T>[] = [];

  attributes.forEach((attr, attrIdx) => {
    if (attr.group) {
      const groupName = Array.isArray(attr.group) ? attr.group.join("|") : String(attr.group);
      const last = grouped[grouped.length - 1];
      if (last?.type === "group" && last.name === groupName) {
        last.attrs.push({ attr, attrIdx });
      } else {
        grouped.push({
          type: "group",
          name: groupName,
          attrs: [{ attr, attrIdx }],
        });
      }
      return;
    }

    grouped.push({ type: "single", attr, attrIdx });
  });

  return grouped;
}

type ScalableValue = number | { base: number; incremental?: number };

function getScaledValue(value: ScalableValue, level: number): number {
  if (typeof value === "number") return value;
  return value.base + (value.incremental || 0) * (level - 1);
}

function getOptionalScaledValue(
  value: ScalableValue | undefined,
  level: number
): number | null {
  if (value === undefined) return null;
  return getScaledValue(value, level);
}

type RenderableAttribute = {
  isPercentage?: boolean;
  suffix?: LocalizableValue;
  formula?: AttributeFormulaPart[];
  basedOn?: string;
  showBasedOn?: boolean;
  scalingWith?: string[];
};

function resolveTranslation(t: Translator, value: LocalizableValue | undefined): string {
  if (!value) return "";
  if (Array.isArray(value)) {
    return value.map((item) => t(String(item)) || String(item)).join("");
  }
  return t(String(value)) || String(value);
}

function normalizeSkillIconCategory(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function resolveSkillIconLabel(t: Translator, category: string): string {
  const directMatch = t(`ui.skillIcons.${category}`);
  if (directMatch) return directMatch;

  const normalizedKey = SKILL_ICON_KEY_BY_VARIANT[normalizeSkillIconCategory(category)];
  if (normalizedKey) {
    return t(`ui.skillIcons.${normalizedKey}`) || category;
  }

  return category;
}

function renderFormattedValue(
  value: number,
  isPercentage: boolean | undefined,
  suffix: LocalizableValue | undefined,
  basedOn: string | undefined,
  showBasedOn: boolean | undefined,
  t: Translator,
  maxFractionDigits: number
) {
  const valueText = value.toLocaleString(undefined, {
    maximumFractionDigits: maxFractionDigits,
    minimumFractionDigits: 0,
  });
  const percentText = isPercentage ? "%" : "";
  const suffixText = resolveTranslation(t, suffix as string | string[]);
  const normalizedBasedOn = basedOn && basedOn !== FORMULA_STAT.None ? basedOn : undefined;
  const basedOnText =
    showBasedOn && normalizedBasedOn ? ` ${t(`attributes.${normalizedBasedOn}`) || normalizedBasedOn}` : "";

  return (
    <>
      {valueText}
      {percentText}
      {suffixText}
      {basedOnText}
    </>
  );
}

function getFormulaOperatorText(operator: string) {
  switch (operator) {
    case SKILL_FORMULA_OPERATOR.Add:
      return " + ";
    case SKILL_FORMULA_OPERATOR.Multiply:
      return " x ";
    default:
      return ` ${operator} `;
  }
}

function renderRawFormulaOperand(
  operand: number | {
    value: number;
    isPercentage?: boolean;
    suffix?: LocalizableValue;
    basedOn?: string;
    showBasedOn?: boolean;
  },
  t: Translator,
  maxFractionDigits: number
) {
  if (typeof operand === "number") {
    return operand.toLocaleString(undefined, {
      maximumFractionDigits: maxFractionDigits,
      minimumFractionDigits: 0,
    });
  }

  return renderFormattedValue(
    operand.value,
    operand.isPercentage,
    operand.suffix,
    operand.basedOn,
    operand.showBasedOn,
    t,
    maxFractionDigits
  );
}

function renderAttributeFormula(
  formula: AttributeFormulaPart[] | undefined,
  t: Translator,
  maxFractionDigits: number,
  level: number,
  scalingFactor: number
) {
  if (!formula?.length) {
    return null;
  }

  return (
    <>
      {formula.map((part, index) => {
        if (part.kind === SKILL_FORMULA.Text) {
          return <span key={index}>{resolveTranslation(t, part.value as string | string[])}</span>;
        }

        if (part.kind === SKILL_FORMULA.Operator) {
          return (
            <span key={index}>
              {getFormulaOperatorText(part.operator)}
              {part.operand
                ? typeof part.operand === "number" ||
                  ("kind" in part.operand && part.operand.kind === "rawOperand")
                  ? renderRawFormulaOperand(part.operand, t, maxFractionDigits)
                  : renderAttributeFormula([part.operand], t, maxFractionDigits, level, scalingFactor)
                : null}
            </span>
          );
        }

        if (part.kind === SKILL_FORMULA.BasedOn) {
          return part.stat === FORMULA_STAT.None ? null : <span key={index}>{t(`attributes.${part.stat}`) || String(part.stat)}</span>;
        }

        const targetValue =
          part.kind === SKILL_FORMULA.ScaledValue
            ? getScaledValue(part.value, level)
            : part.value;

        return (
          <span key={index}>
            {renderFormattedValue(
              targetValue * scalingFactor,
              part.isPercentage,
              part.suffix,
              "basedOn" in part ? part.basedOn : undefined,
              "showBasedOn" in part ? part.showBasedOn : undefined,
              t,
              maxFractionDigits
            )}
          </span>
        );
      })}
    </>
  );
}

function renderAttributeValue(
  attr: RenderableAttribute & {
    values?: ScalableValue;
    extraValues?: ScalableValue;
    value?: number;
    extraValue?: number;
  },
  t: Translator,
  maxFractionDigits: number,
  level: number,
  scalingFactor: number
) {
  const formula = renderAttributeFormula(attr.formula, t, maxFractionDigits, level, scalingFactor);
  if (formula) {
    return formula;
  }

  const value =
    attr.values !== undefined
      ? getScaledValue(attr.values, level)
      : attr.value;
  const extraValue =
    attr.extraValues !== undefined
      ? getOptionalScaledValue(attr.extraValues, level)
      : attr.extraValue;

  if (value === undefined) {
    return null;
  }

  return (
    <>
      {renderFormattedValue(
        value * scalingFactor,
        attr.isPercentage,
        attr.suffix,
        attr.basedOn,
        attr.showBasedOn,
        t,
        maxFractionDigits
      )}
      {extraValue !== null && extraValue !== undefined && (
        <>
          {" "}
          {(extraValue * scalingFactor).toLocaleString(undefined, {
            maximumFractionDigits: maxFractionDigits,
            minimumFractionDigits: 0,
          })}
        </>
      )}
    </>
  );
}

function getScalingFactorForAttribute(
  attr: RenderableAttribute,
  character: Character,
  activeBoostTotals: Partial<Record<string, number>>
) {
  if (!attr.scalingWith?.length) return 1;

  return attr.scalingWith.reduce((factor, scalingStat) => {
    const attributeKey = ADVANCED_STAT_TO_ATTRIBUTE_KEY[scalingStat];
    const advancedStatKey = ATTRIBUTE_KEY_TO_ADVANCED_STAT[attributeKey];
    if (!advancedStatKey) return factor;

    const baseValue = character.advancedStats[advancedStatKey];
    const boostValue = activeBoostTotals[attributeKey] ?? 0;
    const nextFactor =
      baseValue > 0 ? (baseValue + boostValue) / baseValue : 1 + boostValue / 100;

    return factor * nextFactor;
  }, 1);
}

function resolveScalingLabels(
  scalingWith: string[] | undefined,
  t: Translator
) {
  if (!scalingWith?.length) return [];

  return scalingWith
    .map((stat) => {
      const attributeKey = ADVANCED_STAT_TO_ATTRIBUTE_KEY[stat] || stat;
      return (
        t(`ui.attributes.${attributeKey}.name`) ||
        t(`attributes.${attributeKey}`) ||
        attributeKey
      );
    })
    .filter(Boolean);
}

function AttributeLabel({
  attr,
  attrKey,
  t,
  expandedScalingKeys,
  onToggleScaling,
  className,
}: {
  attr: RenderableAttribute & { label?: LocalizableValue };
  attrKey: string;
  t: Translator;
  expandedScalingKeys: Record<string, boolean>;
  onToggleScaling: (key: string) => void;
  className: string;
}) {
  const scalingLabels = resolveScalingLabels(attr.scalingWith, t);
  const isExpandable = scalingLabels.length > 0;
  const isOpen = !!expandedScalingKeys[attrKey];
  const labelText = resolveTranslation(t, (attr.label ?? "") as string | string[]);

  if (!isExpandable) {
    return <span className={className}>{labelText}</span>;
  }

  return (
    <div className="min-w-0">
      <button
        type="button"
        onClick={() => onToggleScaling(attrKey)}
        className={`group/scale inline-flex max-w-full items-center gap-1 text-left transition-colors hover:text-white ${className}`}
        aria-expanded={isOpen}
      >
        <span className="truncate">{labelText}</span>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={`mt-px h-3 w-3 shrink-0 opacity-50 transition-all duration-200 group-hover/scale:opacity-80 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
        >
          <path
            d="M4.25 6.5L8 10.25L11.75 6.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {isOpen ? (
        <div className="mt-0.5 flex max-w-full flex-wrap gap-x-1.5 gap-y-0.5 text-[10px] font-medium tracking-wide text-[rgba(255,245,220,0.72)]">
          {scalingLabels.map((label, index) => (
            <span key={`${attrKey}-${index}`} className="whitespace-nowrap">
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function CharacterSkillTrainingSection({
  character,
  t,
  skillLevels,
  onSkillLevelChange,
  activeBoostIds,
  activeBoostTotals,
  onToggleBoost,
}: CharacterSkillTrainingSectionProps) {
  const { skillAttributeDecimals, showInternalIds } = useCodexSettings();
  const [hasHydrated, setHasHydrated] = useState(false);
  const [expandedScalingKeys, setExpandedScalingKeys] = useState<Record<string, boolean>>({});
  const [touchTooltipBoostId, setTouchTooltipBoostId] = useState<number | null>(null);
  const levelShortLabel = t("ui.labels.levelShort") || "Lv.";

  useHydratingLayoutEffect(() => {
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    const closeTooltipOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-boost-node="true"]')) {
        return;
      }
      setTouchTooltipBoostId(null);
    };

    document.addEventListener("pointerdown", closeTooltipOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", closeTooltipOnOutsidePointer);
    };
  }, []);

  const shouldShowInternalIds = hasHydrated && showInternalIds;
  const toggleScalingKey = (key: string) => {
    setExpandedScalingKeys((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  const skillNodes: SkillNode[] = [
    {
      skill: character.characterSkillTree.combatLine.combatSkill,
      statBoosts: [
        character.characterSkillTree.combatLine.statBoost1,
        character.characterSkillTree.combatLine.statBoost2,
      ],
    },
    {
      skill: character.characterSkillTree.ultimateLine.ultimateSkill,
      statBoosts: [
        character.characterSkillTree.ultimateLine.statBoost1,
        character.characterSkillTree.ultimateLine.statBoost2,
      ],
    },
    {
      skill: character.characterSkillTree.passiveLine.corePassive,
      isPassive: true,
      aux: [
        character.characterSkillTree.passiveLine.extraEffect,
        character.characterSkillTree.passiveLine.teamBuff,
      ],
    },
  ];

  return (
    <CollapsiblePanel title={t("ui.characterDetail.panels.skillTraining") || "Skill Training"} className="relative z-10 mt-4 w-full sm:mt-8">
      <div className="rounded-xl border border-[var(--panel-border)] bg-[rgba(25,18,45,0.75)] p-2.5 sm:p-5 backdrop-blur-md">
        <h2 className="heading-bar mb-3 text-xl sm:mb-4 sm:text-2xl">
          {t("ui.characterDetail.panels.skillTraining") || "Skill Training"}
        </h2>
        <div className="mt-2.5 grid grid-cols-1 items-start gap-5 sm:mt-4 sm:gap-6 xl:grid-cols-3">
          {skillNodes.map((node) => {
            const skill = node.skill;
            const currentSkillLvl = skillLevels[skill.id] || 10;

	            return (
	              <div key={skill.id} className="group relative flex flex-col">
	                {node.statBoosts && (
		                  <div className="absolute -top-4 right-2 z-30 flex gap-2 sm:-top-5 sm:right-4 sm:gap-3">
		                    {node.statBoosts.map((boost, idx) => {
		                      const metadata = getActiveBoostMetadata(boost);
		                      const boostValue = metadata?.value ?? null;
		                      const boostIsPercentage = metadata?.isPercentage ?? false;
                          const isActive = metadata ? !!activeBoostIds[metadata.id] : false;

				                      return (
                              <FloatingTooltip
                                key={idx}
                                forceOpen={touchTooltipBoostId === metadata?.id}
                                clickToToggle={false}
                                preferredPlacement="top"
                                tooltipClassName="w-40 rounded border border-[rgba(255,255,255,0.15)] bg-black/95 p-3 text-center text-[11px] shadow-[0_4px_25px_rgba(0,0,0,0.8)]"
                                content={
                                  <>
                                    <p className="mb-1 text-xs font-bold uppercase tracking-tighter text-white">
                                      {resolveTranslation(t, boost?.name)}
                                    </p>
                                    <p className="italic leading-tight text-[var(--accent-gold)]">
                                      {resolveTranslation(t, boost?.description)}
                                    </p>
                                  </>
                                }
                              >
				                        <button
		                              type="button"
                              data-boost-node="true"
		                              aria-pressed={isActive}
		                              onClick={() => {
		                                if (!metadata) {
	                                    return;
	                                  }
		                                onToggleBoost(metadata.id);
                                  setTouchTooltipBoostId((current) =>
                                    current === metadata.id ? null : metadata.id
                                  );
		                              }}
				                          className={`group/node relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-200 hover:scale-110 sm:h-[40px] sm:w-[40px] ${
	                                isActive
	                                  ? "border-[var(--accent-gold)] bg-[rgba(55,44,18,0.95)] shadow-[0_0_16px_rgba(234,179,8,0.18)]"
                                  : "border-[rgba(255,255,255,0.15)] bg-[rgba(25,20,40,0.95)] hover:!border-[var(--accent-gold)] hover:bg-[rgba(35,30,55,1)] group-hover:border-[rgba(255,255,255,0.35)]"
                              }`}
		                        >
		                          <span className={`text-[11px] font-bold tracking-tighter transition-colors ${isActive ? "text-[var(--accent-gold)]" : "text-[rgba(255,255,255,0.9)] group-hover/node:text-[var(--accent-gold)]"}`}>
			                            {boostValue !== null ? (
			                              <>
			                                +{boostValue}
		                                {boostIsPercentage ? "%" : ""}
		                              </>
		                            ) : null}
		                          </span>
			                        </button>
                              </FloatingTooltip>
			                      );
			                    })}
		                  </div>
	                )}

                <article className="relative z-10 flex flex-col overflow-hidden rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] p-2.5 shadow-lg transition-all group-hover:border-[rgba(255,255,255,0.2)] group-hover:bg-[rgba(255,255,255,0.06)] sm:p-4">
                  <div
                    className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl opacity-10 transition-opacity group-hover:opacity-20 ${node.isPassive ? "bg-[#a0a0ff]" : "bg-[var(--accent-gold)]"
                      }`}
                  />

                  <div className="mb-2.5 flex items-center justify-between sm:mb-4">
                    <div className="flex min-w-0 items-start gap-2.5 sm:items-center sm:gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(0,0,0,0.3)] shadow-lg transition-colors group-hover:border-[var(--accent-gold)] sm:h-14 sm:w-14">
                        <SmartImage
                          bases={getCharacterImageBases(character.internalName, skill.icon)}
                          alt={`${skill.id} icon`}
                          className="h-full w-full object-cover"
                          formats={getCharacterImageFormats(skill.icon)}
                          fallback={null}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="min-w-0 text-lg font-bold leading-snug text-white sm:text-2xl">
                            {t(String(skill.name)) ||
                              t(`skills.${skill.id}.name`) ||
                              String(skill.name)}
                          </p>
                          {shouldShowInternalIds && (
                            <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                              {skill.id}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex items-center gap-2">
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest shadow-sm ${node.isPassive
                              ? "text-[#a0a0ff] border-[#a0a0ff33] bg-[#a0a0ff11]"
                              : "text-[var(--accent-gold)] border-[rgba(184,158,103,0.2)] bg-[rgba(184,158,103,0.1)]"
                              }`}
                          >
                            {resolveSkillIconLabel(t, skill.category)}
                          </span>
                          <span className="text-sm font-mono font-bold text-white opacity-80">
                            {levelShortLabel} {currentSkillLvl}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-2.5 sm:mb-4">
                    <DetailSlider
                      min={1}
                      max={12}
                      value={currentSkillLvl}
                      onChange={(val) => onSkillLevelChange(skill.id, val)}
                      small
                    />
                  </div>

                  <div className="mb-2.5 sm:mb-4">
                    <div className="relative z-20 border-l-2 border-[rgba(255,255,255,0.1)] pl-2.5 text-sm italic leading-relaxed sm:pl-3 sm:text-md">
                      <div className="text-[rgba(255,255,255,0.8)]">
                        <FormattedText
                          text={
                            t(String(skill.description)) ||
                            t(`skills.${skill.id}.description`) ||
                            String(skill.description)
                          }
                        />
                      </div>
                      {getDescriptionSections(skill as DescriptionCarrier).map((section, idx) => (
                        <div key={`skill-extra-${idx}`} className="mt-2">
                          {section.title && (
                            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-[rgba(192,64,208,1)]">
                              {t(String(section.title)) || String(section.title)}
                            </p>
                          )}
                          <div className="text-sm font-medium not-italic text-[rgba(192,64,208,0.85)]">
                            <FormattedText text={t(String(section.description)) || String(section.description)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-2.5 flex flex-col gap-1 rounded-lg border border-[rgba(255,255,255,0.03)] bg-[rgba(0,0,0,0.2)] p-1.5 shadow-inner sm:mb-4 sm:gap-1.5 sm:p-2.5">
                    {groupAttributesByName(skill.attributes || []).map((item, groupIdx) => {
                      if (item.type === "group") {
                        return (
                          <div key={`group-${groupIdx}`} className="mt-1 first:mt-0">
                            <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)] opacity-50">
                              {resolveTranslation(t, item.name as string | string[])}
                            </p>
	                            <div className="space-y-1 pl-4 border-l border-[rgba(184,158,103,0.15)]">
		                              {item.attrs.map(({ attr, attrIdx }) => {
                                  const attrKey = `${skill.id}-group-${groupIdx}-${attrIdx}`;
                                  const scalingFactor = getScalingFactorForAttribute(attr, character, activeBoostTotals);
		                                return (
	                                  <div
	                                    key={attrIdx}
	                                    className="border-b border-[rgba(255,255,255,0.02)] py-0.5 text-[11px] last:border-0"
	                                  >
                                      <div className="flex flex-col gap-0.5">
                                        <div className="flex items-start justify-between gap-3">
	                                      <AttributeLabel
                                          attr={attr}
                                          attrKey={attrKey}
                                          t={t}
                                          expandedScalingKeys={expandedScalingKeys}
                                          onToggleScaling={toggleScalingKey}
                                          className="mr-2 text-[13px] text-[var(--text-muted)] sm:text-sm"
                                        />
		                                      <span className="shrink-0 text-[13px] font-mono font-bold text-white sm:text-sm">
		                                        {renderAttributeValue(attr, t, skillAttributeDecimals, currentSkillLvl, scalingFactor)}
		                                      </span>
                                        </div>
                                      </div>
	                                  </div>
	                                );
	                              })}
                            </div>
                          </div>
                        );
                      }

		                      const { attr, attrIdx } = item;
                        const attrKey = `${skill.id}-single-${attrIdx}`;
                        const scalingFactor = getScalingFactorForAttribute(attr, character, activeBoostTotals);
		                      return (
	                        <div
	                          key={attrIdx}
	                          className="border-b border-[rgba(255,255,255,0.02)] py-0.5 text-[11px] last:border-0"
	                        >
                            <div className="flex flex-col gap-0.5">
                              <div className="flex items-start justify-between gap-3">
	                            <AttributeLabel
                                attr={attr}
                                attrKey={attrKey}
                                t={t}
                                expandedScalingKeys={expandedScalingKeys}
                                onToggleScaling={toggleScalingKey}
                                className="mr-2 text-[13px] text-[var(--text-muted)] sm:text-sm"
                              />
		                            <span className="shrink-0 text-[13px] font-mono font-bold text-white sm:text-sm">
		                              {renderAttributeValue(attr, t, skillAttributeDecimals, currentSkillLvl, scalingFactor)}
		                            </span>
                              </div>
                            </div>
	                        </div>
	                      );
                    })}
                  </div>

                  <div className="mt-auto">
                    {node.aux ? (
                      <div className="grid grid-cols-1 gap-2 pt-2.5 sm:border-t sm:border-[rgba(255,255,255,0.05)] sm:pt-3">
                        {node.aux.map((auxNode, idx) => (
                          <div
                            key={idx}
                            className="bg-[rgba(255,255,255,0.025)] p-2 transition-colors hover:bg-[rgba(255,255,255,0.05)] sm:rounded sm:border sm:border-[rgba(255,255,255,0.05)] sm:bg-[rgba(255,255,255,0.03)] sm:p-3"
                          >
                            <div className="min-w-0">
                              <div className="mb-1 flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <p className="min-w-0 text-md font-bold leading-tight text-white">
                                      {t(String(auxNode?.name)) ||
                                        t(`skills.${auxNode?.id}.name`) ||
                                        String(auxNode?.name)}
                                    </p>
                                    {shouldShowInternalIds && auxNode?.id && (
                                      <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[10px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                                        {auxNode.id}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <p className="shrink-0 pt-0.5 text-right text-[10px] font-bold uppercase tracking-widest text-[var(--accent-gold)] opacity-80">
                                  {idx === 0
                                    ? t("ui.characterDetail.skillTraining.extraEffect") || "Extra Effect"
                                    : t("ui.characterDetail.skillTraining.teamSynergy") || "Team Synergy"}
                                </p>
                              </div>
                              <div className="text-sm italic leading-relaxed text-[rgba(255,255,255,0.65)]">
                                <FormattedText
                                  text={
                                    t(String(auxNode?.description)) ||
                                    t(`skills.${auxNode?.id}.description`) ||
                                    String(auxNode?.description)
                                  }
                                />
                                {getDescriptionSections((auxNode || {}) as DescriptionCarrier).map((section, sectionIdx) => (
                                  <div key={`aux-extra-${idx}-${sectionIdx}`} className="mt-2 not-italic">
                                    {section.title && (
                                      <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-[rgba(192,64,208,1)]">
                                        {t(String(section.title)) || String(section.title)}
                                      </p>
                                    )}
                                    <div className="text-[rgba(192,64,208,0.85)]">
                                      <FormattedText text={t(String(section.description)) || String(section.description)} />
                                    </div>
                                  </div>
                                ))}
                              </div>
                              {auxNode?.attributes && auxNode.attributes.length > 0 && (
                                <div className="mt-2 flex flex-col gap-1 bg-[rgba(0,0,0,0.16)] p-1.5 sm:rounded-md sm:border sm:border-[rgba(255,255,255,0.05)] sm:bg-[rgba(0,0,0,0.2)] sm:p-2">
                                  {groupAttributesByName(auxNode.attributes).map((item, groupIdx) => {
                                    if (item.type === "group") {
                                      return (
                                        <div key={`aux-group-${groupIdx}`} className="mt-1 first:mt-0">
                                          <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-[var(--accent-gold)] opacity-50">
                                            {resolveTranslation(t, item.name as string | string[])}
                                          </p>
	                                          <div className="space-y-1 pl-4 border-l border-[rgba(184,158,103,0.15)]">
		                                            {item.attrs.map(({ attr, attrIdx }) => (
                                                (() => {
                                                  const scalingFactor = getScalingFactorForAttribute(attr, character, activeBoostTotals);
                                                  return (
	                                                <div
	                                                  key={attrIdx}
	                                                  className="border-b border-[rgba(255,255,255,0.05)] pb-1 text-[11px] last:border-b-0 last:pb-0"
	                                                >
                                                  <div className="flex flex-col gap-0.5">
                                                    <div className="flex items-start justify-between gap-3">
	                                                <AttributeLabel
                                                      attr={attr}
                                                      attrKey={`${auxNode?.id ?? idx}-aux-group-${groupIdx}-${attrIdx}`}
                                                      t={t}
                                                      expandedScalingKeys={expandedScalingKeys}
                                                      onToggleScaling={toggleScalingKey}
                                                      className="pr-2 text-[var(--text-muted)]"
                                                    />
		                                                <span className="shrink-0 font-mono font-bold text-white">
		                                                  {renderAttributeValue(attr, t, skillAttributeDecimals, 1, scalingFactor)}
		                                                </span>
	                                                    </div>
	                                                  </div>
	                                                </div>
                                                  );
                                                })()
		                                            ))}
	                                          </div>
                                        </div>
                                      );
                                    }

		                                    const { attr, attrIdx } = item;
                                        const scalingFactor = getScalingFactorForAttribute(attr, character, activeBoostTotals);
		                                    return (
		                                      <div
		                                        key={attrIdx}
		                                        className="border-b border-[rgba(255,255,255,0.05)] pb-1 text-[12px] last:border-b-0 last:pb-0"
		                                      >
                                              <div className="flex flex-col gap-0.5">
                                                <div className="flex items-start justify-between gap-3">
			                                        <AttributeLabel
                                                  attr={attr}
                                                  attrKey={`${auxNode?.id ?? idx}-aux-single-${attrIdx}`}
                                                  t={t}
                                                  expandedScalingKeys={expandedScalingKeys}
                                                  onToggleScaling={toggleScalingKey}
                                                  className="pr-2 text-[var(--text-muted)]"
                                                />
			                                        <span className="shrink-0 font-mono font-bold text-white">
			                                          {renderAttributeValue(attr, t, skillAttributeDecimals, 1, scalingFactor)}
		                                        </span>
                                                </div>
                                              </div>
		                                      </div>
		                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : skill.video ? (
                      <div className="relative aspect-[5/2] overflow-hidden bg-black sm:rounded-lg sm:border sm:border-[rgba(255,255,255,0.1)]">
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          className="h-full w-full object-cover"
                          poster={`${getCharacterImageBases(character.internalName, skill.icon)[0]}.svg`}
                        >
                          {getCharacterVideoPaths(character.internalName, skill.video).map((src) => (
                            <source key={src} src={src} type="video/mp4" />
                          ))}
                        </video>
                      </div>
                    ) : (
                      <div className="bg-[rgba(255,255,255,0.01)] py-6 text-center sm:rounded-lg sm:border sm:border-dashed sm:border-[rgba(255,255,255,0.05)]">
                        <p className="text-[10px] uppercase tracking-tighter text-[var(--text-muted)] opacity-40">
                          {t("ui.characterDetail.skillTraining.systemCoreSynchronized") || "System Core Synchronized"}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </CollapsiblePanel>
  );
}
