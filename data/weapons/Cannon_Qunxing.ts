import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CANNON_QUNXING: RangedWeapon = {
	id: 20301,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Cannon_Qunxing",
	image: "T_Bust_Cannon_Qunxing",
	type: "Cannon",
	element: "Non",
	attackType: "Smash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 0.25, incremental: 0.05 } },
			{ value: { base: 8.75, incremental: 1.75 }, isPercentage: true },
			{ value: 15 },
			{ value: 10 },
		]
	},
	stats: {
		atk: 14,
		critChance: 20,
		critDamage: 240,
		atkSpeed: 1,
		triggerProb: 18,
		multishot: 1,
		magCapacity: 8,
		maxAmmo: 40,
		ammoConversion: 25,
	},
	multipliers: getWeaponMultipliers("Cannon", [
		{ label: "ExploreDamage", value: 80, isPercentage: true },
		{ label: "ExploreDamage2", value: 15, isPercentage: true },
		{ label: "ExploreRadius", value: 3, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius2", value: 3, isPercentage: false, suffix: "Meter" },
	]),
};

