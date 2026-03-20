import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const DUALBLADE_LIUJIN: MeleeWeapon = {
	id: 10402,
	category: "Melee",
	name: "name",
	icon: "T_Head_Dualblade_Liujin",
	image: "T_Bust_Dualblade_Liujin",
	type: "Dualblade",
	element: "Non",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 62.5, incremental: 12.5 }, isPercentage: true, basedOn: "CritDamage" },
			{ value: { base: 75, incremental: 15 }, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 24,
		critDamage: 215,
		atkSpeed: 1,
		triggerProb: 15,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Dualblade", [
		{ label: "ComboDamage1", value: 20, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage2", value: 25, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage3", value: 38, isPercentage: true },
		{ label: "ComboDamage4", value: 43, isPercentage: true, suffix: "x 3" },
		{ label: "HeavyAttackDemage", value: 20, isPercentage: true, suffix: "x 6" },
		{ label: "HeavyAttackDemage2", value: 55, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 36, isPercentage: true, suffix: "x 2" },
	]),
};

