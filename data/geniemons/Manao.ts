import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const MANAO_GENIEMON: ActiveGeniemon = {
	id: 423,
	name: "Manao",
	rarity: 5,
	category: "Active",
	element: "Pyro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Manao",
	variants: [
		{
			id: "default",
			icon: "T_Head_Pet_Manao",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 20,
		params: [
			{ base: 1170, incremental: 390, isPercentage: true },
			{ base: 10.5, incremental: 3.5, isPercentage: true },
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
