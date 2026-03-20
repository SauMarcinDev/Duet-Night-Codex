import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const MACHINEGUN_YINLANG: RangedWeapon = {
	id: 20507,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Machinegun_Yinlang",
	image: "T_Bust_Machinegun_Yinlang",
	type: "Machinegun",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 62.5, incremental: 12.5 }, isPercentage: true, basedOn: "CritDamage" },
			{ value: { base: 4.5, incremental: 0.9 }, isPercentage: true },
			{ value: { base: 45, incremental: 9 }, isPercentage: true },
		]
	},
	stats: {
		atk: 16,
		critChance: 22,
		critDamage: 220,
		atkSpeed: 1,
		triggerProb: 25,
		multishot: 1,
		maxAmmo: 10,
		ammoConversion: 10,
	},
	multipliers: getWeaponMultipliers("Machinegun", [
		{ label: "BullutDamage", value: 6, isPercentage: true },
		{ label: "ShootingRate", value: 0.1, isPercentage: false, suffix: "ShootingPerSecond" },
	]),
};

