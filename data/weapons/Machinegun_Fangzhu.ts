import { RangedWeapon } from "@/types";

export const MACHINEGUN_FANGZHU: RangedWeapon = {
	id: 20502,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Fangzhu",
	image: "T_Bust_Machinegun_Fangzhu",
	type: "Machinegun",
	element: "Electro",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 75, incremental: 15 }, isPercentage: true, basedOn: "TriggerProb" },
			{ value: { base: 45, incremental: 9 }, isPercentage: true },
			{ value: 10, },
		]
	},
	stats: {
		atk: 15,
		critChance: 25,
		critDamage: 220,
		atkSpeed: 1,
		triggerProb: 15,
		multishot: 1,
		magCapacity: 30,
		maxAmmo: 160,
		ammoConversion: 160,
	},
	multipliers: [
		{ label: "RayDamage", value: 17.6, isPercentage: true },
		{ label: "ReboundDamage", value: 17.6, isPercentage: true },
		{ label: "ShootingRate", value: 0.1, suffix: "ShootingPerSecond" },
	],
};
