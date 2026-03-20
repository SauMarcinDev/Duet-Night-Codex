import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const YYHW_GENIEMON: ActiveGeniemon = {
	id: 413,
	name: "YYHW",
	rarity: 4,
	category: "Active",
	element: "Pyro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_YYHW",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_YYHW01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_YYHW02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_YYHW03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 30,
		params: [
			{ base: 15, incremental: 5, isPercentage: true },
			{ base: 15 },
		]
	},
	passiveSkill: {
		description: "passive",
		params: [
			{ base: 1.2, incremental: 0.4, isPercentage: true },
			{ base: 0.45, incremental: 0.15, isPercentage: true },
		]
	}
};
