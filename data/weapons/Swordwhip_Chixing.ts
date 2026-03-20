import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SWORDWHIP_CHIXING: MeleeWeapon = {
	id: 10503,
	category: "Melee",
	name: "name",
	icon: "T_Head_Swordwhip_Chixing",
	image: "T_Bust_Swordwhip_Chixing",
	type: "Swordwhip",
	element: "Non",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 18, incremental: 3.6 }, isPercentage: true },
		]
	},
	stats: {
		atk: 19,
		critChance: 18,
		critDamage: 215,
		atkSpeed: 1,
		triggerProb: 30,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Swordwhip", [
		{ label: "ComboDamage1", value: 40, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 60, isPercentage: true },
		{ label: "ComboDamage4", value: 50, isPercentage: true, suffix: "x 2" },
		{ label: "HeavyAttackDemage", value: 16.1, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	]),
};

