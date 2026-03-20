import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const TANGSHUANG_GENIEMON: ActiveGeniemon = {
	id: 412,
	name: "Tangshuang",
	rarity: 4,
	category: "Active",
	element: "Hydro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Tangshuang",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Tangshuang01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Tangshuang02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Tangshuang03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 9, incremental: 3, isPercentage: true },
			{ base: 10 },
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
