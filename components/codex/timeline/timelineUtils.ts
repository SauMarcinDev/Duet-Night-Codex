import { parseTimelineInput } from "@/data/timeline/utils";
import { TimelineCategory, TimelineEvent } from "@/types/timeline";

export type TimelineLaneEvent = TimelineEvent & {
  visibleStartDays: number;
  visibleEndDays: number;
  parsedStart: Date;
  parsedEnd: Date;
};

export const LANES: TimelineCategory[] = [
  "Patches",
  "Banners",
  "Events",
  "Progression",
  "Other",
];

export const DESKTOP_DAY_WIDTH = 64;
export const MOBILE_DAY_WIDTH = 48;
export const DESKTOP_LANE_LABEL_WIDTH = 200;
export const MOBILE_LANE_LABEL_WIDTH = 94;
export const TIMELINE_IMAGE_MAX_WIDTH = 300;
export const TIMELINE_IMAGE_FADE_WIDTH = 160;
export const TIMELINE_IMAGE_STICKY_FADE_WIDTH = 84;
export const TIMELINE_IMAGE_STICKY_THRESHOLD = 600;
export const TIMELINE_IMAGE_STICKY_VIEWPORT_GAP = 0;
export const TIMELINE_TEXT_STICKY_THRESHOLD = 560;
export const TIMELINE_TEXT_STICKY_VIEWPORT_GAP = 8;
export const TIMELINE_TEXT_MIN_WIDTH = 140;
export const TIMELINE_TEXT_STICKY_MAX_WIDTH = 360;
export const MOBILE_TEXT_IMAGE_RESERVE_REDUCTION = 180;
export const DAY_MS = 1000 * 60 * 60 * 24;
export const MOBILE_BREAKPOINT_QUERY = "(max-width: 767px)";

export const TIMELINE_CATEGORY_LABEL_KEYS: Record<TimelineCategory, string> = {
  Patches: "ui.timeline.categories.Patches",
  Banners: "ui.timeline.categories.Banners",
  Events: "ui.timeline.categories.Events",
  Progression: "ui.timeline.categories.Progression",
  Other: "ui.timeline.categories.Other",
};

export const TIMELINE_MOBILE_CATEGORY_LABEL_KEYS: Record<
  TimelineCategory,
  string
> = {
  Patches: "ui.timeline.categoriesCompact.Patches",
  Banners: "ui.timeline.categoriesCompact.Banners",
  Events: "ui.timeline.categoriesCompact.Events",
  Progression: "ui.timeline.categoriesCompact.Progression",
  Other: "ui.timeline.categoriesCompact.Other",
};

export function normalizeTimelineImagePath(path?: string): string | undefined {
  if (!path) return undefined;

  const withoutExtension = path.replace(/\.(png|webp|jpe?g|avif)$/i, "");
  if (withoutExtension.startsWith("/")) {
    return withoutExtension;
  }

  return `/timeline/${withoutExtension}`;
}

export function toSmartImageBases(path?: string): string[] {
  const normalized = normalizeTimelineImagePath(path);
  return normalized ? [normalized] : [];
}

export function getLaneBlockHeight(rowCount: number): number {
  const visibleRows = Math.max(rowCount, 1);
  return 24 + visibleRows * 40 + (visibleRows - 1) * 8;
}

export function buildTimelineLanes(
  events: TimelineEvent[],
  currentMonthStart: Date,
  daysToShow: number
): Record<TimelineCategory, { rows: TimelineLaneEvent[][] }> {
  const lanes: Record<TimelineCategory, { rows: TimelineLaneEvent[][] }> = {
    Patches: { rows: [] },
    Banners: { rows: [] },
    Events: { rows: [] },
    Progression: { rows: [] },
    Other: { rows: [] },
  };

  const sortedEvents = [...events].sort(
    (a, b) =>
      parseTimelineInput(a.startDate, "startOfDay").date.getTime() -
      parseTimelineInput(b.startDate, "startOfDay").date.getTime()
  );

  sortedEvents.forEach((event) => {
    const lane = lanes[event.category];
    const start = parseTimelineInput(event.startDate, "startOfDay").date;
    const end = parseTimelineInput(event.endDate, "endOfDay").date;

    const diffStart = (start.getTime() - currentMonthStart.getTime()) / DAY_MS;
    const diffEnd = (end.getTime() - currentMonthStart.getTime()) / DAY_MS;
    const visibleStartDays = Math.max(0, diffStart);
    const visibleEndDays = Math.min(daysToShow, diffEnd + 1 / DAY_MS);

    if (visibleEndDays <= 0 || visibleStartDays >= daysToShow) return;

    let placed = false;
    for (const row of lane.rows) {
      const lastEventInRow = row[row.length - 1];
      if (start.getTime() >= lastEventInRow.parsedEnd.getTime()) {
        row.push({
          ...event,
          visibleStartDays,
          visibleEndDays,
          parsedStart: start,
          parsedEnd: end,
        });
        placed = true;
        break;
      }
    }

    if (!placed) {
      lane.rows.push([
        {
          ...event,
          visibleStartDays,
          visibleEndDays,
          parsedStart: start,
          parsedEnd: end,
        },
      ]);
    }
  });

  return lanes;
}
