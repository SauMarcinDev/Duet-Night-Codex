import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const POLEARM_CHUNJUE: MeleeWeapon = {
	id: 10202,
	category: "Melee",
	name: "name",
	icon: "T_Head_Polearm_Chunjue",
	image: "T_Bust_Polearm_Chunjue",
	type: "Polearm",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 25, incremental: 5 }, isPercentage: true, basedOn: "ATKSpeed" },
			{ value: { base: 45, incremental: 9 }, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 24,
		critDamage: 215,
		atkSpeed: 1,
		triggerProb: 30,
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

