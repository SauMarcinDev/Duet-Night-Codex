import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const MIANMIAN_GENIEMON: ActiveGeniemon = {
	id: 415,
	name: "Mianmian",
	rarity: 4,
	category: "Active",
	element: "Anemo",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Mianmian",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Mianmian01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Mianmian02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Mianmian03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 30,
		params: [
			{ base: 18, incremental: 6, isPercentage: true },
			{ base: 6, incremental: 2, isPercentage: true },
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
