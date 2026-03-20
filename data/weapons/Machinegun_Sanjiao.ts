import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_SANJIAO: RangedWeapon = {
	id: 20505,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Sanjiao",
	image: "T_Bust_Machinegun_Sanjiao",
	type: "Machinegun",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 30, incremental: 6 }, isPercentage: true, basedOn: "MagCapacity" },
			{ value: { base: 1.7, incremental: 0.34 }, isPercentage: true },
			{ value: { base: 51, incremental: 10.2 }, isPercentage: true },
			{ value: { base: 25, incremental: 5 }, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 24,
		critDamage: 215,
		atkSpeed: 1,
		triggerProb: 28,
		multishot: 1,
		magCapacity: 25,
		maxAmmo: 120,
		ammoConversion: 220,
	},
	multipliers: getWeaponMultipliers("Machinegun", [
		{ label: "RayDamage", value: 5, isPercentage: true },
		{ label: "ExploreDamage", value: 291.5, isPercentage: true },
	]),
};

