import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SHOTGUN_BANZI: RangedWeapon = {
	id: 20402,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Shotgun_Banzi",
	image: "T_Bust_Shotgun_Banzi",
	type: "Shotgun",
	element: "Non",
	attackType: "Smash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true, basedOn: "CritChance" },
			{ value: { base: 217, incremental: 8.6 }, isPercentage: true },
			{ value: { base: 383, incremental: 15.4 }, isPercentage: true },
			{ value: { base: 592, incremental: 23.6 }, isPercentage: true },
		]
	},
	stats: {
		atk: 16,
		critChance: 16,
		critDamage: 180,
		atkSpeed: 1,
		triggerProb: 15,
		multishot: 1,
		magCapacity: 12,
		maxAmmo: 90,
		ammoConversion: 25,
	},
	multipliers: getWeaponMultipliers("Shotgun", [
		{ label: "ExploreDamage", value: 100, isPercentage: true },
		{ label: "ExploreRadius", value: 2, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius2", value: 3, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius3", value: 4, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius4", value: 5, isPercentage: false, suffix: "Meter" },
	]),
};

