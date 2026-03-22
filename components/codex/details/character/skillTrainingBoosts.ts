import { Character } from "@/types";

export type ActiveBoostIds = Record<number, boolean>;
export type ActiveBoostTotals = Partial<Record<string, number>>;

export function getActiveBoostMetadata(
  boost: Character["characterSkillTree"]["combatLine"]["statBoost1"]
) {
  const boostAttribute = boost?.attributes?.[0];
  if (!boostAttribute || !("value" in boostAttribute) || !("stat" in boostAttribute)) {
    return null;
  }
  if (boostAttribute.stat === undefined || boostAttribute.value === undefined) {
    return null;
  }

  return {
    id: boost.id,
    stat: boostAttribute.stat,
    value: boostAttribute.value,
    isPercentage: "isPercentage" in boostAttribute ? boostAttribute.isPercentage : false,
  };
}

export function getCharacterActiveBoostTotals(
  character: Character,
  activeBoostIds: ActiveBoostIds
): ActiveBoostTotals {
  const boostNodes = [
    character.characterSkillTree.combatLine.statBoost1,
    character.characterSkillTree.combatLine.statBoost2,
    character.characterSkillTree.ultimateLine.statBoost1,
    character.characterSkillTree.ultimateLine.statBoost2,
  ];

  return boostNodes.reduce<ActiveBoostTotals>((totals, boost) => {
    const metadata = getActiveBoostMetadata(boost);
    if (!metadata || !activeBoostIds[metadata.id]) {
      return totals;
    }

    totals[metadata.stat] = (totals[metadata.stat] ?? 0) + metadata.value;
    return totals;
  }, {});
}
