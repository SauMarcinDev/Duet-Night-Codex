import { ConsonanceWeapon } from "@/types";

// Auto-generated draft from datamined consonance weapon snippets.
// NOTE: Consonance weapons scale with the owner's level and cannot be enhanced or swapped separately.
// NOTE: Skill and multiplier sections are intentionally omitted because these weapons only expose base stats in Armoury.

export const LINEN_WP: ConsonanceWeapon = {
	id: 310101,
	weaponKind: "Consonance",
	ownerCharacterId: 3101,
	ownerInternalName: "Linen",
	scalesWithCharacterLevel: true,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Linen_WP",
	image: "T_Bust_Linen_WP",
	type: "Crossbow",
	element: "Pyro",
	attackType: "Spike",
	skill: {
		description: "",
		params: [],
	},
	multipliers: [],
	stats: {
		atk: 28,
		critChance: 12,
		critDamage: 150,
		atkSpeed: 1,
		triggerProb: 50,
		multishot: 1,
	},
	released: true,
};
