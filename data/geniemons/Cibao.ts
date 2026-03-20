import { INACTIVE_GENIEMON_TRAITS } from "@/data/geniemons/_traits";
import { InactiveGeniemon } from "@/types";

// TODO: verify in-game location

export const CIBAO_GENIEMON: InactiveGeniemon = {
	id: 492,
	name: "Cibao",
	rarity: 2,
	category: "Inactive",
	element: "Non",
	location: "Everywhere",
	flavorText: "description",
	variants: [
		{
			id: "miraculous",
			localeId: 4921,
			label: "Miraculous",
			accentColor: "rgba(87, 193, 255, 0.72)",
			icon: "T_Head_Pet_BlastRobot01",
		},
		{
			id: "ardent",
			localeId: 4922,
			label: "Ardent",
			accentColor: "rgba(255, 141, 94, 0.72)",
			icon: "T_Head_Pet_BlastRobot02",
		},
		{
			id: "ethereal",
			localeId: 4923,
			label: "Ethereal",
			accentColor: "rgba(198, 210, 255, 0.72)",
			icon: "T_Head_Pet_BlastRobot03",
		},
	],
	traits: INACTIVE_GENIEMON_TRAITS,
};

