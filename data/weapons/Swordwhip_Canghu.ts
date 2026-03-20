import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SWORDWHIP_CANGHU: MeleeWeapon = {
	id: 10504,
	category: "Melee",
	name: "name",
	icon: "T_Head_Swordwhip_Canghu",
	image: "T_Bust_Swordwhip_Canghu",
	type: "Swordwhip",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 75, incremental: 15 }, isPercentage: true, basedOn: "TriggerProb" },
			{ value: { base: 44, incremental: 8.8 }, isPercentage: true },
			{ value: 6 },
		]
	},
	stats: {
		atk: 17,
		critChance: 26,
		critDamage: 235,
		atkSpeed: 1,
		triggerProb: 12,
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

