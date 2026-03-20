import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const DUALBLADE_FENGYUN: MeleeWeapon = {
	id: 10404,
	category: "Melee",
	name: "name",
	icon: "T_Head_Dualblade_Fengyun",
	image: "T_Bust_Dualblade_Fengyun",
	type: "Dualblade",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 1, incremental: 0.2 }, basedOn: "ATKRange" },
			{ value: { base: 6, incremental: 1.2 }, isPercentage: true },
		]
	},
	stats: {
		atk: 20,
		critChance: 22,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 20,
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

