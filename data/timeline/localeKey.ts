import { TimelineCategory, TimelineEvent } from "@/types/timeline";

const TIMELINE_CATEGORY_PREFIX: Record<TimelineCategory, string> = {
  Events: "event",
  Banners: "banner",
  Progression: "progression",
  Patches: "patch",
  Other: "other",
};

function slugifyTimelineLocaleText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`´]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildTimelineLocaleKey(category: TimelineCategory, title: string): string {
  return `${TIMELINE_CATEGORY_PREFIX[category]}-${slugifyTimelineLocaleText(title)}`;
}

export function getTimelineLocaleKey(event: Pick<TimelineEvent, "category" | "title" | "localeKey">): string {
  return event.localeKey ?? buildTimelineLocaleKey(event.category, event.title);
}
