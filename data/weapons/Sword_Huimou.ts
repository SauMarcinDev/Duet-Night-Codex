import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SWORD_HUIMOU: MeleeWeapon = {
	id: 10104,
	category: "Melee",
	name: "name",
	icon: "T_Head_Sword_Huimou",
	image: "T_Bust_Sword_Huimou",
	type: "Sword",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true },
			{ value: { base: 25, incremental: 5 }, isPercentage: true },
			{ value: 350, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 20,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 33,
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

