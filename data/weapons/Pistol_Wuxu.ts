import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const PISTOL_WUXU: RangedWeapon = {
	id: 20101,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Pistol_Wuxu",
	image: "T_Bust_Pistol_Wuxu",
	type: "Pistol",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 75, incremental: 15 }, isPercentage: true, basedOn: "TriggerProb" },
			{ value: { base: 50, incremental: 10 }, isPercentage: true },
		]
	},
	stats: {
		atk: 16,
		critChance: 20,
		critDamage: 210,
		atkSpeed: 1,
		triggerProb: 33,
		multishot: 1,
		magCapacity: 20,
		maxAmmo: 150,
		ammoConversion: 40,
	},
	multipliers: getWeaponMultipliers("Pistol", [
		{ label: "BullutDamage", value: 71, isPercentage: true },
		{ label: "ExploreRadius", value: 3, isPercentage: false, suffix: "Meter" },
	]),
};

