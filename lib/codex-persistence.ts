import { ArchiveKind } from "@/lib/archive";

export type TriState = "neutral" | "include" | "exclude";
export type GroupState = Record<string, TriState>;
export type FilterState = Record<string, GroupState>;
export type SortKey = string;
export type SortDirection = "asc" | "desc";

export type PersistedArchiveState = {
  search: string;
  filterState: FilterState;
  isFilterOpen: boolean;
  sortKey: SortKey;
  sortDirection: SortDirection;
};

export type PersistedCodexSettings = {
  skillAttributeDecimals: number;
  applyWeaponSkillEffectsByDefault: boolean;
  showUnreleasedContent: boolean;
  showInternalIds: boolean;
  showInternalNames: boolean;
  showWedgesSimpleName: boolean;
  useTrackShapeAsName: boolean;
  useVividRarityTheme: boolean;
  highContrast: boolean;
  compactCards: boolean;
};

export const SETTINGS_STORAGE_KEY = "dnacodex.settings.v1";
export const SETTINGS_COOKIE_KEY = "dnacodex-settings";
export const ARCHIVE_STATE_STORAGE_PREFIX = "archive-grid-state:v1";
export const ARCHIVE_STATE_COOKIE_PREFIX = "dnacodex-archive";
export const CLIENT_PERSIST_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const DEFAULT_CODEX_SETTINGS: PersistedCodexSettings = {
  skillAttributeDecimals: 2,
  applyWeaponSkillEffectsByDefault: true,
  showUnreleasedContent: false,
  showInternalIds: false,
  showInternalNames: false,
  showWedgesSimpleName: false,
  useTrackShapeAsName: false,
  useVividRarityTheme: false,
  highContrast: false,
  compactCards: false,
};

export const DEFAULT_ARCHIVE_STATE: PersistedArchiveState = {
  search: "",
  filterState: {},
  isFilterOpen: true,
  sortKey: "name",
  sortDirection: "asc",
};

function isTriState(value: unknown): value is TriState {
  return value === "neutral" || value === "include" || value === "exclude";
}

export function isSortDirection(value: unknown): value is SortDirection {
  return value === "asc" || value === "desc";
}

export function sanitizeFilterState(value: unknown): FilterState {
  if (!value || typeof value !== "object") return {};

  const nextState: FilterState = {};
  for (const [groupKey, groupValue] of Object.entries(value as Record<string, unknown>)) {
    if (!groupValue || typeof groupValue !== "object") continue;

    const nextGroup: GroupState = {};
    for (const [option, mode] of Object.entries(groupValue as Record<string, unknown>)) {
      if (isTriState(mode)) {
        nextGroup[option] = mode;
      }
    }

    if (Object.keys(nextGroup).length > 0) {
      nextState[groupKey] = nextGroup;
    }
  }

  return nextState;
}

export function getArchiveStateStorageKey(kind: ArchiveKind): string {
  return `${ARCHIVE_STATE_STORAGE_PREFIX}:${kind}`;
}

export function getArchiveStateCookieKey(kind: ArchiveKind): string {
  return `${ARCHIVE_STATE_COOKIE_PREFIX}-${kind}`;
}

export function parsePersistedArchiveState(value: unknown): PersistedArchiveState {
  if (!value || typeof value !== "object") {
    return DEFAULT_ARCHIVE_STATE;
  }

  const parsed = value as Partial<PersistedArchiveState>;
  return {
    search: typeof parsed.search === "string" ? parsed.search : DEFAULT_ARCHIVE_STATE.search,
    filterState: sanitizeFilterState(parsed.filterState),
    isFilterOpen: typeof parsed.isFilterOpen === "boolean" ? parsed.isFilterOpen : DEFAULT_ARCHIVE_STATE.isFilterOpen,
    sortKey: typeof parsed.sortKey === "string" ? parsed.sortKey : DEFAULT_ARCHIVE_STATE.sortKey,
    sortDirection: isSortDirection(parsed.sortDirection) ? parsed.sortDirection : DEFAULT_ARCHIVE_STATE.sortDirection,
  };
}

function sanitizeBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function sanitizeNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function parsePersistedCodexSettings(value: unknown): PersistedCodexSettings {
  if (!value || typeof value !== "object") {
    return DEFAULT_CODEX_SETTINGS;
  }

  const parsed = value as Partial<PersistedCodexSettings>;
  return {
    skillAttributeDecimals: sanitizeNumber(parsed.skillAttributeDecimals, DEFAULT_CODEX_SETTINGS.skillAttributeDecimals),
    applyWeaponSkillEffectsByDefault: sanitizeBoolean(
      parsed.applyWeaponSkillEffectsByDefault,
      DEFAULT_CODEX_SETTINGS.applyWeaponSkillEffectsByDefault
    ),
    showUnreleasedContent: sanitizeBoolean(parsed.showUnreleasedContent, DEFAULT_CODEX_SETTINGS.showUnreleasedContent),
    showInternalIds: sanitizeBoolean(parsed.showInternalIds, DEFAULT_CODEX_SETTINGS.showInternalIds),
    showInternalNames: sanitizeBoolean(parsed.showInternalNames, DEFAULT_CODEX_SETTINGS.showInternalNames),
    showWedgesSimpleName: sanitizeBoolean(parsed.showWedgesSimpleName, DEFAULT_CODEX_SETTINGS.showWedgesSimpleName),
    useTrackShapeAsName: sanitizeBoolean(parsed.useTrackShapeAsName, DEFAULT_CODEX_SETTINGS.useTrackShapeAsName),
    useVividRarityTheme: sanitizeBoolean(parsed.useVividRarityTheme, DEFAULT_CODEX_SETTINGS.useVividRarityTheme),
    highContrast: sanitizeBoolean(parsed.highContrast, DEFAULT_CODEX_SETTINGS.highContrast),
    compactCards: sanitizeBoolean(parsed.compactCards, DEFAULT_CODEX_SETTINGS.compactCards),
  };
}

export function parsePersistedJsonCookie<T>(rawCookieValue: string | undefined, parser: (value: unknown) => T): T | null {
  if (!rawCookieValue) return null;

  try {
    const decoded = decodeURIComponent(rawCookieValue);
    return parser(JSON.parse(decoded));
  } catch {
    return null;
  }
}

export function writeClientCookie(name: string, value: unknown): void {
  if (typeof document === "undefined") return;

  document.cookie = [
    `${name}=${encodeURIComponent(JSON.stringify(value))}`,
    `Max-Age=${CLIENT_PERSIST_COOKIE_MAX_AGE}`,
    "Path=/",
    "SameSite=Lax",
  ].join("; ");
}
