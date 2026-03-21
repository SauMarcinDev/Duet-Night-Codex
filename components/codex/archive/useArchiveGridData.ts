"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ArchiveKind, ArchiveListEntry, FilterGroup } from "@/lib/archive";
import { FilterState, SortDirection, SortKey } from "@/lib/codex-persistence";
import {
  ArchiveGridWorkerResult,
  ArchiveWorkerPreparedEntry,
} from "@/components/codex/archive/archiveGridWorkerShared";
import {
  buildCompiledFilters,
  comparePreparedArchiveEntries,
  Dictionary,
  FilterAvailabilityMap,
  getAvailableSortOptions,
  getEntryFilterValue,
  getWorkerFilterValues,
  matchesCompiledFilter,
  prepareArchiveEntry,
  PreparedArchiveEntry,
  SortOption,
  toArray,
} from "@/components/codex/archive/archiveGridUtils";

type UseArchiveGridDataArgs = {
  dictionary?: Dictionary;
  entries: ArchiveListEntry[];
  filterGroups: FilterGroup[];
  filterState: FilterState;
  hasHydrated: boolean;
  hasLoadedSettings: boolean;
  kind: ArchiveKind;
  search: string;
  showInternalIds: boolean;
  showInternalNames: boolean;
  showUnreleasedContent: boolean;
  sortDirection: SortDirection;
  sortKey: SortKey;
};

type UseArchiveGridDataResult = {
  activeSortKey: SortKey;
  filterAvailability: FilterAvailabilityMap;
  sortedPreparedEntries: PreparedArchiveEntry[];
  sortOptions: SortOption[];
};

export function useArchiveGridData({
  dictionary,
  entries,
  filterGroups,
  filterState,
  hasHydrated,
  hasLoadedSettings,
  kind,
  search,
  showInternalIds,
  showInternalNames,
  showUnreleasedContent,
  sortDirection,
  sortKey,
}: UseArchiveGridDataArgs): UseArchiveGridDataResult {
  const [now] = useState<Date | null>(() => new Date());
  const shouldUseArchiveWorker = kind === "wedges" || kind === "items";
  const workerRef = useRef<Worker | null>(null);
  const workerRequestIdRef = useRef(0);
  const workerDatasetKeyRef = useRef("");
  const [workerResult, setWorkerResult] = useState<ArchiveGridWorkerResult | null>(null);
  const deferredSearch = useDeferredValue(search);
  const deferredFilterState = useDeferredValue(filterState);

  const sortOptions = useMemo(
    () => getAvailableSortOptions(entries, filterGroups, dictionary, showInternalIds, showInternalNames),
    [dictionary, entries, filterGroups, showInternalIds, showInternalNames]
  );
  const activeSortKey = sortOptions.some((option) => option.value === sortKey) ? sortKey : sortOptions[0]?.value ?? "name";

  const preparedEntries = useMemo(
    () => entries.map((entry) => prepareArchiveEntry(entry, kind, dictionary, now)),
    [dictionary, entries, kind, now]
  );

  const workerPreparedEntries = useMemo<ArchiveWorkerPreparedEntry[]>(
    () => preparedEntries.map((preparedEntry, index) => ({
      index,
      id: preparedEntry.entry.id,
      dataId: preparedEntry.entry.dataId,
      displayName: preparedEntry.displayName,
      internalName: preparedEntry.internalName,
      searchText: preparedEntry.searchText,
      sortTagValues: preparedEntry.sortTagValues,
      releaseIsReleased: preparedEntry.releaseStatus.isReleased,
      filterValues: getWorkerFilterValues(preparedEntry.entry),
    })),
    [preparedEntries]
  );

  const workerDatasetKey = useMemo(
    () => `${kind}::${filterGroups.map((group) => `${group.key}:${group.options.join(",")}`).join("|")}::${workerPreparedEntries
      .map((entry) => `${entry.id}:${entry.displayName}:${entry.internalName}:${entry.releaseIsReleased ? 1 : 0}`)
      .join("|")}`,
    [filterGroups, kind, workerPreparedEntries]
  );

  useEffect(() => {
    workerDatasetKeyRef.current = workerDatasetKey;
  }, [workerDatasetKey]);

  useEffect(() => {
    if (!shouldUseArchiveWorker || typeof Worker === "undefined") return;

    const worker = new Worker(new URL("./archiveGrid.worker.ts", import.meta.url), { type: "module" });
    workerRef.current = worker;
    worker.onmessage = (event: MessageEvent<ArchiveGridWorkerResult>) => {
      if (event.data.requestId !== workerRequestIdRef.current) return;
      if (event.data.datasetVersion !== workerDatasetKeyRef.current) return;
      setWorkerResult(event.data);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, [shouldUseArchiveWorker]);

  useEffect(() => {
    if (!shouldUseArchiveWorker || !workerRef.current) return;

    workerRef.current.postMessage({
      type: "init",
      kind,
      filterGroups,
      entries: workerPreparedEntries,
    });
  }, [filterGroups, kind, shouldUseArchiveWorker, workerPreparedEntries]);

  useEffect(() => {
    if (!shouldUseArchiveWorker || !workerRef.current || !hasHydrated || !hasLoadedSettings) return;

    const requestId = workerRequestIdRef.current + 1;
    workerRequestIdRef.current = requestId;
    workerRef.current.postMessage({
      type: "compute",
      requestId,
      datasetVersion: workerDatasetKey,
      search: deferredSearch,
      filterState: deferredFilterState,
      showUnreleasedContent,
      sortKey: activeSortKey,
      sortDirection,
    });
  }, [
    activeSortKey,
    deferredFilterState,
    deferredSearch,
    hasHydrated,
    hasLoadedSettings,
    shouldUseArchiveWorker,
    showUnreleasedContent,
    sortDirection,
    workerDatasetKey,
  ]);

  const shouldUseLocalProcessing = !shouldUseArchiveWorker
    || workerResult === null
    || workerResult.datasetVersion !== workerDatasetKey;

  const compiledFilters = useMemo(
    () => shouldUseLocalProcessing ? buildCompiledFilters(deferredFilterState, filterGroups, kind) : [],
    [deferredFilterState, filterGroups, kind, shouldUseLocalProcessing]
  );

  const searchablePreparedEntries = useMemo(() => {
    if (!shouldUseLocalProcessing) return [];
    const query = deferredSearch.trim().toLowerCase();

    return preparedEntries.filter((preparedEntry) => {
      if (!showUnreleasedContent && !preparedEntry.releaseStatus.isReleased) return false;
      if (query && !preparedEntry.searchText.includes(query)) return false;
      return true;
    });
  }, [deferredSearch, preparedEntries, shouldUseLocalProcessing, showUnreleasedContent]);

  const filteredPreparedEntries = useMemo(() => {
    if (!shouldUseLocalProcessing) return [];

    return searchablePreparedEntries.filter((preparedEntry) => {
      for (const filter of compiledFilters) {
        if (!matchesCompiledFilter(getEntryFilterValue(preparedEntry.entry, filter.key), filter)) {
          return false;
        }
      }

      return true;
    });
  }, [compiledFilters, searchablePreparedEntries, shouldUseLocalProcessing]);

  const filterAvailability = useMemo<FilterAvailabilityMap>(() => {
    if (shouldUseArchiveWorker && workerResult) {
      return workerResult.filterAvailability;
    }
    if (!hasHydrated || !hasLoadedSettings) return {};

    const availability: FilterAvailabilityMap = {};

    for (const group of filterGroups) {
      const groupAvailability: Record<string, boolean> = {};
      const filterStateWithoutGroup: FilterState = { ...deferredFilterState };
      delete filterStateWithoutGroup[group.key];
      const compiledFiltersWithoutGroup = buildCompiledFilters(filterStateWithoutGroup, filterGroups, kind);
      const availableOptions = new Set<string>();

      for (const preparedEntry of searchablePreparedEntries) {
        const matchesBaseFilters = compiledFiltersWithoutGroup.every((filter) =>
          matchesCompiledFilter(getEntryFilterValue(preparedEntry.entry, filter.key), filter)
        );

        if (!matchesBaseFilters) continue;

        for (const value of toArray(getEntryFilterValue(preparedEntry.entry, group.key))) {
          availableOptions.add(value);
        }
      }

      for (const option of group.options) {
        const mode = deferredFilterState[group.key]?.[option] ?? "neutral";
        groupAvailability[option] = mode !== "neutral" || availableOptions.has(option);
      }

      availability[group.key] = groupAvailability;
    }

    return availability;
  }, [deferredFilterState, filterGroups, hasHydrated, hasLoadedSettings, kind, searchablePreparedEntries, shouldUseArchiveWorker, workerResult]);

  const sortedPreparedEntries = useMemo(() => {
    if (shouldUseArchiveWorker && workerResult) {
      return workerResult.sortedIndexes.map((index) => preparedEntries[index]).filter(Boolean);
    }

    const nextEntries = [...filteredPreparedEntries];
    nextEntries.sort((a, b) => comparePreparedArchiveEntries(a, b, activeSortKey, sortDirection));
    return nextEntries;
  }, [activeSortKey, filteredPreparedEntries, preparedEntries, shouldUseArchiveWorker, sortDirection, workerResult]);

  return {
    activeSortKey,
    filterAvailability,
    sortedPreparedEntries,
    sortOptions,
  };
}
