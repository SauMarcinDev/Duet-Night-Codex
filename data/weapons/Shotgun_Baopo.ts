import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SHOTGUN_BAOPO: RangedWeapon = {
	id: 20405,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Shotgun_Baopo",
	image: "T_Bust_Shotgun_Baopo",
	type: "Shotgun",
	element: "Umbro",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true },
			{ value: { base: 20, incremental: 4 }, isPercentage: true },
			{ value: 15 },
		]
	},
	stats: {
		atk: 15,
		critChance: 15,
		critDamage: 165,
		atkSpeed: 1,
		triggerProb: 10,
		multishot: 1,
		magCapacity: 12,
		maxAmmo: 60,
		ammoConversion: 30,
	},
	multipliers: getWeaponMultipliers("Shotgun", [
		{ label: "BullutDamage", value: 33, isPercentage: true },
		{ label: "ExploreDamage", value: 200, isPercentage: true },
		{ label: "BullutWidth", value: 2.8, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius", value: 10, isPercentage: false, suffix: "Meter" },
	]),
};
