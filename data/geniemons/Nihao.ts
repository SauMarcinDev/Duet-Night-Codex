import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const NIHAO_GENIEMON: ActiveGeniemon = {
	id: 407,
	name: "Nihao",
	rarity: 5,
	category: "Active",
	element: "Non",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Nihao",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Nihao01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Nihao02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Nihao03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 30,
		params: [
			{ base: 1170, incremental: 390, isPercentage: true },
		]
	},
	passiveSkill: {
		description: "passive",
		params: [
			{ base: 20 },
			{ base: 7.5, incremental: 2.5, isPercentage: true },
			{ base: 7.5, incremental: 2.5, isPercentage: true },
		]
	}
};

