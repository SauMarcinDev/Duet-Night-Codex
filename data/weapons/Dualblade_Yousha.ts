import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const DUALBLADE_YOUSHA: MeleeWeapon = {
	id: 10403,
	category: "Melee",
	name: "name",
	icon: "T_Head_Dualblade_Yousha",
	image: "T_Bust_Dualblade_Yousha",
	type: "Dualblade",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 36, incremental: 7.2 }, isPercentage: true },
		]
	},
	stats: {
		atk: 20,
		critChance: 20,
		critDamage: 235,
		atkSpeed: 1,
		triggerProb: 28,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Dualblade", [
		{ label: "ComboDamage1", value: 20, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage2", value: 25, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage3", value: 38, isPercentage: true },
		{ label: "ComboDamage4", value: 43, isPercentage: true, suffix: "x 3" },
		{ label: "HeavyAttackDemage", value: 20, isPercentage: true, suffix: "x 6" },
		{ label: "HeavyAttackDemage2", value: 55, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 36, isPercentage: true, suffix: "x 2" },
	]),
};

