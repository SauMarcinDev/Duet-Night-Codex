import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const BOW_SHASHI: RangedWeapon = {
	id: 20601,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Bow_Shashi",
	image: "T_Bust_Bow_Shashi",
	type: "Bow",
	element: "Non",
	attackType: "Spike",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 25, incremental: 5 }, isPercentage: true },
			{ value: { base: 9, incremental: 1.8 }, isPercentage: true },
			{ value: { base: 45, incremental: 9 }, isPercentage: true },
		]
	},
	stats: {
		atk: 17,
		critChance: 19,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 20,
		multishot: 1,
		maxAmmo: 50,
		ammoConversion: 50,
	},
	multipliers: getWeaponMultipliers("Bow", [
		{ label: "BullutDamage", value: 35, isPercentage: true },
		{ label: "BullutDamage2", value: 60, isPercentage: true },
		{ label: "BullutDamage3", value: 143, isPercentage: true },
		{ label: "BullutWidth", value: 0.2, isPercentage: false, suffix: "Meter" },
		{ label: "BullutWidth2", value: 1, isPercentage: false, suffix: "Meter" },
		{ label: "BullutWidth3", value: 1, isPercentage: false, suffix: "Meter" },
	]),
};

