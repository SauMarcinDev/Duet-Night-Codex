import { TimelineEvent } from "@/types/timeline";

const SERVER_RESET_HOUR = 4;
const SERVER_RESET_MINUTE = 0;
const SERVER_RESET_SECOND = 0;
const DATE_ONLY_EU_PATTERN = /^(\d{2})-(\d{2})-(\d{4})$/;
const DATE_TIME_EU_PATTERN = /^(\d{2})-(\d{2})-(\d{4})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/;
const DATE_ONLY_ISO_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const DATE_TIME_ISO_PATTERN = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/;

type SharedTimelineFields = Omit<TimelineEvent, "id" | "startDate" | "endDate">;

type WeeklyResetSeriesConfig = SharedTimelineFields & {
	baseId: string;
	startDate: string;
	untilDate: string;
	resetWeekday?: number;
};

type DateOnlyMode = "startOfDay" | "endOfDay" | "serverReset";

type ParsedTimelineInput = {
	date: Date;
	hasExplicitTime: boolean;
};

function pad(value: number): string {
	return value.toString().padStart(2, "0");
}

function createDate(
	year: number,
	month: number,
	day: number,
	hours: number,
	minutes: number,
	seconds: number,
	milliseconds = 0,
): Date {
	return new Date(year, month - 1, day, hours, minutes, seconds, milliseconds);
}

function resolveDateOnlyTime(mode: DateOnlyMode): [number, number, number, number] {
	switch (mode) {
		case "endOfDay":
			return [23, 59, 59, 999];
		case "serverReset":
			return [SERVER_RESET_HOUR, SERVER_RESET_MINUTE, SERVER_RESET_SECOND, 0];
		case "startOfDay":
		default:
			return [0, 0, 0, 0];
	}
}

export function parseTimelineInput(value: string, dateOnlyMode: DateOnlyMode = "startOfDay"): ParsedTimelineInput {
	const trimmed = value.trim();

	let match = trimmed.match(DATE_TIME_EU_PATTERN);
	if (match) {
		const [, day, month, year, hours, minutes, seconds] = match;
		return {
			date: createDate(Number(year), Number(month), Number(day), Number(hours), Number(minutes), Number(seconds ?? "0")),
			hasExplicitTime: true,
		};
	}

	match = trimmed.match(DATE_ONLY_EU_PATTERN);
	if (match) {
		const [, day, month, year] = match;
		const [hours, minutes, seconds, milliseconds] = resolveDateOnlyTime(dateOnlyMode);
		return {
			date: createDate(Number(year), Number(month), Number(day), hours, minutes, seconds, milliseconds),
			hasExplicitTime: false,
		};
	}

	match = trimmed.match(DATE_TIME_ISO_PATTERN);
	if (match) {
		const [, year, month, day, hours, minutes, seconds] = match;
		return {
			date: createDate(Number(year), Number(month), Number(day), Number(hours), Number(minutes), Number(seconds ?? "0")),
			hasExplicitTime: true,
		};
	}

	match = trimmed.match(DATE_ONLY_ISO_PATTERN);
	if (match) {
		const [, year, month, day] = match;
		const [hours, minutes, seconds, milliseconds] = resolveDateOnlyTime(dateOnlyMode);
		return {
			date: createDate(Number(year), Number(month), Number(day), hours, minutes, seconds, milliseconds),
			hasExplicitTime: false,
		};
	}

	const fallback = new Date(trimmed);
	if (Number.isNaN(fallback.getTime())) {
		throw new Error(`Unsupported timeline date format: ${value}`);
	}

	return {
		date: fallback,
		hasExplicitTime: /[ T]\d{2}:\d{2}/.test(trimmed),
	};
}

export function formatTimelineStorageDate(date: Date, includeTime = false): string {
	const base = `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()}`;
	if (!includeTime) {
		return base;
	}

	return `${base} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function formatTimelineDisplayDate(value: string, dateOnlyMode: DateOnlyMode = "startOfDay"): string {
	const parsed = parseTimelineInput(value, dateOnlyMode);
	const base = `${pad(parsed.date.getDate())}-${pad(parsed.date.getMonth() + 1)}-${parsed.date.getFullYear()}`;
	if (!parsed.hasExplicitTime) {
		return base;
	}

	return `${base} ${pad(parsed.date.getHours())}:${pad(parsed.date.getMinutes())}`;
}

function justBefore(date: Date): Date {
	return new Date(date.getTime() - 1000);
}

function nextWeeklyResetAfter(current: Date, resetWeekday: number): Date {
	const next = new Date(current);
	next.setHours(SERVER_RESET_HOUR, SERVER_RESET_MINUTE, SERVER_RESET_SECOND, 0);

	const dayDelta = (resetWeekday - next.getDay() + 7) % 7;
	next.setDate(next.getDate() + dayDelta);

	if (next.getTime() <= current.getTime()) {
		next.setDate(next.getDate() + 7);
	}

	return next;
}

function formatDateKey(date: Date): string {
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function createServerResetWindow(startDate: string, nextResetDate: string): Pick<TimelineEvent, "startDate" | "endDate"> {
	const start = parseTimelineInput(startDate, "serverReset").date;
	const nextReset = parseTimelineInput(nextResetDate, "serverReset").date;

	return {
		startDate: formatTimelineStorageDate(start, true),
		endDate: formatTimelineStorageDate(justBefore(nextReset), true),
	};
}

export function createWeeklyResetSeries(config: WeeklyResetSeriesConfig): TimelineEvent[] {
	const {
		baseId,
		startDate,
		untilDate,
		resetWeekday = 1,
		...sharedFields
	} = config;
	const events: TimelineEvent[] = [];

	let currentStart = parseTimelineInput(startDate, "serverReset").date;
	const parsedUntil = parseTimelineInput(untilDate, "serverReset");
	const rangeEnd = parsedUntil.hasExplicitTime ? parsedUntil.date : justBefore(parsedUntil.date);

	while (currentStart.getTime() <= rangeEnd.getTime()) {
		const nextReset = nextWeeklyResetAfter(currentStart, resetWeekday);
		const currentEnd = new Date(Math.min(justBefore(nextReset).getTime(), rangeEnd.getTime()));

		events.push({
			...sharedFields,
			id: `${baseId}-${formatDateKey(currentStart)}`,
			startDate: formatTimelineStorageDate(currentStart, true),
			endDate: formatTimelineStorageDate(currentEnd, true),
		});

		currentStart = nextReset;
	}

	return events;
}

export type { DateOnlyMode, SharedTimelineFields };
