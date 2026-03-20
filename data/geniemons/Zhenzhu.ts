import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const ZHENZHU_GENIEMON: ActiveGeniemon = {
	id: 408,
	name: "Zhenzhu",
	rarity: 5,
	category: "Active",
	element: "Non",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Zhenzhu",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Zhenzhu01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Zhenzhu02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Zhenzhu03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 25,
		params: [
			{ base: 45, incremental: 15, isPercentage: true },
			{ base: 0.9, incremental: 0.3 },
		]
	},
	passiveSkill: {
		description: "passive",
		params: [
			{ base: 7.5, incremental: 2.5, isPercentage: true },
			{ base: 7.5, incremental: 2.5, isPercentage: true },
			{ base: 5, incremental: 5, isPercentage: true },
		]
	}
};

