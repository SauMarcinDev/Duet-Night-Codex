export type TimelineCategory = "Events" | "Banners" | "Progression" | "Patches" | "Other";

export interface TimelineEvent {
	id: string;
	/** Shared localization key for recurring or generated entries. */
	localeKey?: string;
	category: TimelineCategory;
	title: string;
	titleSuffix?: string;
	subtitle?: string;
	subtitleSuffix?: string;
	subtitleSuffixColor?: string;
	description?: string;
	/** Preferred format: `DD-MM-YYYY` or `DD-MM-YYYY HH:mm`. */
	startDate: string;
	/** Preferred format: `DD-MM-YYYY` or `DD-MM-YYYY HH:mm`. */
	endDate: string;
	/** Base color used for the event bar. */
	color?: string;
	/** Background image base name or URL/path. */
	image?: string;
	/** Optional detail image base name or URL/path. */
	imageDetail?: string;
	link?: string;
}

export interface TimelineData {
	events: TimelineEvent[];
}
