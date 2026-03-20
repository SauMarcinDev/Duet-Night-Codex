import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const HEIYAO_GENIEMON: ActiveGeniemon = {
	id: 421,
	name: "Heiyao",
	rarity: 5,
	category: "Active",
	element: "Umbro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Heiyao",
	variants: [
		{
			id: "default",
			icon: "T_Head_Pet_Heiyao",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 1170, incremental: 390, isPercentage: true },
			{ base: 6, incremental: 2, isPercentage: true },
			{ base: 12 },
		]
	},
	passiveSkill: {
		description: "passive",
		params: [
			{ base: 2.4, incremental: 0.8, isPercentage: true },
			{ base: 0.9, incremental: 0.3, isPercentage: true },
		]
	}
};
