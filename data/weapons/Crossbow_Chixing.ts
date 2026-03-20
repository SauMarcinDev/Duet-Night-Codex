import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const CROSSBOW_CHIXING: RangedWeapon = {
	id: 20201,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Crossbow_Chixing",
	image: "T_Bust_Crossbow_Chixing",
	type: "Crossbow",
	element: "Non",
	attackType: "Spike",
	skill: {
		description: "description",
		params: [
			{ value: { base: 24, incremental: 4.8 }, isPercentage: true },
		]
	},
	stats: {
		atk: 21,
		critChance: 20,
		critDamage: 220,
		atkSpeed: 1,
		triggerProb: 28,
		multishot: 1,
		magCapacity: 20,
		maxAmmo: 150,
		ammoConversion: 60,
	},
	multipliers: getWeaponMultipliers("Crossbow", [
		{ label: "BullutDamage", value: 47, isPercentage: true },
	]),
};

