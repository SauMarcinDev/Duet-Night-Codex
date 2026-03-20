/// <reference lib="webworker" />

import { ArchiveKind, FilterGroup } from "@/lib/archive";
import { FilterState, SortDirection, SortKey } from "@/lib/codex-persistence";
import { WEDGE_TRACK_ORDER } from "@/types";
import {
  ArchiveGridWorkerMessage,
  ArchiveGridWorkerResult,
  ArchiveWorkerPreparedEntry,
} from "@/components/codex/archive/archiveGridWorkerShared";

type CompiledFilter = {
  key: string;
  includes: Set<string>;
  excludes: Set<string>;
};

let currentKind: ArchiveKind = "items";
let currentFilterGroups: FilterGroup[] = [];
let currentEntries: ArchiveWorkerPreparedEntry[] = [];

function compileFilter(key: string, state: Record<string, "neutral" | "include" | "exclude"> | undefined): CompiledFilter | null {
  if (!state) return null;

  const includes = new Set<string>();
  const excludes = new Set<string>();

  for (const [option, mode] of Object.entries(state)) {
    if (mode === "include") {
      includes.add(option);
    } else if (mode === "exclude") {
      excludes.add(option);
    }
  }

  if (includes.size === 0 && excludes.size === 0) return null;

  return {
    key,
    includes,
    excludes,
  };
}

function buildCompiledFilters(
  filterState: FilterState,
  filterGroups: FilterGroup[],
  kind: ArchiveKind
): CompiledFilter[] {
  const nextFilters: CompiledFilter[] = [];

  if (kind === "weapons") {
    const combinedWeaponTypeState = {
      ...(filterState.meleeType ?? {}),
      ...(filterState.rangedType ?? {}),
    };
    const compiledWeaponType = compileFilter("weaponType", combinedWeaponTypeState);
    if (compiledWeaponType) {
      nextFilters.push(compiledWeaponType);
    }
  }

  for (const group of filterGroups) {
    if (kind === "weapons" && (group.key === "meleeType" || group.key === "rangedType")) {
      continue;
    }

    const compiledFilter = compileFilter(group.key, filterState[group.key]);
    if (compiledFilter) {
      nextFilters.push(compiledFilter);
    }
  }

  return nextFilters;
}

function matchesCompiledFilter(entry: ArchiveWorkerPreparedEntry, filter: CompiledFilter): boolean {
  const values = entry.filterValues[filter.key] ?? [];
  if (filter.includes.size > 0 && !values.some((item) => filter.includes.has(item))) return false;
  if (filter.excludes.size > 0 && values.some((item) => filter.excludes.has(item))) return false;
  return true;
}

function compareArchiveIds(a: string, b: string): number {
  const aNumber = Number(a);
  const bNumber = Number(b);
  if (Number.isFinite(aNumber) && Number.isFinite(bNumber)) {
    return aNumber - bNumber;
  }
  return a.localeCompare(b);
}

function comparePreparedEntries(
  a: ArchiveWorkerPreparedEntry,
  b: ArchiveWorkerPreparedEntry,
  sortKey: SortKey,
  sortDirection: SortDirection
): number {
  let result = 0;
  const aId = a.dataId ?? a.id;
  const bId = b.dataId ?? b.id;

  if (sortKey === "id") {
    result = compareArchiveIds(aId, bId);
  } else if (sortKey === "internalName") {
    result = a.internalName.localeCompare(b.internalName);
  } else if (sortKey.startsWith("tag:")) {
    const tagKey = sortKey.slice(4);
    if (tagKey === "trackType") {
      const aTrackIndex = WEDGE_TRACK_ORDER.indexOf(a.sortTagValues[tagKey] as typeof WEDGE_TRACK_ORDER[number]);
      const bTrackIndex = WEDGE_TRACK_ORDER.indexOf(b.sortTagValues[tagKey] as typeof WEDGE_TRACK_ORDER[number]);

      if (aTrackIndex >= 0 && bTrackIndex >= 0) {
        result = aTrackIndex - bTrackIndex;
      } else if (aTrackIndex >= 0) {
        result = -1;
      } else if (bTrackIndex >= 0) {
        result = 1;
      } else {
        result = (a.sortTagValues[tagKey] ?? "").localeCompare(b.sortTagValues[tagKey] ?? "");
      }
    } else {
      result = (a.sortTagValues[tagKey] ?? "").localeCompare(b.sortTagValues[tagKey] ?? "");
    }
  } else {
    result = a.displayName.localeCompare(b.displayName);
  }

  if (result === 0) {
    result = compareArchiveIds(aId, bId);
  }

  if (result === 0) {
    result = a.displayName.localeCompare(b.displayName);
  }

  return sortDirection === "asc" ? result : -result;
}

function computeResult(
  requestId: number,
  datasetVersion: string,
  search: string,
  filterState: FilterState,
  showUnreleasedContent: boolean,
  sortKey: SortKey,
  sortDirection: SortDirection
): ArchiveGridWorkerResult {
  const query = search.trim().toLowerCase();
  const searchableEntries = currentEntries.filter((entry) => {
    if (!showUnreleasedContent && !entry.releaseIsReleased) return false;
    if (query && !entry.searchText.includes(query)) return false;
    return true;
  });

  const compiledFilters = buildCompiledFilters(filterState, currentFilterGroups, currentKind);
  const filteredEntries = searchableEntries.filter((entry) => {
    for (const filter of compiledFilters) {
      if (!matchesCompiledFilter(entry, filter)) {
        return false;
      }
    }
    return true;
  });

  const filterAvailability: Record<string, Record<string, boolean>> = {};
  for (const group of currentFilterGroups) {
    const groupAvailability: Record<string, boolean> = {};
    const filterStateWithoutGroup: FilterState = { ...filterState };
    delete filterStateWithoutGroup[group.key];
    const compiledFiltersWithoutGroup = buildCompiledFilters(filterStateWithoutGroup, currentFilterGroups, currentKind);
    const availableOptions = new Set<string>();

    for (const entry of searchableEntries) {
      const matchesBaseFilters = compiledFiltersWithoutGroup.every((filter) => matchesCompiledFilter(entry, filter));
      if (!matchesBaseFilters) continue;

      for (const value of entry.filterValues[group.key] ?? []) {
        availableOptions.add(value);
      }
    }

    for (const option of group.options) {
      const mode = filterState[group.key]?.[option] ?? "neutral";
      groupAvailability[option] = mode !== "neutral" || availableOptions.has(option);
    }

    filterAvailability[group.key] = groupAvailability;
  }

  const sortedIndexes = filteredEntries
    .slice()
    .sort((a, b) => comparePreparedEntries(a, b, sortKey, sortDirection))
    .map((entry) => entry.index);

  return {
    requestId,
    datasetVersion,
    sortedIndexes,
    filterAvailability,
  };
}

self.onmessage = (event: MessageEvent<ArchiveGridWorkerMessage>) => {
  const message = event.data;

  if (message.type === "init") {
    currentKind = message.kind;
    currentFilterGroups = message.filterGroups;
    currentEntries = message.entries;
    return;
  }

  const result = computeResult(
    message.requestId,
    message.datasetVersion,
    message.search,
    message.filterState,
    message.showUnreleasedContent,
    message.sortKey,
    message.sortDirection
  );

  self.postMessage(result);
};

export {};
