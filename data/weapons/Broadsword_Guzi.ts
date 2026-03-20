import { MeleeWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const BROADSWORD_GUZI: MeleeWeapon = {
	id: 10102,
	category: "Melee",
	name: "name",
	icon: "T_Head_Broadsword_Guzi",
	image: "T_Bust_Broadsword_Guzi",
	type: "Sword",
	element: "Hydro",
	attackType: "Spike",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 75, incremental: 15 }, isPercentage: true, basedOn: "TriggerProb" },
			{ value: { base: 33, incremental: 6.6 }, isPercentage: true },
			{ value: 6 },
		]
	},
	stats: {
		atk: 20,
		critChance: 22,
		critDamage: 215,
		atkSpeed: 1,
		triggerProb: 30,
		atkRange: 0,
	},
	multipliers: getWeaponMultipliers("Claymore", [
		{ label: "ComboDamage1", value: 45, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 40, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage4", value: 82, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 113, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	]),
};
