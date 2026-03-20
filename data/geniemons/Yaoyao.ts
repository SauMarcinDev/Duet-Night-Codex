import { INACTIVE_GENIEMON_TRAITS } from "@/data/geniemons/_traits";
import { InactiveGeniemon } from "@/types";

// NOTE: Raw data contains fixed-trait variants (4934, 4935, 4936, 4942, 4943). They are omitted here so every inactive geniemon exposes the full shared trait pool.
// TODO: verify in-game location

export const YAOYAO_GENIEMON: InactiveGeniemon = {
	id: 493,
	name: "Yaoyao",
	rarity: 2,
	category: "Inactive",
	element: "Non",
	location: "Everywhere",
	flavorText: "description",
	variants: [
		{
			id: "miraculous",
			localeId: 4931,
			label: "Miraculous",
			accentColor: "rgba(87, 193, 255, 0.72)",
			icon: "T_Head_Pet_YYD01",
		},
		{
			id: "ardent",
			localeId: 4932,
			label: "Ardent",
			accentColor: "rgba(255, 141, 94, 0.72)",
			icon: "T_Head_Pet_YYD02",
		},
		{
			id: "ethereal",
			localeId: 4933,
			label: "Ethereal",
			accentColor: "rgba(198, 210, 255, 0.72)",
			icon: "T_Head_Pet_YYD03",
		},
		{
			id: "luminous",
			localeId: 4941,
			label: "Luminous",
			accentColor: "rgba(255, 226, 132, 0.72)",
			icon: "T_Head_Pet_YYD04",
		},
	],
	traits: INACTIVE_GENIEMON_TRAITS,
};

