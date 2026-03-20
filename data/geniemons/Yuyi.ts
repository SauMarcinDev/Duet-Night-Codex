import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const YUYI_GENIEMON: ActiveGeniemon = {
	id: 402,
	name: "Yuyi",
	rarity: 3,
	category: "Active",
	element: "Hydro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet02",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Yuyi01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Yuyi02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Yuyi03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 7.5, incremental: 2.5, isPercentage: true },
			{ base: 12 },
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
