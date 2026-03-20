import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const JINQING_GENIEMON: ActiveGeniemon = {
	id: 422,
	name: "Jinqing",
	rarity: 5,
	category: "Active",
	element: "Hydro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Jinqing",
	variants: [
		{
			id: "default",
			icon: "T_Head_Pet_Jinqing",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 4.05, incremental: 1.35, isPercentage: true },
			{ base: 12 },
			{ base: 16.2, incremental: 5.4, isPercentage: true },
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
