import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CANNON_CHIQIANG: RangedWeapon = {
	id: 20302,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Cannon_Chiqiang",
	image: "T_Bust_Cannon_Chiqiang",
	type: "Cannon",
	element: "Pyro",
	attackType: "Slash",
	released: false,
	skill: {
		description: "description",
		params: [
			{ value: { base: 37.5, incremental: 7.5 }, isPercentage: true },
			{ value: { base: 12, incremental: 2.4 }, isPercentage: true },
			{ value: 12 },
			{ value: 4 },
		]
	},
	stats: {
		atk: 15,
		critChance: 20,
		critDamage: 240,
		atkSpeed: 1,
		triggerProb: 20,
		multishot: 1,
		magCapacity: 9,
		maxAmmo: 120,
		ammoConversion: 45,
	},
	multipliers: getWeaponMultipliers("Cannon", [
		{ label: "ExploreDamage", value: 32, isPercentage: true },
		{ label: "ExploreDamage2", value: 32, isPercentage: true },
		{ label: "ExploreDamage3", value: 32, isPercentage: true },
		{ label: "ExploreRadius", value: 3, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius2", value: 3, isPercentage: false, suffix: "Meter" },
		{ label: "ExploreRadius3", value: 3, isPercentage: false, suffix: "Meter" },
	]),
};
