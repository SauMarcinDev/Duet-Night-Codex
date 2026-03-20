import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_RUOHUA: RangedWeapon = {
	id: 20510,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Ruohua",
	image: "T_Bust_Machinegun_Ruohua",
	type: "Machinegun",
	element: "Lumino",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 15, incremental: 3 }, isPercentage: true },
			{ value: { base: 17.5, incremental: 3.5 }, isPercentage: true },
			{ value: 24 },
			{ value: 9 },
		]
	},
	stats: {
		atk: 18,
		critChance: 22,
		critDamage: 220,
		atkSpeed: 1,
		triggerProb: 33,
		multishot: 1,
		maxAmmo: 15,
		ammoConversion: 10,
	},
	multipliers: getWeaponMultipliers("Machinegun", [
		{ label: "BullutDamage", value: 6, isPercentage: true },
		{ label: "ShootingRate", value: 0.1, isPercentage: false, suffix: "ShootingPerSecond" },
	]),
};
