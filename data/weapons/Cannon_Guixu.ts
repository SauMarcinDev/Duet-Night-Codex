import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CANNON_GUIXU: RangedWeapon = {
	id: 20304,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Cannon_Guixu",
	image: "T_Bust_Cannon_Guixu",
	type: "Cannon",
	element: "Non",
	attackType: "Slash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 62.5, incremental: 12.5 }, isPercentage: true },
			{ value: { base: 38, incremental: 7 }, isPercentage: true },
		]
	},
	stats: {
		atk: 16,
		critChance: 22,
		critDamage: 215,
		atkSpeed: 1,
		triggerProb: 20,
		multishot: 1,
		magCapacity: 8,
		maxAmmo: 20,
		ammoConversion: 30,
	},
	multipliers: getWeaponMultipliers("Cannon", [
		{ label: "ExploreDamage", value: 15, isPercentage: true },
		{ label: "DotDamage", value: 4, isPercentage: true },
		{ label: "ExploreDamage2", value: 8, isPercentage: true },
		{ label: "ExploreRadius", value: 3, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius2", value: 3, isPercentage: false, suffix: "Meter" },
	]),
};

