import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const PISTOL_CHIXING: RangedWeapon = {
	id: 20102,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Pistol_Chixing",
	image: "T_Bust_Pistol_Chixing",
	type: "Pistol",
	element: "Non",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 60, incremental: 12 }, isPercentage: true },
		]
	},
	stats: {
		atk: 15,
		critChance: 25,
		critDamage: 230,
		atkSpeed: 1,
		triggerProb: 15,
		multishot: 1,
		magCapacity: 15,
		maxAmmo: 150,
		ammoConversion: 40,
	},
	multipliers: getWeaponMultipliers("Pistol", [
		{ label: "BullutDamage", value: 71, isPercentage: true },
	]),
};

