import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const OUBO_GENIEMON: ActiveGeniemon = {
	id: 426,
	name: "Oubo",
	rarity: 5,
	category: "Active",
	element: "Lumino",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Oubo",
	variants: [
		{
			id: "default",
			icon: "T_Head_Pet_Oubo",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 1170, incremental: 390, isPercentage: true },
			{ base: 3.15, incremental: 1.05, isPercentage: true },
			{ base: 12 },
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
