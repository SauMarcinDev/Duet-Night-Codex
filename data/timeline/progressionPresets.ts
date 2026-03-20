import { TimelineEvent } from "@/types/timeline";
import { SharedTimelineFields, createServerResetWindow, createWeeklyResetSeries, parseTimelineInput } from "./utils";

type ImmersiveTheatreSeasonConfig = {
	id: string;
	subtitle: string;
	startDate: string;
	nextResetDate: string;
	overrides?: Partial<SharedTimelineFields>;
};

type MysticMazeSeriesConfig = {
	startDate: string;
	untilDate: string;
	resetWeekday?: number;
	wedgeShopReset?: {
		anchorDate: string;
		everyResets: number;
		subtitleSuffix?: string;
		subtitleSuffixColor?: string;
		color?: string;
		overrides?: Partial<SharedTimelineFields>;
	};
	overrides?: Partial<SharedTimelineFields>;
};

const IMMERSIVE_THEATRE_DEFAULTS: SharedTimelineFields = {
	category: "Progression",
	title: "Immersive Theatre",
	color: "#5fa9ea",
	image: "T_Activity_Tab_Head_Abyss",
};

const MYSTIC_MAZE_DEFAULTS: SharedTimelineFields = {
	category: "Progression",
	title: "Mystic Maze",
	subtitle: "The Abyss of Wonderland: Volume I",
	color: "#8f9cff",
	image: "T_Activity_Tab_Head_RougeJump",
	imageDetail: "T_Activity_Tab_Sign_Rouge",
};

function createImmersiveTheatreSeason(config: ImmersiveTheatreSeasonConfig, seasonNumber: number): TimelineEvent {
	const { id, subtitle, startDate, nextResetDate, overrides } = config;

	return {
		id: `progression-immersive-theatre-${id}`,
		...IMMERSIVE_THEATRE_DEFAULTS,
		titleSuffix: ` [${seasonNumber}]`,
		subtitle,
		...overrides,
		...createServerResetWindow(startDate, nextResetDate),
	};
}

export function createImmersiveTheatreSeasons(configs: ImmersiveTheatreSeasonConfig[]): TimelineEvent[] {
	return configs.map((config, index) => createImmersiveTheatreSeason(config, index + 1));
}

export function createMysticMazeWeeklyResets(config: MysticMazeSeriesConfig): TimelineEvent[] {
	const { startDate, untilDate, resetWeekday = 1, wedgeShopReset, overrides } = config;

	const events = createWeeklyResetSeries({
		baseId: "progression-mystic-maze-reset",
		...MYSTIC_MAZE_DEFAULTS,
		...overrides,
		startDate,
		untilDate,
		resetWeekday,
	}).map((event, index) => ({
		...event,
		titleSuffix: ` [${index + 1}]`,
	}));

	if (!wedgeShopReset) {
		return events;
	}

	const anchorDate = parseTimelineInput(wedgeShopReset.anchorDate, "startOfDay").date;
	const cycleDays = wedgeShopReset.everyResets * 7;

	return events.map((event) => {
		const eventStart = parseTimelineInput(event.startDate, "startOfDay").date;
		const eventStartDay = Date.UTC(eventStart.getFullYear(), eventStart.getMonth(), eventStart.getDate());
		const anchorDay = Date.UTC(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate());
		const diffDays = Math.round((eventStartDay - anchorDay) / (1000 * 60 * 60 * 24));
		const isWedgeShopReset = diffDays % cycleDays === 0;

		if (!isWedgeShopReset) {
			return event;
		}

		return {
			...event,
			...(wedgeShopReset.overrides ?? {}),
			color: wedgeShopReset.color ?? event.color,
			subtitleSuffix: wedgeShopReset.subtitleSuffix ?? event.subtitleSuffix,
			subtitleSuffixColor: wedgeShopReset.subtitleSuffixColor ?? event.subtitleSuffixColor,
		};
	});
}
