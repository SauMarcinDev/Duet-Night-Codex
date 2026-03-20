import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const ZIJING_GENIEMON: ActiveGeniemon = {
	id: 424,
	name: "Zijing",
	rarity: 5,
	category: "Active",
	element: "Electro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Zijing",
	variants: [
		{
			id: "default",
			icon: "T_Head_Pet_Zijing",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 40,
		params: [
			{ base: 15, incremental: 5 },
			{ base: 10.5, incremental: 3.5, isPercentage: true },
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
