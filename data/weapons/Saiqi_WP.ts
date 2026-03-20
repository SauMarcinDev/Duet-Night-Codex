import { ConsonanceWeapon } from "@/types";

// Auto-generated draft from datamined consonance weapon snippets.
// NOTE: Consonance weapons scale with the owner's level and cannot be enhanced or swapped separately.
// NOTE: Skill and multiplier sections are intentionally omitted because these weapons only expose base stats in Armoury.

export const SAIQI_WP: ConsonanceWeapon = {
	id: 530101,
	weaponKind: "Consonance",
	ownerCharacterId: 5301,
	ownerInternalName: "Saiqi",
	scalesWithCharacterLevel: true,
	category: "Ranged",
	name: "name",
	icon: "T_Head_Saiqi_WP",
	image: "T_Bust_Saiqi_WP",
	type: "Machinegun",
	element: "Anemo",
	attackType: "Spike",
	skill: {
		description: "",
		params: [],
	},
	multipliers: [],
	stats: {
		atk: 5,
		critChance: 33,
		critDamage: 200,
		atkSpeed: 1,
		triggerProb: 20,
		multishot: 1,
	},
	released: true,
};
