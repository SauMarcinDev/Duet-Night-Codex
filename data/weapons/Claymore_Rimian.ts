import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CLAYMORE_RIMIAN: MeleeWeapon = {
	id: 10302,
	category: "Melee",
	name: "name",
	icon: "T_Head_Claymore_Rimian",
	image: "T_Bust_Claymore_Rimian",
	type: "Claymore",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true, basedOn: "CritChance" },
			{ value: { base: 2.1, incremental: 0.42 }, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 20,
		critDamage: 205,
		atkSpeed: 1,
		triggerProb: 30,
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

