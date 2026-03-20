import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SWORDWHIP_BUYU: MeleeWeapon = {
	id: 10501,
	category: "Melee",
	name: "name",
	icon: "T_Head_Swordwhip_Buyu",
	image: "T_Bust_Swordwhip_Buyu",
	type: "Swordwhip",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true },
			{ value: { base: 8.6, incremental: 1.72 }, isPercentage: true },
			{ value: 15 },
			{ value: 10 },
		]
	},
	stats: {
		atk: 21,
		critChance: 20,
		critDamage: 225,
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

