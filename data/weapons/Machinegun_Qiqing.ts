import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_QIQING: RangedWeapon = {
	id: 20503,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Qiqing",
	image: "T_Bust_Machinegun_Qiqing",
	type: "Machinegun",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 75, incremental: 15 }, isPercentage: true, basedOn: "TriggerProb" },
			{ value: { base: 30, incremental: 6 }, isPercentage: true },
		]
	},
	stats: {
		atk: 19,
		critChance: 15,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 33,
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

