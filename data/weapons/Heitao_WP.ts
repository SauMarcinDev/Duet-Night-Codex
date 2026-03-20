import { ConsonanceWeapon } from "@/types";

// Auto-generated draft from datamined consonance weapon snippets.
// NOTE: Consonance weapons scale with the owner's level and cannot be enhanced or swapped separately.
// NOTE: Skill and multiplier sections are intentionally omitted because these weapons only expose base stats in Armoury.

export const HEITAO_WP: ConsonanceWeapon = {
	id: 110101,
	weaponKind: "Consonance",
	ownerCharacterId: 1101,
	ownerInternalName: "Heitao",
	scalesWithCharacterLevel: true,
	category: "Melee",
	name: "name",
	icon: "T_Head_Heitao_WP",
	image: "T_Bust_Heitao_WP",
	type: "Sword",
	element: "Umbro",
	attackType: "Slash",
	skill: {
		description: "",
		params: [],
	},
	multipliers: [],
	stats: {
		atk: 24,
		critChance: 12,
		critDamage: 150,
		atkSpeed: 1,
		triggerProb: 50,
	},
	released: true,
};
