import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SCYTHE_YIHE: MeleeWeapon = {
	id: 10208,
	category: "Melee",
	name: "name",
	icon: "T_Head_Scythe_Yihe",
	image: "T_Bust_Scythe_Yihe",
	type: "Polearm",
	element: "Non",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true, basedOn: "CritChance" },
			{ value: { base: 1.7, incremental: 0.34 }, isPercentage: true },
		]
	},
	stats: {
		atk: 21,
		critChance: 20,
		critDamage: 185,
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

