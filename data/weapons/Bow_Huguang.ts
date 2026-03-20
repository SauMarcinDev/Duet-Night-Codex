import { RangedWeapon } from "@/types";

export const BOW_HUGUANG: RangedWeapon = {
	id: 20602,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Bow_Huguang",
	image: "T_Bust_Bow_Huguang",
	type: "Bow",
	element: "Non",
	attackType: "Smash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 15, incremental: 3 }, isPercentage: true },
			{ value: 16, },
			{ value: { base: 10, incremental: 2 }, isPercentage: true },
			{ value: { base: 10, incremental: 2 }, isPercentage: true },
			{ value: { base: 7.5, incremental: 1.5 }, isPercentage: true },
			{ value: { base: 10, incremental: 2 }, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 26,
		critDamage: 220,
		atkSpeed: 1,
		triggerProb: 20,
		multishot: 1,
		maxAmmo: 150,
		ammoConversion: 475,
	},
	multipliers: [
		{ label: "BullutDamage", value: 6.3, isPercentage: true },
		{ label: "BullutNum", value: 7, isPercentage: false },
	],
};

