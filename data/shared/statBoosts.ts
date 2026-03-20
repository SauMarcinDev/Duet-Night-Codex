import { StaticNode } from "@/types";
// Stats ID ranges explanation:
// Common from 1 to 100, Advanced from 101 to 200, Unique from 201 to 1000 (if needed in the future)
export const SHARED_NODES = {
	// --- Common Stat Boosts --- 
	// ATK Boosts
	ATK_20: {
		id: 1,
		name: "ATK Boost",
		category: "StatBoost",
		icon: "/images/skills/common/atk_boost.png",
		description: "ATK +20%",
		attributes: [{ label: "ATK", value: 20, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	ATK_30: {
		id: 2,
		name: "ATK Boost",
		category: "StatBoost",
		icon: "/images/skills/common/atk_boost.png",
		description: "ATK +30%",
		attributes: [{ label: "ATK", value: 30, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	// HP Boosts
	HP_20: {
		id: 11,
		name: "HP Boost",
		category: "StatBoost",
		icon: "/images/skills/common/hp_boost.png",
		description: "HP +20%",
		attributes: [{ label: "HP", value: 20, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	HP_30: {
		id: 12,
		name: "HP Boost",
		category: "StatBoost",
		icon: "/images/skills/common/hp_boost.png",
		description: "HP +30%",
		attributes: [{ label: "HP", value: 30, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	// Defense Boosts
	DEF_20: {
		id: 21,
		name: "DEF Boost",
		category: "StatBoost",
		icon: "/images/skills/common/def_boost.png",
		description: "DEF +20%",
		attributes: [{ label: "DEF", value: 20, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	DEF_30: {
		id: 22,
		name: "DEF Boost",
		category: "StatBoost",
		icon: "/images/skills/common/def_boost.png",
		description: "DEF +30%",
		attributes: [{ label: "DEF", value: 30, isPercentage: true, suffix: "%" }],
	} as StaticNode,


	//--- Advanced Stat Boosts ---

	// Skill Intensity
	SKILL_INTENSITY_8: {
		id: 101,
		name: "Skill Intensity Boost",
		category: "StatBoost",
		icon: "/images/skills/common/intensity_boost.png",
		description: "Skill Intensity +8%",
		attributes: [{ label: "Intensity", value: 8, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	SKILL_INTENSITY_12: {
		id: 102,
		name: "Skill Intensity Boost",
		category: "StatBoost",
		icon: "/images/skills/common/intensity_boost.png",
		description: "Skill Intensity +12%",
		attributes: [{ label: "Intensity", value: 12, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	// Skill Range
	SKILL_RANGE_12: {
		id: 111,
		name: "Skill Range Boost",
		category: "StatBoost",
		icon: "/images/skills/common/range_boost.png",
		description: "Skill Range +12%",
		attributes: [{ label: "Range", value: 12, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	SKILL_RANGE_18: {
		id: 112,
		name: "Skill Range Boost",
		category: "StatBoost",
		icon: "/images/skills/common/range_boost.png",
		description: "Skill Range +18%",
		attributes: [{ label: "Range", value: 18, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	// Skill Duration
	SKILL_DURATION_6: {
		id: 121,
		name: "Skill Duration Boost",
		category: "StatBoost",
		icon: "/images/skills/common/duration_boost.png",
		description: "Skill Duration +6%",
		attributes: [{ label: "Duration", value: 6, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	SKILL_DURATION_9: {
		id: 122,
		name: "Skill Duration Boost",
		category: "StatBoost",
		icon: "/images/skills/common/duration_boost.png",
		description: "Skill Duration +9%",
		attributes: [{ label: "Duration", value: 9, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	// Skill efficiency
	SKILL_EFFICIENCY_5: {
		id: 131,
		name: "Skill Efficiency Boost",
		category: "StatBoost",
		icon: "/images/skills/common/efficiency_boost.png",
		description: "Skill Efficiency +5%",
		attributes: [{ label: "Efficiency", value: 5, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	SKILL_EFFICIENCY_7_5: {
		id: 132,
		name: "Skill Efficiency Boost",
		category: "StatBoost",
		icon: "/images/skills/common/efficiency_boost.png",
		description: "Skill Efficiency +7.5%",
		attributes: [{ label: "Efficiency", value: 7.5, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	// Morale
	MORALE_6: {
		id: 141,
		name: "Morale Boost",
		category: "StatBoost",
		icon: "/images/skills/common/morale_boost.png",
		description: "Morale +6%",
		attributes: [{ label: "Morale", value: 6, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	MORALE_9: {
		id: 142,
		name: "Morale Boost",
		category: "StatBoost",
		icon: "/images/skills/common/morale_boost.png",
		description: "Morale +9%",
		attributes: [{ label: "Morale", value: 9, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	//Resolve
	RESOLVE_2: {
		id: 151,
		name: "Resolve Boost",
		category: "StatBoost",
		icon: "/images/skills/common/resolve_boost.png",
		description: "Resolve +2%",
		attributes: [{ label: "Resolve", value: 2, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	RESOLVE_3: {
		id: 152,
		name: "Resolve Boost",
		category: "StatBoost",
		icon: "/images/skills/common/resolve_boost.png",
		description: "Resolve +3%",
		attributes: [{ label: "Resolve", value: 3, isPercentage: true, suffix: "%" }],
	} as StaticNode,

	// --- Rare Stat Boosts ---

	// Weapon Crit Chance
	WEAPON_CRIT_CHANCE_20: {
		id: 201,
		name: "Crit Chance Boost",
		category: "StatBoost",
		icon: "/images/skills/common/crit_chance_boost.png",
		description: "Weapon Crit Chance +20%",
		attributes: [{ label: "Crit Chance", value: 20, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	WEAPON_CRIT_CHANCE_30: {
		id: 202,
		name: "Crit Chance Boost",
		category: "StatBoost",
		icon: "/images/skills/common/crit_chance_boost.png",
		description: "Weapon Crit Chance +30%",
		attributes: [{ label: "Crit Chance", value: 30, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	// MultiShoot Boosts
	MULTISHOOT_15: {
		id: 211,
		name: "MultiShoot Boost",
		category: "StatBoost",
		icon: "/images/skills/common/multishoot_boost.png",
		description: "MultiShoot +15%",
		attributes: [{ label: "MultiShoot", value: 15, isPercentage: true, suffix: "%" }],
	} as StaticNode,
	MULTISHOOT_22_5: {
		id: 212,
		name: "MultiShoot Boost",
		category: "StatBoost",
		icon: "/images/skills/common/multishoot_boost.png",
		description: "MultiShoot +22.5%",
		attributes: [{ label: "MultiShoot", value: 22.5, isPercentage: true, suffix: "%" }],
	} as StaticNode,


} as const;