import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const KATANA_FEIQIE: MeleeWeapon = {
	id: 10601,
	category: "Melee",
	name: "name",
	icon: "T_Head_Katana_Feiqie",
	image: "T_Bust_Katana_Feiqie",
	type: "Katana",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 62.5, incremental: 12.5 }, isPercentage: true, basedOn: "CritDamage" },
			{ value: { base: 9, incremental: 1.8 }, isPercentage: true },
		]
	},
	stats: {
		atk: 19,
		critChance: 22,
		critDamage: 225,
		atkSpeed: 1,
		triggerProb: 15,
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

