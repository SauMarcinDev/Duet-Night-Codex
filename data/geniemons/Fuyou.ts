import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const FUYOU_GENIEMON: ActiveGeniemon = {
	id: 411,
	name: "Fuyou",
	rarity: 4,
	category: "Active",
	element: "Umbro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Fuyou",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Fuyou01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Fuyou02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Fuyou03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 585, incremental: 195, isPercentage: true },
			{ base: 3, incremental: 1, isPercentage: true },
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
