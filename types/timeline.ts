export type TimelineCategory = "Events" | "Banners" | "Progression" | "Patches" | "Other";

export interface TimelineEvent {
	id: string;
	localeKey?: string; // Optional shared localization key for generated/recurring events
	category: TimelineCategory;
	title: string;
	titleSuffix?: string;
	subtitle?: string;
	subtitleSuffix?: string;
	subtitleSuffixColor?: string;
	description?: string;
	startDate: string; // Prefer DD-MM-YYYY or DD-MM-YYYY HH:mm
	endDate: string;   // Prefer DD-MM-YYYY or DD-MM-YYYY HH:mm
	color?: string;    // Base color for the bar (e.g., "#e3d17d")
	image?: string;    // Background image base name or URL/path
	imageDetail?: string; // Optional detail image base name or URL/path
	link?: string;     // Optional redirect link
}

export interface TimelineData {
	events: TimelineEvent[];
}
