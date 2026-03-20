import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const BOW_YINBU: RangedWeapon = {
	id: 20603,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Bow_Yinbu",
	image: "T_Bust_Bow_Yinbu",
	type: "Bow",
	element: "Lumino",
	attackType: "Slash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 30, incremental: 6 }, isPercentage: true },
			{ value: { base: 35, incremental: 7 }, isPercentage: true },
			{ value: 6 },
		]
	},
	stats: {
		atk: 15,
		critChance: 22,
		critDamage: 220,
		atkSpeed: 1,
		triggerProb: 30,
		multishot: 1,
		maxAmmo: 150,
		ammoConversion: 125,
	},
	multipliers: getWeaponMultipliers("Bow", [
		{ label: "BullutDamage", value: 18, isPercentage: true },
		{ label: "BullutWidth", value: 0.2, isPercentage: false, suffix: "Meter" },
	]),
};
