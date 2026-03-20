import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CROSSBOW_GAOYU: RangedWeapon = {
	id: 20205,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Crossbow_Gaoyu",
	image: "T_Bust_Crossbow_Gaoyu",
	type: "Crossbow",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 50, incremental: 10 }, isPercentage: true, basedOn: "CritChance" },
			{ value: { base: 6.25, incremental: 1.25 }, isPercentage: true },
			{ value: 12 },
			{ value: 10 },
		]
	},
	stats: {
		atk: 18,
		critChance: 25,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 15,
		multishot: 1,
		magCapacity: 20,
		maxAmmo: 150,
		ammoConversion: 60,
	},
	multipliers: getWeaponMultipliers("Crossbow", [
		{ label: "BullutDamage", value: 47, isPercentage: true },
	]),
};

