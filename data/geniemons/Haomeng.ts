import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const HAOMENG_GENIEMON: ActiveGeniemon = {
	id: 409,
	name: "Haomeng",
	rarity: 5,
	category: "Active",
	element: "Non",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Haomeng",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Haomeng01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Haomeng02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Haomeng03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 30,
		params: [
			{ base: 2.7, incremental: 0.9, isPercentage: true },
			{ base: 10 },
		]
	},
	passiveSkill: {
		description: "passive",
		params: [
			{ base: 1.8, incremental: 0.6, isPercentage: true },
			{ base: 1.8, incremental: 0.6, isPercentage: true },
			{ base: 1.8, incremental: 0.6, isPercentage: true },
		]
	}
};

