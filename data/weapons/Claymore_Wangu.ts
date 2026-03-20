import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CLAYMORE_WANGU: MeleeWeapon = {
	id: 10304,
	category: "Melee",
	name: "name",
	icon: "T_Head_Claymore_Wangu",
	image: "T_Bust_Claymore_Wangu",
	type: "Claymore",
	element: "Electro",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 15, incremental: 3 }, isPercentage: true },
			{ value: { base: 25, incremental: 5 }, isPercentage: true },
			{ value: 12 },
			{ value: 3 },
		]
	},
	stats: {
		atk: 22,
		critChance: 20,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 33,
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
