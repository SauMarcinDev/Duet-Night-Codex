import { getNestedTranslation } from "@/lib/i18n";
import { AllGameAttribute, SmeltValues, Weapon } from "@/types";

export type StatModifierBucket = {
  flat: number;
  percent: number;
};

export type StatsGridItem = {
  label: string;
  baseValue: string;
  value: string;
  isSkillModified: boolean;
  tooltip?: string;
  modifierText?: string;
};

type Translator = (key: string) => string | null | undefined;

export function resolveSkillParamValue(param: SmeltValues, smelt: number): number {
  const rawValue = param.value;

  if (typeof rawValue === "number") {
    return rawValue;
  }

  if (Array.isArray(rawValue)) {
    return rawValue[smelt - 1] ?? rawValue[0] ?? 0;
  }

  return Number((rawValue.base + (rawValue.incremental ?? 0) * (smelt - 1)).toFixed(2));
}

export function formatStatNumber(value: number, fractionDigits: number): string {
  if (!Number.isFinite(value)) return "0";

  const roundedValue = Number(value.toFixed(fractionDigits));
  return Number.isInteger(roundedValue) ? roundedValue.toString() : roundedValue.toFixed(fractionDigits);
}

export function applyStatModifier(
  baseValue: number,
  modifier: StatModifierBucket | undefined,
  shouldApply: boolean
): number {
  if (!shouldApply || !modifier) return baseValue;
  return baseValue * (1 + modifier.percent / 100) + modifier.flat;
}

export function isStatModified(modifier: StatModifierBucket | undefined, shouldApply: boolean): boolean {
  if (!shouldApply || !modifier) return false;
  return modifier.flat !== 0 || modifier.percent !== 0;
}

export function formatModifierText(
  modifier: StatModifierBucket | undefined,
  fractionDigits: number
): string {
  if (!modifier) return "";

  const parts: string[] = [];
  if (modifier.percent !== 0) {
    parts.push(`${modifier.percent > 0 ? "+" : ""}${formatStatNumber(modifier.percent, fractionDigits)}%`);
  }
  if (modifier.flat !== 0) {
    parts.push(`${modifier.flat > 0 ? "+" : ""}${formatStatNumber(modifier.flat, fractionDigits)}`);
  }
  return parts.join(" and ");
}

export function resolveWeaponSkillDescription({
  dictionary,
  weapon,
  descKey,
  isConsonanceWeapon,
  skillParamValues,
}: {
  dictionary: Record<string, unknown>;
  weapon: Weapon;
  descKey: string;
  isConsonanceWeapon: boolean;
  skillParamValues: number[];
}): string {
  if (isConsonanceWeapon) return "";

  let nextSkillDesc =
    getNestedTranslation(dictionary, descKey) || (typeof weapon.skill.description === "string" ? weapon.skill.description : "");

  if (!nextSkillDesc) return "";

  weapon.skill.params.forEach((param, index) => {
    const formattedValue = `${skillParamValues[index]}${param.isPercentage ? "%" : ""}`;
    nextSkillDesc = nextSkillDesc.split(`{${index}}`).join(formattedValue);
  });

  return nextSkillDesc;
}

export function buildWeaponSkillStatModifiers(
  weapon: Weapon,
  isConsonanceWeapon: boolean,
  skillParamValues: number[]
): Partial<Record<AllGameAttribute, StatModifierBucket>> {
  if (isConsonanceWeapon) {
    return {};
  }

  const nextModifiers: Partial<Record<AllGameAttribute, StatModifierBucket>> = {};

  weapon.skill.params.forEach((param, index) => {
    if (!param.basedOn) return;

    const currentBucket = nextModifiers[param.basedOn] ?? { flat: 0, percent: 0 };
    if (param.isPercentage) {
      currentBucket.percent += skillParamValues[index];
    } else {
      currentBucket.flat += skillParamValues[index];
    }
    nextModifiers[param.basedOn] = currentBucket;
  });

  return nextModifiers;
}

export function buildWeaponStatsGrid({
  weapon,
  skillStatModifiers,
  shouldApplySkillEffects,
  skillAttributeDecimals,
  t,
}: {
  weapon: Weapon;
  skillStatModifiers: Partial<Record<AllGameAttribute, StatModifierBucket>>;
  shouldApplySkillEffects: boolean;
  skillAttributeDecimals: number;
  t: Translator;
}): StatsGridItem[] {
  const nextGrid: StatsGridItem[] = [];

  const pushStat = (
    attribute: AllGameAttribute,
    label: string,
    baseValue: number,
    options?: { suffix?: string }
  ) => {
    const adjustedValue = applyStatModifier(baseValue, skillStatModifiers[attribute], shouldApplySkillEffects);
    const isModified = isStatModified(skillStatModifiers[attribute], shouldApplySkillEffects);
    const modifierText = formatModifierText(skillStatModifiers[attribute], skillAttributeDecimals);
    nextGrid.push({
      label,
      baseValue: `${formatStatNumber(baseValue, skillAttributeDecimals)}${options?.suffix ?? ""}`,
      value: `${formatStatNumber(adjustedValue, skillAttributeDecimals)}${options?.suffix ?? ""}`,
      isSkillModified: isModified,
      modifierText,
      tooltip: isModified ? modifierText : undefined,
    });
  };

  pushStat("CritChance", t("attributes.CRI") || "CRIT Chance", weapon.stats.critChance, { suffix: "%" });
  pushStat("CritDamage", t("attributes.CRD") || "CRIT Damage", weapon.stats.critDamage, { suffix: "%" });
  pushStat("ATKSpeed", t("attributes.AttackSpeed") || "ATK Speed", weapon.stats.atkSpeed);
  pushStat(
    "TriggerProb",
    t("attributes.TriggerProbability") || "Trigger Probability",
    weapon.stats.triggerProb,
    { suffix: "%" }
  );

  if ("atkRange" in weapon.stats) {
    const meleeStats = weapon.stats;
    const baseAtkRange = meleeStats.atkRange ?? 0;
    const adjustedAtkRange = applyStatModifier(
      baseAtkRange,
      skillStatModifiers.ATKRange,
      shouldApplySkillEffects
    );

    if (baseAtkRange > 0 || adjustedAtkRange > 0) {
      pushStat(
        "ATKRange",
        t("attributes.AttackRange") || "ATK Range",
        baseAtkRange
      );
    }
  }

  if ("multishot" in weapon.stats) {
    const rangedStats = weapon.stats;
    if (rangedStats.magCapacity != null) {
      pushStat(
        "MagCapacity",
        t("attributes.MagazineCapacity") || "Mag Capacity",
        rangedStats.magCapacity
      );
    }
    if (rangedStats.maxAmmo != null) {
      pushStat("MaxAmmo", t("attributes.BulletMax") || "Max Ammo", rangedStats.maxAmmo);
    }
    if (rangedStats.multishot != null) {
      pushStat("Multishot", t("attributes.MultiShoot") || "Multishot", rangedStats.multishot);
    }
    if (rangedStats.ammoConversion != null) {
      pushStat(
        "AmmoConversion",
        t("attributes.BulletConver") || "Ammo Conversion Rate",
        rangedStats.ammoConversion,
        { suffix: "%" }
      );
    }
  }

  return nextGrid;
}
