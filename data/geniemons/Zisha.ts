import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const ZISHA_GENIEMON: ActiveGeniemon = {
	id: 401,
	name: "Zisha",
	rarity: 3,
	category: "Active",
	element: "Umbro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet01",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Zisha03",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Zisha02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Zisha01",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 468, incremental: 156, isPercentage: true },
			{ base: 10 },
		]
	},
	passiveSkill: {
		description: "passive",
		params: [
			{ base: 0.75, incremental: 0.25, isPercentage: true },
			{ base: 3, incremental: 1, isPercentage: true },
		]
	}
};
