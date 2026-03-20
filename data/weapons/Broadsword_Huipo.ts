import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const BROADSWORD_HUIPO: MeleeWeapon = {
	id: 10101,
	category: "Melee",
	name: "name",
	icon: "T_Head_Broadsword_Huipo",
	image: "T_Bust_Broadsword_Huipo",
	type: "Sword",
	element: "Non",
	attackType: "Smash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 60, incremental: 12 }, isPercentage: true },
		]
	},
	stats: {
		atk: 19,
		critChance: 25,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 15,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Claymore", [
		{ label: "ComboDamage1", value: 45, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 40, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage4", value: 82, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 113, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	]),
};

