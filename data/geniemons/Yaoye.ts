import { ActiveGeniemon } from "@/types";

// TODO: verify in-game location

export const YAOYE_GENIEMON: ActiveGeniemon = {
	id: 405,
	name: "Yaoye",
	rarity: 3,
	category: "Active",
	element: "Anemo",
	location: "Everywhere",
	flavorText: "description",
	activeSkillIcon: "T_Skill_Pet05",
	variants: [
		{
			id: "miraculous",
			icon: "T_Head_Pet_Yaoye01",
		},
		{
			id: "ardent",
			icon: "T_Head_Pet_Yaoye02",
		},
		{
			id: "shiny",
			icon: "T_Head_Pet_Yaoye03",
		},
	],
	activeSkill: {
		description: "skill",
		cooldown: 30,
		params: [
			{ base: 15, incremental: 5, isPercentage: true },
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
