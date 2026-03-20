import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SWORD_LIULANG: MeleeWeapon = {
	id: 10105,
	category: "Melee",
	name: "name",
	icon: "T_Head_Sword_Liulang",
	image: "T_Bust_Sword_Liulang",
	type: "Sword",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 25, incremental: 5 }, isPercentage: true, basedOn: "ATKSpeed" },
			{ value: { base: 28, incremental: 5.6 }, isPercentage: true },
			{ value: 3 }
		]
	},
	stats: {
		atk: 20,
		critChance: 23,
		critDamage: 210,
		atkSpeed: 1,
		triggerProb: 28,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Sword", [
		{ label: "ComboDamage1", value: 45, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 40, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage4", value: 82, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 113, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	]),
};

