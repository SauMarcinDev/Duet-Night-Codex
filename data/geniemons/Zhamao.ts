import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const ZHAMAO_GENIEMON: ActiveGeniemon = {
	id: 404,
	name: "Zhamao",
	rarity: 3,
	category: "Active",
	element: "Electro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet04",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Zhamao01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Zhamao02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Zhamao03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 40,
		params: [
			{ base: 10 },
			{ base: 120, incremental: 40 },
			{ base: 10, incremental: 2, isPercentage: true },
			{ base: 10, incremental: 2, isPercentage: true },
			{ base: 7.5, incremental: 1.5, isPercentage: true },
			{ base: 10, incremental: 2, isPercentage: true },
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
