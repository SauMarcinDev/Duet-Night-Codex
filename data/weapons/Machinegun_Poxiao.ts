import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_POXIAO: RangedWeapon = {
	id: 20504,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Poxiao",
	image: "T_Bust_Machinegun_Poxiao",
	type: "Machinegun",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 37.5, incremental: 7.5 }, isPercentage: true, basedOn: "Multishot" },
			{ value: { base: 45, incremental: 9 }, isPercentage: true },
			{ value: 20, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 26,
		critDamage: 245,
		atkSpeed: 1,
		triggerProb: 24,
		multishot: 1,
		magCapacity: 30,
		maxAmmo: 100,
		ammoConversion: 110,
	},
	multipliers: getWeaponMultipliers("Machinegun", [
		{ label: "RayDamage", value: 12, isPercentage: true },
		{ label: "RayDamage2", value: 20, isPercentage: true },
		{ label: "RayDamage3", value: 37, isPercentage: true },
		{ label: "ShootingRate", value: 0.5, isPercentage: false, suffix: "ShootingPerSecond" },
		{ label: "ShootingRate2", value: 0.35, isPercentage: false, suffix: "ShootingPerSecond" },
		{ label: "ShootingRate3", value: 0.1, isPercentage: false, suffix: "ShootingPerSecond" },
	]),
};

