import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const QIUQIU_GENIEMON: ActiveGeniemon = {
	id: 416,
	name: "Qiuqiu",
	rarity: 4,
	category: "Active",
	element: "Lumino",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Qiuqiu",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Qiuqiu01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Qiuqiu02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Qiuqiu03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 585, incremental: 195, isPercentage: true },
			{ base: 3.6, incremental: 1.2, isPercentage: true },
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
