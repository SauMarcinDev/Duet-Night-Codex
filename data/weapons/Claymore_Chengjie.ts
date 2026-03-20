import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CLAYMORE_CHENGJIE: MeleeWeapon = {
	id: 10301,
	category: "Melee",
	name: "name",
	icon: "T_Head_Claymore_Chengjie",
	image: "T_Bust_Claymore_Chengjie",
	type: "Claymore",
	element: "Pyro",
	attackType: "Smash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true },
			{ value: { base: 15, incremental: 3 }, isPercentage: true },
			{ value: 8 },
			{ value: 3 },
		]
	},
	stats: {
		atk: 19,
		critChance: 24,
		critDamage: 205,
		atkSpeed: 1,
		triggerProb: 15,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Claymore", [
		{ label: "ComboDamage1", value: 40, isPercentage: true },
		{ label: "ComboDamage2", value: 45, isPercentage: true },
		{ label: "ComboDamage3", value: 50, isPercentage: true },
		{ label: "ComboDamage4", value: 120, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 55, isPercentage: true },
		{ label: "HeavyAttackDemage2", value: 50, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 73, isPercentage: true },
	]),
};
