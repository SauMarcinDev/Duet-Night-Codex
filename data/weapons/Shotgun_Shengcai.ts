import { RangedWeapon } from "@/types";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";

export const SHOTGUN_SHENGCAI: RangedWeapon = {
	id: 20403,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Shotgun_Shengcai",
	image: "T_Bust_Shotgun_Shengcai",
	type: "Shotgun",
	element: "Non",
	attackType: "Slash",
	skill: {
		description: "description",
		params: [
			{ value: { base: 62.5, incremental: 12.5 }, isPercentage: true, basedOn: "CritDamage" },
			{ value: { base: 45, incremental: 9 }, isPercentage: true },
		]
	},
	stats: {
		atk: 17,
		critChance: 20,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 15,
		multishot: 1,
		magCapacity: 5,
		maxAmmo: 60,
		ammoConversion: 25,
	},
	multipliers: getWeaponMultipliers("Shotgun", [
		{ label: "ExploreDamage", value: 139, isPercentage: true },
		{ label: "ExploreRadius", value: 3, isPercentage: false, suffix: "Meter" },
	]),
};

