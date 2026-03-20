import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const BIXI_GENIEMON: ActiveGeniemon = {
	id: 425,
	name: "Bixi",
	rarity: 5,
	category: "Active",
	element: "Anemo",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Bixi",
	variants: [
		{
			id: "default",
			icon: "T_Head_Pet_Bixi",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 30,
		params: [
			{ base: 6, incremental: 2, isPercentage: true },
			{ base: 12 },
			{ base: 10, isPercentage: true },
		]
	},
	passiveSkill: {
		description: "passive",
		params: [
			{ base: 2.4, incremental: 0.8, isPercentage: true },
			{ base: 0.9, incremental: 0.3, isPercentage: true },
		]
	}
};
