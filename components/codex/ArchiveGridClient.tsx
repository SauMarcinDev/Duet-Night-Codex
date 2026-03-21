"use client";

import { startTransition, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArchiveKind, ArchiveListEntry, FilterGroup } from "@/lib/archive";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import {
  Dictionary,
  getInitialArchiveState,
  nextTriState,
} from "@/components/codex/archive/archiveGridUtils";
import {
  MemoArchivePreparedGrid,
  MemoWeaponArchiveSections,
} from "@/components/codex/archive/ArchiveGridCards";
import { ArchiveGridControls } from "@/components/codex/archive/ArchiveGridControls";
import { useArchiveGridData } from "@/components/codex/archive/useArchiveGridData";
import {
  getArchiveStateStorageKey,
  SortDirection,
  SortKey,
  FilterState,
} from "@/lib/codex-persistence";
import { getNestedTranslation } from "@/lib/i18n";

const useHydratingLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;


export function ArchiveGridClient({
  kind,
  entries,
  filterGroups,
  dictionary,
}: {
  kind: ArchiveKind;
  entries: ArchiveListEntry[];
  filterGroups: FilterGroup[];
  dictionary?: Dictionary;
}) {
  const {
    showUnreleasedContent,
    showInternalIds,
    showInternalNames,
    useTrackShapeAsName,
    hasLoadedSettings,
  } = useCodexSettings();
  const [search, setSearch] = useState(() => getInitialArchiveState(kind).search);
  const [filterState, setFilterState] = useState<FilterState>(() => getInitialArchiveState(kind).filterState);
  const [isFilterOpen, setIsFilterOpen] = useState(() => getInitialArchiveState(kind).isFilterOpen);
  const [sortKey, setSortKey] = useState<SortKey>(() => getInitialArchiveState(kind).sortKey);
  const [sortDirection, setSortDirection] = useState<SortDirection>(() => getInitialArchiveState(kind).sortDirection);
  const [hasHydrated, setHasHydrated] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useHydratingLayoutEffect(() => {
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    const persistedState = {
      search,
      filterState,
      isFilterOpen,
      sortKey,
      sortDirection,
    };

    try {
      window.localStorage.setItem(getArchiveStateStorageKey(kind), JSON.stringify(persistedState));
    } catch {
      // Ignore storage write failures.
    }
  }, [filterState, isFilterOpen, kind, search, sortDirection, sortKey]);

  const { activeSortKey, filterAvailability, sortedPreparedEntries, sortOptions } = useArchiveGridData({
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
  });

  const isCharOrWeapon = kind === "characters" || kind === "weapons";

  function scrollArchiveToTop() {
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function toggleFilter(groupKey: string, option: string) {
    startTransition(() => {
      setFilterState((prev) => {
        const group = prev[groupKey] ?? {};
        return {
          ...prev,
          [groupKey]: { ...group, [option]: nextTriState(group[option] ?? "neutral") },
        };
      });
    });
  }

  function clearFilter(groupKey: string, option: string) {
    startTransition(() => {
      setFilterState((prev) => {
        const group = { ...(prev[groupKey] ?? {}) };
        delete group[option];
        if (Object.keys(group).length === 0) {
          const nextState = { ...prev };
          delete nextState[groupKey];
          return nextState;
        }
        return {
          ...prev,
          [groupKey]: group,
        };
      });
    });
  }

  function clearAllFilters() {
    startTransition(() => {
      setFilterState({});
    });
  }

  return (
    <>
      <section ref={sectionRef} className="relative isolate overflow-visible rounded-2xl border border-[var(--panel-border)]
      glass-panel-solid p-5 md:p-6 shadow-2xl fade-up">

        {/* Ambient blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full
          bg-[rgba(140,80,220,0.12)] blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full
          bg-[rgba(184,148,80,0.08)] blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col gap-5">
          <ArchiveGridControls
            activeSortKey={activeSortKey}
            dictionary={dictionary}
            filterAvailability={filterAvailability}
            filterGroups={filterGroups}
            filterState={filterState}
            isFilterOpen={isFilterOpen}
            kind={kind}
            resultCount={sortedPreparedEntries.length}
            search={search}
            sortDirection={sortDirection}
            sortOptions={sortOptions}
            useTrackShapeAsName={useTrackShapeAsName}
            onClearAllFilters={clearAllFilters}
            onClearFilter={clearFilter}
            onSearchChange={setSearch}
            onSortDirectionToggle={() => {
              scrollArchiveToTop();
              startTransition(() => {
                setSortDirection((current) => current === "asc" ? "desc" : "asc");
              });
            }}
            onSortKeyChange={(nextSortKey) => {
              scrollArchiveToTop();
              startTransition(() => {
                setSortKey(nextSortKey);
              });
            }}
            onToggleFilter={toggleFilter}
            onToggleFiltersOpen={() => setIsFilterOpen((current) => !current)}
          />

          {/* ── Grid / Empty state ───────────────────────────────── */}
          {sortedPreparedEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl
	            border-2 border-dashed border-[rgba(255,255,255,0.08)]
	            bg-[rgba(255,255,255,0.01)] py-20 text-[var(--text-muted)]">
              <svg className="mb-4 opacity-15" width="56" height="56" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <p className="text-lg font-light">
                  {getNestedTranslation(dictionary ?? {}, "ui.archive.empty.noMatches", "No entries matched the current filters")}
                </p>
              <button
                onClick={clearAllFilters}
                className="mt-4 text-sm font-semibold text-[var(--accent-gold)] underline underline-offset-4 opacity-70 hover:opacity-100 transition-opacity"
              >
                {getNestedTranslation(dictionary ?? {}, "ui.archive.actions.resetAllFilters", "Reset all filters")}
              </button>
            </div>
          ) : kind === "weapons" ? (
            <MemoWeaponArchiveSections
              preparedEntries={sortedPreparedEntries}
              kind={kind}
              isCharOrWeapon={isCharOrWeapon}
              dictionary={dictionary}
            />
          ) : (
            <MemoArchivePreparedGrid
              preparedEntries={sortedPreparedEntries}
              kind={kind}
              isCharOrWeapon={isCharOrWeapon}
              dictionary={dictionary}
            />
          )}
        </div>
      </section>
    </>
  );
}


