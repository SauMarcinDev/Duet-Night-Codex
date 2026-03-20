import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SWORD_ZHUIYI: MeleeWeapon = {
	id: 10103,
	category: "Melee",
	name: "name",
	icon: "T_Head_Sword_Zhuiyi",
	image: "T_Bust_Sword_Zhuiyi",
	type: "Sword",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 1, incremental: 0.2 }, basedOn: "ATKRange" },
			{ value: { base: 33, incremental: 6.6 }, isPercentage: true },
			{ value: 3 },
			{ value: 0.5 },
		]
	},
	stats: {
		atk: 17,
		critChance: 30,
		critDamage: 210,
		atkSpeed: 1,
		triggerProb: 12,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Sword", [
		{ label: "ComboDamage1", value: 45, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 40, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage4", value: 82, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 113, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	]),
};

