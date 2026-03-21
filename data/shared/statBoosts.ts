import { AllGameAttribute, StaticNode } from "@/types";
// Stats ID ranges explanation:
// Common from 1 to 100, Advanced from 101 to 200, Unique from 201 to 1000 (if needed in the future)

type StatBoostStat = Extract<
	AllGameAttribute,
	| "ATK"
	| "HP"
	| "DEF"
	| "SkillIntensity"
	| "SkillRange"
	| "SkillDuration"
	| "SkillEfficiency"
	| "Morale"
	| "Resolve"
	| "CritChance"
	| "Multishot"
>;

type StatBoostConfig = {
	id: number;
	icon: string;
	stat: StatBoostStat;
	value: number;
};

function getUiAttributeKey(stat: StatBoostStat): string {
	return `ui.attributes.${stat}`;
}

function createStatBoost({
	id,
	icon,
	stat,
	value,
}: StatBoostConfig): StaticNode {
	const attributeKey = getUiAttributeKey(stat);
	const label = `${attributeKey}.name`;

	return {
		id,
		name: `${attributeKey}.boost`,
		category: "StatBoost",
		icon,
		description: [label, ` +${value}%`],
		attributes: [{ stat, label, value, isPercentage: true, suffix: "%" }],
	};
}

export const SHARED_NODES = {
	// --- Common Stat Boosts --- 
	// ATK Boosts
	ATK_20: createStatBoost({
		id: 1,
		icon: "/images/skills/common/atk_boost.png",
		stat: "ATK",
		value: 20,
	}),
	ATK_30: createStatBoost({
		id: 2,
		icon: "/images/skills/common/atk_boost.png",
		stat: "ATK",
		value: 30,
	}),

	// HP Boosts
	HP_20: createStatBoost({
		id: 11,
		icon: "/images/skills/common/hp_boost.png",
		stat: "HP",
		value: 20,
	}),
	HP_30: createStatBoost({
		id: 12,
		icon: "/images/skills/common/hp_boost.png",
		stat: "HP",
		value: 30,
	}),

	// Defense Boosts
	DEF_20: createStatBoost({
		id: 21,
		icon: "/images/skills/common/def_boost.png",
		stat: "DEF",
		value: 20,
	}),
	DEF_30: createStatBoost({
		id: 22,
		icon: "/images/skills/common/def_boost.png",
		stat: "DEF",
		value: 30,
	}),


	//--- Advanced Stat Boosts ---

	// Skill Intensity
	SKILL_INTENSITY_8: createStatBoost({
		id: 101,
		icon: "/images/skills/common/intensity_boost.png",
		stat: "SkillIntensity",
		value: 8,
	}),
	SKILL_INTENSITY_12: createStatBoost({
		id: 102,
		icon: "/images/skills/common/intensity_boost.png",
		stat: "SkillIntensity",
		value: 12,
	}),

	// Skill Range
	SKILL_RANGE_12: createStatBoost({
		id: 111,
		icon: "/images/skills/common/range_boost.png",
		stat: "SkillRange",
		value: 12,
	}),
	SKILL_RANGE_18: createStatBoost({
		id: 112,
		icon: "/images/skills/common/range_boost.png",
		stat: "SkillRange",
		value: 18,
	}),

	// Skill Duration
	SKILL_DURATION_6: createStatBoost({
		id: 121,
		icon: "/images/skills/common/duration_boost.png",
		stat: "SkillDuration",
		value: 6,
	}),
	SKILL_DURATION_9: createStatBoost({
		id: 122,
		icon: "/images/skills/common/duration_boost.png",
		stat: "SkillDuration",
		value: 9,
	}),

	// Skill efficiency
	SKILL_EFFICIENCY_5: createStatBoost({
		id: 131,
		icon: "/images/skills/common/efficiency_boost.png",
		stat: "SkillEfficiency",
		value: 5,
	}),
	SKILL_EFFICIENCY_7_5: createStatBoost({
		id: 132,
		icon: "/images/skills/common/efficiency_boost.png",
		stat: "SkillEfficiency",
		value: 7.5,
	}),

	// Morale
	MORALE_6: createStatBoost({
		id: 141,
		icon: "/images/skills/common/morale_boost.png",
		stat: "Morale",
		value: 6,
	}),
	MORALE_9: createStatBoost({
		id: 142,
		icon: "/images/skills/common/morale_boost.png",
		stat: "Morale",
		value: 9,
	}),

	//Resolve
	RESOLVE_2: createStatBoost({
		id: 151,
		icon: "/images/skills/common/resolve_boost.png",
		stat: "Resolve",
		value: 2,
	}),
	RESOLVE_3: createStatBoost({
		id: 152,
		icon: "/images/skills/common/resolve_boost.png",
		stat: "Resolve",
		value: 3,
	}),

	// --- Rare Stat Boosts ---

	// Weapon Crit Chance
	WEAPON_CRIT_CHANCE_20: createStatBoost({
		id: 201,
		icon: "/images/skills/common/crit_chance_boost.png",
		stat: "CritChance",
		value: 20,
	}),
	WEAPON_CRIT_CHANCE_30: createStatBoost({
		id: 202,
		icon: "/images/skills/common/crit_chance_boost.png",
		stat: "CritChance",
		value: 30,
	}),
	// MultiShoot Boosts
	MULTISHOOT_15: createStatBoost({
		id: 211,
		icon: "/images/skills/common/multishoot_boost.png",
		stat: "Multishot",
		value: 15,
	}),
	MULTISHOOT_22_5: createStatBoost({
		id: 212,
		icon: "/images/skills/common/multishoot_boost.png",
		stat: "Multishot",
		value: 22.5,
	}),


} as const;
