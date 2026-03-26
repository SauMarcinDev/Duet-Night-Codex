import { ActiveBoostTotals } from "@/components/codex/details/character/skillTrainingBoosts";
import {
  AttributeFormulaPart,
  Character,
  FORMULA_STAT,
  LocalizableValue,
  SKILL_FORMULA,
  SKILL_FORMULA_OPERATOR,
} from "@/types";

export type Translator = (
  key: string,
  params?: Record<string, string | number>
) => string | null;

export type CharacterSkillTrainingSectionProps = {
  character: Character;
  t: Translator;
  skillLevels: Record<number, number>;
  onSkillLevelChange: (id: number, val: number) => void;
  activeBoostIds: Record<number, boolean>;
  activeBoostTotals: ActiveBoostTotals;
  onToggleBoost: (id: number) => void;
};

type SkillBoostNode = Character["characterSkillTree"]["combatLine"]["statBoost1"];
type SkillAuxNode = Character["characterSkillTree"]["passiveLine"]["extraEffect"];

export type SkillNode = {
  skill: Character["characterSkillTree"]["combatLine"]["combatSkill"];
  statBoosts?: [SkillBoostNode, SkillBoostNode];
  isPassive?: boolean;
  aux?: [SkillAuxNode, SkillAuxNode];
};

export type DescriptionCarrier = {
  descriptionSections?: Array<{
    title?: string;
    description: string;
  }>;
};

type GroupedAttributesItem<T extends { group?: LocalizableValue }> =
  | { type: "group"; name: string; attrs: Array<{ attr: T; attrIdx: number }> }
  | { type: "single"; attr: T; attrIdx: number };

type ScalableValue = number | { base: number; incremental?: number };

export type RenderableAttribute = {
  label?: LocalizableValue;
  group?: LocalizableValue;
  isPercentage?: boolean;
  suffix?: LocalizableValue;
  formula?: AttributeFormulaPart[];
  basedOn?: string;
  showBasedOn?: boolean;
  scalingWith?: string[];
  values?: ScalableValue;
  extraValues?: ScalableValue;
  value?: number;
  extraValue?: number;
};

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

const ADVANCED_STAT_TO_ATTRIBUTE_KEY: Record<string, string> = {
  skillIntensity: "SkillIntensity",
  skillRange: "SkillRange",
  skillDuration: "SkillDuration",
  skillEfficiency: "SkillEfficiency",
  morale: "Morale",
  resolve: "Resolve",
};

const ATTRIBUTE_KEY_TO_ADVANCED_STAT: Record<
  string,
  keyof Character["advancedStats"]
> = {
  SkillIntensity: "skillIntensity",
  SkillRange: "skillRange",
  SkillDuration: "skillDuration",
  SkillEfficiency: "skillEfficiency",
  Morale: "morale",
  Resolve: "resolve",
};

export function getSkillNodes(character: Character): SkillNode[] {
  return [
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
}

export function getDescriptionSections(node: DescriptionCarrier) {
  return node.descriptionSections ?? [];
}

function groupAttributesByName<T extends { group?: LocalizableValue }>(
  attributes: T[]
): GroupedAttributesItem<T>[] {
  const grouped: GroupedAttributesItem<T>[] = [];

  attributes.forEach((attr, attrIdx) => {
    if (attr.group) {
      const groupName = Array.isArray(attr.group)
        ? attr.group.join("|")
        : String(attr.group);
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

export function resolveTranslation(
  t: Translator,
  value: LocalizableValue | undefined
): string {
  if (!value) return "";
  if (Array.isArray(value)) {
    return value.map((item) => t(String(item)) || String(item)).join("");
  }
  return t(String(value)) || String(value);
}

function normalizeSkillIconCategory(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function resolveSkillIconLabel(t: Translator, category: string): string {
  const directMatch = t(`ui.skillIcons.${category}`);
  if (directMatch) return directMatch;

  const normalizedKey =
    SKILL_ICON_KEY_BY_VARIANT[normalizeSkillIconCategory(category)];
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
  const suffixText = resolveTranslation(t, suffix);
  const normalizedBasedOn =
    basedOn && basedOn !== FORMULA_STAT.None ? basedOn : undefined;
  const basedOnText =
    showBasedOn && normalizedBasedOn
      ? ` ${t(`attributes.${normalizedBasedOn}`) || normalizedBasedOn}`
      : "";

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
  operand:
    | number
    | {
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
  if (!formula?.length) return null;

  return (
    <>
      {formula.map((part, index) => {
        if (part.kind === SKILL_FORMULA.Text) {
          return (
            <span key={index}>
              {resolveTranslation(t, part.value as string | string[])}
            </span>
          );
        }

        if (part.kind === SKILL_FORMULA.Operator) {
          return (
            <span key={index}>
              {getFormulaOperatorText(part.operator)}
              {part.operand
                ? typeof part.operand === "number" ||
                  ("kind" in part.operand &&
                    part.operand.kind === "rawOperand")
                  ? renderRawFormulaOperand(part.operand, t, maxFractionDigits)
                  : renderAttributeFormula(
                      [part.operand],
                      t,
                      maxFractionDigits,
                      level,
                      scalingFactor
                    )
                : null}
            </span>
          );
        }

        if (part.kind === SKILL_FORMULA.BasedOn) {
          return part.stat === FORMULA_STAT.None ? null : (
            <span key={index}>
              {t(`attributes.${part.stat}`) || String(part.stat)}
            </span>
          );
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
  attr: RenderableAttribute,
  t: Translator,
  maxFractionDigits: number,
  level: number,
  scalingFactor: number
) {
  const formula = renderAttributeFormula(
    attr.formula,
    t,
    maxFractionDigits,
    level,
    scalingFactor
  );
  if (formula) return formula;

  const value =
    attr.values !== undefined ? getScaledValue(attr.values, level) : attr.value;
  const extraValue =
    attr.extraValues !== undefined
      ? getOptionalScaledValue(attr.extraValues, level)
      : attr.extraValue;

  if (value === undefined) return null;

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
      {extraValue !== null && extraValue !== undefined ? (
        <>
          {" "}
          {(extraValue * scalingFactor).toLocaleString(undefined, {
            maximumFractionDigits: maxFractionDigits,
            minimumFractionDigits: 0,
          })}
        </>
      ) : null}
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

function resolveScalingLabels(scalingWith: string[] | undefined, t: Translator) {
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
  attr: RenderableAttribute;
  attrKey: string;
  t: Translator;
  expandedScalingKeys: Record<string, boolean>;
  onToggleScaling: (key: string) => void;
  className: string;
}) {
  const scalingLabels = resolveScalingLabels(attr.scalingWith, t);
  const isExpandable = scalingLabels.length > 0;
  const isOpen = !!expandedScalingKeys[attrKey];
  const labelText = resolveTranslation(t, attr.label ?? "");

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

type SkillTrainingAttributeListProps = {
  attributes?: RenderableAttribute[];
  scopeKey: string;
  character: Character;
  activeBoostTotals: ActiveBoostTotals;
  level: number;
  t: Translator;
  skillAttributeDecimals: number;
  expandedScalingKeys: Record<string, boolean>;
  onToggleScaling: (key: string) => void;
  variant?: "main" | "aux";
};

export function SkillTrainingAttributeList({
  attributes = [],
  scopeKey,
  character,
  activeBoostTotals,
  level,
  t,
  skillAttributeDecimals,
  expandedScalingKeys,
  onToggleScaling,
  variant = "main",
}: SkillTrainingAttributeListProps) {
  const groupedAttributes = groupAttributesByName(attributes);
  if (groupedAttributes.length === 0) return null;

  const groupTitleClassName =
    variant === "main"
      ? "mb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)] opacity-50"
      : "mb-1 text-[9px] font-bold uppercase tracking-wider text-[var(--accent-gold)] opacity-50";
  const rowClassName =
    variant === "main"
      ? "border-b border-[rgba(255,255,255,0.02)] py-0.5 text-[11px] last:border-0"
      : "border-b border-[rgba(255,255,255,0.05)] pb-1 text-[12px] last:border-b-0 last:pb-0";
  const labelClassName =
    variant === "main"
      ? "mr-2 text-[13px] text-[var(--text-muted)] sm:text-sm"
      : "pr-2 text-[var(--text-muted)]";
  const valueClassName =
    variant === "main"
      ? "shrink-0 text-[13px] font-mono font-bold text-white sm:text-sm"
      : "shrink-0 font-mono font-bold text-white";

  const renderAttributeRow = (
    attr: RenderableAttribute,
    attrKey: string,
    key: string | number
  ) => {
    const scalingFactor = getScalingFactorForAttribute(
      attr,
      character,
      activeBoostTotals
    );

    return (
      <div key={key} className={rowClassName}>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-start justify-between gap-3">
            <AttributeLabel
              attr={attr}
              attrKey={attrKey}
              t={t}
              expandedScalingKeys={expandedScalingKeys}
              onToggleScaling={onToggleScaling}
              className={labelClassName}
            />
            <span className={valueClassName}>
              {renderAttributeValue(
                attr,
                t,
                skillAttributeDecimals,
                level,
                scalingFactor
              )}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {groupedAttributes.map((item, groupIdx) => {
        if (item.type === "group") {
          return (
            <div key={`${scopeKey}-group-${groupIdx}`} className="mt-1 first:mt-0">
              <p className={groupTitleClassName}>
                {resolveTranslation(t, item.name)}
              </p>
              <div className="space-y-1 border-l border-[rgba(184,158,103,0.15)] pl-4">
                {item.attrs.map(({ attr, attrIdx }) =>
                  renderAttributeRow(
                    attr,
                    `${scopeKey}-group-${groupIdx}-${attrIdx}`,
                    attrIdx
                  )
                )}
              </div>
            </div>
          );
        }

        return renderAttributeRow(
          item.attr,
          `${scopeKey}-single-${item.attrIdx}`,
          item.attrIdx
        );
      })}
    </>
  );
}
