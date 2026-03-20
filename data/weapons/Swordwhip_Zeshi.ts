import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SWORDWHIP_ZESHI: MeleeWeapon = {
	id: 10502,
	category: "Melee",
	name: "name",
	icon: "T_Head_Swordwhip_Zeshi",
	image: "T_Bust_Swordwhip_Zeshi",
	type: "Swordwhip",
	element: "Hydro",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 20, incremental: 4 }, isPercentage: true },
			{ value: { base: 17, incremental: 3.4 }, isPercentage: true },
			{ value: 6 },
		]
	},
	stats: {
		atk: 18,
		critChance: 30,
		critDamage: 210,
		atkSpeed: 1,
		triggerProb: 15,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Swordwhip", [
		{ label: "ComboDamage1", value: 40, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 60, isPercentage: true },
		{ label: "ComboDamage4", value: 50, isPercentage: true, suffix: "x 2" },
		{ label: "HeavyAttackDemage", value: 16.1, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	]),
};
