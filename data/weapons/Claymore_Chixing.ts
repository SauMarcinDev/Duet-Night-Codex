import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CLAYMORE_CHIXING: MeleeWeapon = {
	id: 10303,
	category: "Melee",
	name: "name",
	icon: "T_Head_Claymore_Chixing",
	image: "T_Bust_Claymore_Chixing",
	type: "Claymore",
	element: "Non",
	attackType: "Smash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 18, incremental: 3.6 }, isPercentage: true },
		]
	},
	stats: {
		atk: 17,
		critChance: 24,
		critDamage: 210,
		atkSpeed: 1,
		triggerProb: 20,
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

