import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CANNON_CHIXING: RangedWeapon = {
	id: 20303,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Cannon_Chixing",
	image: "T_Bust_Cannon_Chixing",
	type: "Cannon",
	element: "Non",
	attackType: "Smash",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 36, incremental: 7.2 }, isPercentage: true },
		]
	},
	stats: {
		atk: 18,
		critChance: 20,
		critDamage: 180,
		atkSpeed: 1,
		triggerProb: 20,
		multishot: 1,
		magCapacity: 8,
		maxAmmo: 40,
		ammoConversion: 35,
	},
	multipliers: getWeaponMultipliers("Cannon", [
		{ label: "ExploreDamage", value: 95, isPercentage: true },
		{ label: "ExploreRadius", value: 3, isPercentage: false, suffix: "Meter" },
	]),
};

