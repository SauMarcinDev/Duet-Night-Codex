import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_CHIXING: RangedWeapon = {
	id: 20501,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Chixing",
	image: "T_Bust_Machinegun_Chixing",
	type: "Machinegun",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 18, incremental: 3.6 }, isPercentage: true },
		]
	},
	stats: {
		atk: 17,
		critChance: 23,
		critDamage: 225,
		atkSpeed: 1,
		triggerProb: 30,
		multishot: 1,
		magCapacity: 50,
		maxAmmo: 200,
		ammoConversion: 200,
	},
	multipliers: getWeaponMultipliers("Machinegun", [
		{ label: "BullutDamage", value: 16, isPercentage: true },
		{ label: "ShootingRate", value: 0.1, isPercentage: false, suffix: "ShootingPerSecond" },
	]),
};

