import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SCYTHE_XIJI: MeleeWeapon = {
	id: 10204,
	category: "Melee",
	name: "name",
	icon: "T_Head_Scythe_Xiji",
	image: "T_Bust_Scythe_Xiji",
	type: "Polearm",
	element: "Anemo",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 5, incremental: 1 }, isPercentage: true },
			{ value: { base: 8, incremental: 1.6 }, isPercentage: true },
			{ value: { base: 15, incremental: 3 }, isPercentage: true },
			{ value: 15 },
			{ value: 0.2 },
		]
	},
	stats: {
		atk: 22,
		critChance: 23,
		critDamage: 250,
		atkSpeed: 1,
		triggerProb: 10,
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
