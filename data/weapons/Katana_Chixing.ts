import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const KATANA_CHIXING: MeleeWeapon = {
	id: 10602,
	category: "Melee",
	name: "name",
	icon: "T_Head_Katana_Chixing",
	image: "T_Bust_Katana_Chixing",
	type: "Katana",
	element: "Non",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 36, incremental: 7.2 }, isPercentage: true },
		]
	},
	stats: {
		atk: 17,
		critChance: 23,
		critDamage: 215,
		atkSpeed: 1,
		triggerProb: 20,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Katana", [
		{ label: "ComboDamage1", value: 20, isPercentage: true, suffix: "x 3" },
		{ label: "ComboDamage2", value: 30, isPercentage: true, suffix: "x 4" },
		{ label: "ComboDamage3", value: 40, isPercentage: true, suffix: "x2 + 45%" },
		{ label: "ComboDamage4", value: 85, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 10, isPercentage: true, suffix: "x 9" },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	]),
};

