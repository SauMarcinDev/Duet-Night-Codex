import { TimelineEvent } from "@/types/timeline";
import { createImmersiveTheatreSeasons, createMysticMazeWeeklyResets } from "./progressionPresets";

const IMMERSIVE_THEATRE_SEASONS: TimelineEvent[] = createImmersiveTheatreSeasons([
	{
		id: "psyche",
		subtitle: "Featured: Psyche / Elpides Abound",
		startDate: "20-10-2025 16:00",
		nextResetDate: "17-11-2025 16:00",
	},
	{
		id: "fina",
		subtitle: "Featured: Fina / Dreamweaver",
		startDate: "17-11-2025 16:00",
		nextResetDate: "15-12-2025 16:00",
	},
	{
		id: "fushu",
		subtitle: "Featured: Fushu / Halcyon Gracefall",
		startDate: "15-12-2025 16:00",
		nextResetDate: "12-01-2026 16:00",
	},
	{
		id: "kezhou",
		subtitle: "Featured: Kezhou / Ephemeral Lumina",
		startDate: "12-01-2026 16:00",
		nextResetDate: "09-02-2026 16:00",
	},
	{
		id: "zhiliu",
		subtitle: "Featured: Zhiliu / Eternal Farewell",
		startDate: "09-02-2026 16:00",
		nextResetDate: "09-03-2026 16:00",
	},
	{
		id: "yuming",
		subtitle: "Featured: Yuming / Venial Sinscales",
		startDate: "09-03-2026 16:00",
		nextResetDate: "06-04-2026 16:00",
	},
	{
		id: "hilda",
		subtitle: "Featured: Hilda / Firearm Feast",
		startDate: "06-04-2026 16:00",
		nextResetDate: "04-05-2026 16:00",
	},
	{
		id: "camila",
		subtitle: "Featured: Camila / UnknownWeapon",
		startDate: "04-05-2026 16:00",
		nextResetDate: "01-06-2026 16:00",
	},
]);

const MYSTIC_MAZE_RESETS = createMysticMazeWeeklyResets({
	startDate: "28-10-2025 04:00",
	untilDate: "31-12-2099",
	wedgeShopReset: {
		// 20-03-2026 12:00 -> next wedge reset in 23d 16h, so anchor this cycle at 13-04-2026 04:00.
		anchorDate: "13-04-2026 04:00",
		everyResets: 4,
		color: "#f0c96d",
		subtitleSuffix: " [WEDGE SHOP RESET]",
		subtitleSuffixColor: "#ff6b6b",
	},
});

export const TIMELINE_PROGRESSION: TimelineEvent[] = [
	...IMMERSIVE_THEATRE_SEASONS,
	...MYSTIC_MAZE_RESETS,
];
