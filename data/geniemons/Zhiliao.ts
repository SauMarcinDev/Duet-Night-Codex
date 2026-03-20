import { INACTIVE_GENIEMON_TRAITS } from "@/data/geniemons/_traits";
import { InactiveGeniemon } from "@/types";

// TODO: verify in-game location

export const ZHILIAO_GENIEMON: InactiveGeniemon = {
	id: 491,
	name: "Zhiliao",
	rarity: 2,
	category: "Inactive",
	element: "Non",
	location: "Everywhere",
	flavorText: "description",
	variants: [
		{
			id: "miraculous",
			localeId: 4911,
			label: "Miraculous",
			accentColor: "rgba(87, 193, 255, 0.72)",
			icon: "T_Head_Pet_HealRobot01",
		},
		{
			id: "ardent",
			localeId: 4912,
			label: "Ardent",
			accentColor: "rgba(255, 141, 94, 0.72)",
			icon: "T_Head_Pet_HealRobot02",
		},
		{
			id: "ethereal",
			localeId: 4913,
			label: "Ethereal",
			accentColor: "rgba(198, 210, 255, 0.72)",
			icon: "T_Head_Pet_HealRobot03",
		},
	],
	traits: INACTIVE_GENIEMON_TRAITS,
};

