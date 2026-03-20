import { MeleeWeapon } from "@/types";

export const POLEARM_SAIREN: MeleeWeapon = {
	id: 10201,
	category: "Melee",
	name: "name",
	icon: "T_Head_Polearm_Sairen",
	image: "T_Bust_Polearm_Sairen",
	type: "Polearm",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 30, incremental: 6 }, isPercentage: true },
			{ value: { base: 3.6, incremental: 0.72 }, isPercentage: true },
			{ value: 15, },
			{ value: 12, },
		]
	},
	stats: {
		atk: 21,
		critChance: 22,
		critDamage: 220,
		atkSpeed: 1,
		triggerProb: 22,
	},
};

