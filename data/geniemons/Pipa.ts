import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const PIPA_GENIEMON: ActiveGeniemon = {
	id: 414,
	name: "Pipa",
	rarity: 4,
	category: "Active",
	element: "Electro",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet_Pipa",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Pipa01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Pipa03",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Pipa02",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 40,
		params: [
			{ base: 225, incremental: 75 },
			{ base: 9, incremental: 3 },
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
