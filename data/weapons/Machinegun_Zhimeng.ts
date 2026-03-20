import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_ZHIMENG: RangedWeapon = {
	id: 20509,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Zhimeng",
	image: "T_Bust_Machinegun_Zhimeng",
	type: "Machinegun",
	element: "Lumino",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 30, incremental: 6 }, isPercentage: true },
			{ value: 30, isPercentage: true },
			{ value: { base: 9, incremental: 1.8 }, isPercentage: true },
			{ value: 15 },
			{ value: 10 },
		]
	},
	stats: {
		atk: 15,
		critChance: 24,
		critDamage: 240,
		atkSpeed: 1,
		triggerProb: 15,
		multishot: 1,
		magCapacity: 50,
		maxAmmo: 120,
		ammoConversion: 150,
	},
	multipliers: getWeaponMultipliers("Machinegun", [
		{ label: "RayDamage", value: 20, isPercentage: true },
		{ label: "ShootingRate", value: 0.125, isPercentage: false, suffix: "ShootingPerSecond" },
	]),
};
