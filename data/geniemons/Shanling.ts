import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const SHANLING_GENIEMON: ActiveGeniemon = {
	id: 406,
	name: "Shanling",
	rarity: 3,
	category: "Active",
	element: "Lumino",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet06",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Shanling01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Shanling02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Shanling03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 468, incremental: 156, isPercentage: true },
			{ base: 1.8, incremental: 0.6, isPercentage: true },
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
