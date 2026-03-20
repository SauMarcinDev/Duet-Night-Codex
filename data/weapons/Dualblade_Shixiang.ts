import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const DUALBLADE_SHIXIANG: MeleeWeapon = {
	id: 10401,
	category: "Melee",
	name: "name",
	icon: "T_Head_Dualblade_Shixiang",
	image: "T_Bust_Dualblade_Shixiang",
	type: "Dualblade",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 25, incremental: 5 }, isPercentage: true, basedOn: "ATKSpeed" },
			{ value: 45, isPercentage: true },
			{ value: { base: 1.5, incremental: 0.3 }, isPercentage: true },
		]
	},
	stats: {
		atk: 21,
		critChance: 16,
		critDamage: 210,
		atkSpeed: 1,
		triggerProb: 33,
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

