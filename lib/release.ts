import { ReleaseMetadata } from "@/types";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const DEFAULT_RELEASE_DATE = "28/10/2025";
export const RECENT_RELEASE_WINDOW_DAYS = 40;
export const UPCOMING_RELEASE_WINDOW_DAYS = 20;

export type ReleaseBadgeKind = "unreleased" | "soon" | "new" | null;

export type NormalizedReleaseStatus = {
  isReleased: boolean;
  releaseDate: string;
  releaseDateValue: Date | null;
  isReleasingSoon: boolean;
  isRecentlyReleased: boolean;
  badgeKind: ReleaseBadgeKind;
};

function parseReleaseDate(value: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;

  const [, day, month, year] = match;
  const parsedDate = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));

  if (
    parsedDate.getUTCFullYear() !== Number(year) ||
    parsedDate.getUTCMonth() !== Number(month) - 1 ||
    parsedDate.getUTCDate() !== Number(day)
  ) {
    return null;
  }

  return parsedDate;
}

function toUtcDay(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

export function getNormalizedReleaseStatus(
  metadata?: ReleaseMetadata,
  now: Date | null = null
): NormalizedReleaseStatus {
  const isReleased = metadata?.released ?? true;
  const releaseDate = metadata?.releaseDate ?? DEFAULT_RELEASE_DATE;
  const parsedReleaseDate = parseReleaseDate(releaseDate) ?? parseReleaseDate(DEFAULT_RELEASE_DATE);

  let isReleasingSoon = false;
  let isRecentlyReleased = false;
  if (parsedReleaseDate && now) {
    const diffInDays = Math.floor((toUtcDay(now) - toUtcDay(parsedReleaseDate)) / MS_PER_DAY);
    const daysUntilRelease = -diffInDays;

    if (!isReleased) {
      isReleasingSoon = daysUntilRelease >= 0 && daysUntilRelease <= UPCOMING_RELEASE_WINDOW_DAYS;
    }

    if (isReleased) {
      isRecentlyReleased = diffInDays >= 0 && diffInDays <= RECENT_RELEASE_WINDOW_DAYS;
    }
  }

  return {
    isReleased,
    releaseDate,
    releaseDateValue: parsedReleaseDate,
    isReleasingSoon,
    isRecentlyReleased,
    badgeKind: !isReleased ? (isReleasingSoon ? "soon" : "unreleased") : isRecentlyReleased ? "new" : null,
  };
}
