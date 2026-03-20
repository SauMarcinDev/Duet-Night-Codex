import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const BOW_CHIXING: RangedWeapon = {
	id: 20604,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Bow_Chixing",
	image: "T_Bust_Bow_Chixing",
	type: "Bow",
	element: "Non",
	attackType: "Smash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 36, incremental: 7.2 }, isPercentage: true },
		]
	},
	stats: {
		atk: 19,
		critChance: 22,
		critDamage: 205,
		atkSpeed: 1,
		triggerProb: 33,
		multishot: 1,
		maxAmmo: 150,
		ammoConversion: 475,
	},
	multipliers: getWeaponMultipliers("Bow", [
		{ label: "BullutDamage", value: 6.3, isPercentage: true },
		{ label: "BullutNum", value: 7, isPercentage: false },
	]),
};

