import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SCYTHE_CHIXING: MeleeWeapon = {
	id: 10206,
	category: "Melee",
	name: "name",
	icon: "T_Head_Scythe_Chixing",
	image: "T_Bust_Scythe_Chixing",
	type: "Polearm",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 24, incremental: 4.8 }, isPercentage: true },
		]
	},
	stats: {
		atk: 19,
		critChance: 25,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 15,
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

