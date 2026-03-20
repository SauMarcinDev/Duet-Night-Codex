import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const DAHUO_GENIEMON: ActiveGeniemon = {
	id: 403,
	name: "Dahuo",
	rarity: 3,
	category: "Active",
	element: "Pyro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet03",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Dahuo01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Dahuo02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Dahuo03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 40,
		params: [
			{ base: 9, incremental: 3 },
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
