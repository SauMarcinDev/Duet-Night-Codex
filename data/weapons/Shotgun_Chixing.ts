import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SHOTGUN_CHIXING: RangedWeapon = {
	id: 20401,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Shotgun_Chixing",
	image: "T_Bust_Shotgun_Chixing",
	type: "Shotgun",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 18, incremental: 3.6 }, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 20,
		critDamage: 180,
		atkSpeed: 1,
		triggerProb: 20,
		multishot: 1,
		magCapacity: 6,
		maxAmmo: 60,
		ammoConversion: 50,
	},
	multipliers: getWeaponMultipliers("Shotgun", [
		{ label: "BullutDamage", value: 30, isPercentage: true },
		{ label: "BullutNum", value: 5, isPercentage: false },
	]),
};

