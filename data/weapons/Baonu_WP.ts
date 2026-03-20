import { ConsonanceWeapon } from "@/types";

// Auto-generated draft from datamined consonance weapon snippets.
// NOTE: Consonance weapons scale with the owner's level and cannot be enhanced or swapped separately.
// NOTE: Skill and multiplier sections are intentionally omitted because these weapons only expose base stats in Armoury.

export const BAONU_WP: ConsonanceWeapon = {
	id: 150101,
	weaponKind: "Consonance",
	ownerCharacterId: 1501,
	ownerInternalName: "Baonu",
	scalesWithCharacterLevel: true,
	category: "Melee",
	name: "name",
	icon: "T_Head_Baonu_WP",
	image: "T_Bust_Baonu_WP",
	type: "Claymore",
	element: "Lumino",
	attackType: "Smash",
	skill: {
		description: "",
		params: [],
	},
	multipliers: [],
	stats: {
		atk: 15,
		critChance: 20,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 25,
	},
	released: true,
};
