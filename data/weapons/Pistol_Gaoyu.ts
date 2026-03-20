import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const PISTOL_GAOYU: RangedWeapon = {
	id: 20103,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Pistol_Gaoyu",
	image: "T_Bust_Pistol_Gaoyu",
	type: "Pistol",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 37.5, incremental: 7.5 }, isPercentage: true, basedOn: "Multishot" },
			{ value: { base: 35, incremental: 7 }, isPercentage: true },
			{ value: 12 },
		]
	},
	stats: {
		atk: 18,
		critChance: 25,
		critDamage: 205,
		atkSpeed: 1,
		triggerProb: 30,
		multishot: 1,
		magCapacity: 15,
		maxAmmo: 150,
		ammoConversion: 40,
	},
	multipliers: getWeaponMultipliers("Pistol", [
		{ label: "BullutDamage", value: 71, isPercentage: true },
	]),
};

