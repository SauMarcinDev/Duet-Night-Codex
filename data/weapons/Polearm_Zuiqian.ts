import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const POLEARM_ZUIQIAN: MeleeWeapon = {
	id: 10203,
	category: "Melee",
	name: "name",
	icon: "T_Head_Polearm_Zuiqian",
	image: "T_Bust_Polearm_Zuiqian",
	type: "Polearm",
	element: "Electro",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 20, incremental: 4 }, isPercentage: true },
			{ value: { base: 5, incremental: 1 }, isPercentage: true },
			{ value: 10 },
			{ value: 5 },
		]
	},
	stats: {
		atk: 20,
		critChance: 30,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 15,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Polearm", [
		{ label: "ComboDamage1", value: 35, isPercentage: true },
		{ label: "ComboDamage2", value: 25, isPercentage: true, suffix: "x 3" },
		{ label: "ComboDamage3", value: 50, isPercentage: true },
		{ label: "ComboDamage4", value: 40, isPercentage: true },
		{ label: "ComboDamage5", value: 75, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 10, isPercentage: true },
		{ label: "FallAttackDemage", value: 47, isPercentage: true },
		{ label: "SlideAttackDemage", value: 40, isPercentage: true },
	]),
};
