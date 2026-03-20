import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CROSSBOW_LANSE: RangedWeapon = {
	id: 20203,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Crossbow_Lanse",
	image: "T_Bust_Crossbow_Lanse",
	type: "Crossbow",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 15, incremental: 3 }, isPercentage: true },
			{ value: { base: 45, incremental: 9 }, isPercentage: true },
			{ value: { base: 15, incremental: 3 } },
		]
	},
	stats: {
		atk: 19,
		critChance: 20,
		critDamage: 225,
		atkSpeed: 1,
		triggerProb: 25,
		multishot: 1,
		magCapacity: 20,
		maxAmmo: 150,
		ammoConversion: 60,
	},
	multipliers: getWeaponMultipliers("Crossbow", [
		{ label: "BullutDamage", value: 47, isPercentage: true },
		{ label: "ReboundDamage", value: 47, isPercentage: true },
	]),
};

