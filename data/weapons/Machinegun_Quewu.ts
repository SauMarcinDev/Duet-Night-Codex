import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_QUEWU: RangedWeapon = {
	id: 20506,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Quewu",
	image: "T_Bust_Machinegun_Quewu",
	type: "Machinegun",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 30, incremental: 6 }, isPercentage: true, basedOn: "MagCapacity" },
			{ value: { base: 5, incremental: 1 }, isPercentage: true },
			{ value: 6 },
			{ value: 10 },
		]
	},
	stats: {
		atk: 16,
		critChance: 22,
		critDamage: 210,
		atkSpeed: 1,
		triggerProb: 15,
		multishot: 1,
		magCapacity: 60,
		maxAmmo: 150,
		ammoConversion: 210,
	},
	multipliers: getWeaponMultipliers("Machinegun", [
		{ label: "BullutDamage", value: 4.1, isPercentage: true },
		{ label: "ShootingRate", value: 0.1, isPercentage: false, suffix: "ShootingPerSecond" },
	]),
};

