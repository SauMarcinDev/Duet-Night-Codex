import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";


// Auto-generated draft from datamined weapon snippets.

export const CANNON_YINBAI: RangedWeapon = {
	id: 20305,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Cannon_Yinbai",
	image: "T_Bust_Cannon_Yinbai",
	type: "Cannon",
	element: "Non",
	attackType: "Spike",
	released: true,
	releaseDate: "28/10/2025",
	skill: {
		description: "description",
		params: [
			{ value: { base: 25, incremental: 5 }, isPercentage: true },
			{ value: { base: 5, incremental: 1 }, isPercentage: true },
			{ value: 12 },
			{ value: 10 },
		]
	},
	stats: {
		atk: 19,
		critChance: 25,
		critDamage: 235,
		atkSpeed: 1,
		triggerProb: 30,
		multishot: 1,
		magCapacity: 200,
		maxAmmo: 500,
		ammoConversion: 330,
	},
	multipliers: getWeaponMultipliers("Cannon", [
		{ label: "BullutDamage", value: 7.2, isPercentage: true },
		{ label: "ShootingRate", value: 0.35, isPercentage: false, suffix: "ShootingPerSecond" },
		{ label: "ShootingRate2", value: 0.25, isPercentage: false, suffix: "ShootingPerSecond" },
		{ label: "ShootingRate3", value: 0.15, isPercentage: false, suffix: "ShootingPerSecond" },
		{ label: "ShootingRate4", value: 0.05, isPercentage: false, suffix: "ShootingPerSecond" },
	]),
};

