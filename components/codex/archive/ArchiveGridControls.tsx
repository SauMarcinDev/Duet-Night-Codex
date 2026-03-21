"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArchiveKind, FilterGroup, getKindLabel } from "@/lib/archive";
import { FilterState, SortDirection, SortKey } from "@/lib/codex-persistence";
import { parseArchiveRarity } from "@/lib/archiveLocalization";
import { getNestedTranslation } from "@/lib/i18n";
import { getElementAssetKey } from "@/lib/elements";
import { getWedgeTrackAssetKey } from "@/lib/wedges";
import { SmartImage } from "@/components/codex/media/SmartImage";
import {
  GENIEMON_CATEGORY_ICON_MAP,
  ROLE_ICON_MAP,
  WEAPON_ICON_MAP,
} from "@/components/codex/archive/archiveGridIcons";
import {
  Dictionary,
  FilterAvailabilityMap,
  getArchiveFilterOptionLabel,
  getSortLabel,
  getWeaponIconLookupKey,
  SortOption,
} from "@/components/codex/archive/archiveGridUtils";

type ArchiveGridControlsProps = {
  activeSortKey: SortKey;
  dictionary?: Dictionary;
  filterAvailability: FilterAvailabilityMap;
  filterGroups: FilterGroup[];
  filterState: FilterState;
  isFilterOpen: boolean;
  kind: ArchiveKind;
  resultCount: number;
  search: string;
  sortDirection: SortDirection;
  sortOptions: SortOption[];
  useTrackShapeAsName: boolean;
  onClearAllFilters: () => void;
  onClearFilter: (groupKey: string, option: string) => void;
  onSearchChange: (value: string) => void;
  onSortDirectionToggle: () => void;
  onSortKeyChange: (sortKey: SortKey) => void;
  onToggleFilter: (groupKey: string, option: string) => void;
  onToggleFiltersOpen: () => void;
};

function SortDirectionIcon({ direction }: { direction: SortDirection }) {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M12 5v14" />
      {direction === "asc"
        ? <path d="m7 10 5-5 5 5" />
        : <path d="m7 14 5 5 5-5" />}
    </svg>
  );
}

function ArchiveFilterOptionIcon({
  iconOpacityClass,
  kind,
  label,
  option,
  groupKey,
}: {
  iconOpacityClass: string;
  kind: ArchiveKind;
  label: string;
  option: string;
  groupKey: string;
}) {
  const isTrack = groupKey === "trackType";
  const isElement = groupKey === "element" || groupKey === "suitabilityElements";
  const isRole = groupKey === "role";
  const isWeaponKind = groupKey === "weaponKind";
  const isWeaponType = groupKey === "type"
    || groupKey === "preferredMelee"
    || groupKey === "preferredRanged"
    || groupKey === "meleeType"
    || groupKey === "rangedType";
  const isWeaponFamily = isWeaponType || groupKey === "modType";
  const isGeniemonCategory = kind === "geniemons" && groupKey === "category";
  const weaponIconLookupKey = getWeaponIconLookupKey(option);

  if (groupKey === "rarity" && parseArchiveRarity(option)) {
    return (
      <svg
        aria-hidden="true"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        className={`${iconOpacityClass} transition-opacity`}
        fill="currentColor"
      >
        <path d="M12 2.8l2.7 5.48 6.05.88-4.38 4.28 1.03 6.03L12 16.6l-5.4 2.87 1.03-6.03L3.25 9.16l6.05-.88L12 2.8z" />
      </svg>
    );
  }

  if (isElement) {
    return (
      <SmartImage
        bases={[`/common/elements/${getElementAssetKey(option)}`]}
        alt={option}
        width={15}
        height={15}
        formats={["webp"]}
        className={`${iconOpacityClass} transition-opacity`}
      />
    );
  }

  if (isTrack) {
    return (
      <SmartImage
        bases={[`/common/polarity/${getWedgeTrackAssetKey(option as Parameters<typeof getWedgeTrackAssetKey>[0])}`]}
        alt={option}
        width={13}
        height={13}
        formats={["svg"]}
        className={`${iconOpacityClass} transition-opacity`}
      />
    );
  }

  if (isRole && ROLE_ICON_MAP[option]) {
    return (
      <SmartImage
        bases={[`/common/role_type/${ROLE_ICON_MAP[option]}`]}
        alt={option}
        width={13}
        height={13}
        formats={["svg"]}
        className={`${iconOpacityClass} transition-opacity`}
      />
    );
  }

  if (isWeaponKind && option === "Consonance" && ROLE_ICON_MAP.Consonance) {
    return (
      <SmartImage
        bases={[`/common/role_type/${ROLE_ICON_MAP.Consonance}`]}
        alt={option}
        width={13}
        height={13}
        formats={["svg"]}
        className={`${iconOpacityClass} transition-opacity`}
      />
    );
  }

  if (isWeaponFamily && WEAPON_ICON_MAP[weaponIconLookupKey]) {
    return (
      <SmartImage
        bases={[`/common/weapon_type/${WEAPON_ICON_MAP[weaponIconLookupKey]}`]}
        alt={label}
        width={15}
        height={15}
        formats={["svg"]}
        className={`${iconOpacityClass} transition-opacity`}
      />
    );
  }

  if (isGeniemonCategory && GENIEMON_CATEGORY_ICON_MAP[option]) {
    return (
      <SmartImage
        bases={[`/common/geniemon/${GENIEMON_CATEGORY_ICON_MAP[option]}`]}
        alt={option}
        width={15}
        height={15}
        formats={["svg"]}
        className={`${iconOpacityClass} transition-opacity`}
      />
    );
  }

  return null;
}

function ArchiveFilterGroupRow({
  dictionary,
  filterAvailability,
  filterState,
  group,
  kind,
  useTrackShapeAsName,
  onClearFilter,
  onToggleFilter,
}: {
  dictionary?: Dictionary;
  filterAvailability: FilterAvailabilityMap;
  filterState: FilterState;
  group: FilterGroup;
  kind: ArchiveKind;
  useTrackShapeAsName: boolean;
  onClearFilter: (groupKey: string, option: string) => void;
  onToggleFilter: (groupKey: string, option: string) => void;
}) {
  const localizedGroupLabel = getNestedTranslation(dictionary ?? {}, `ui.archive.filters.${group.key}`, group.label) || group.label;

  return (
    <div className="flex flex-col gap-1 rounded-lg bg-[rgba(255,255,255,0.01)] px-1.5 py-1 ring-1 ring-inset ring-[rgba(255,255,255,0.025)] md:flex-row md:items-center">
      <p className="min-w-[130px] text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--text-faint)] md:pr-3 md:text-right">
        {localizedGroupLabel}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {group.options.map((option) => {
          const mode = filterState[group.key]?.[option] ?? "neutral";
          const isAvailable = filterAvailability[group.key]?.[option] ?? true;
          const localizedFilterOptionLabel = getArchiveFilterOptionLabel(group.key, option, kind, dictionary, useTrackShapeAsName);

          const modeClass = mode === "include"
            ? "border-[rgba(80,220,140,0.5)] bg-[rgba(80,220,140,0.12)] text-white shadow-[0_0_10px_rgba(80,220,140,0.18)]"
            : mode === "exclude"
              ? "border-[rgba(240,80,100,0.5)] bg-[rgba(240,80,100,0.12)] text-white shadow-[0_0_10px_rgba(240,80,100,0.18)]"
              : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-[var(--text-muted)] hover:border-[rgba(255,255,255,0.18)] hover:text-white";
          const availabilityClass = mode !== "neutral" || isAvailable
            ? ""
            : "opacity-45 border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.015)] text-[rgba(185,178,205,0.46)] hover:border-[rgba(255,255,255,0.08)] hover:text-[rgba(215,208,232,0.68)]";
          const iconOpacityClass = mode === "neutral"
            ? isAvailable
              ? "opacity-80"
              : "opacity-35"
            : "opacity-100";

          return (
            <button
              key={`${group.key}-${option}`}
              type="button"
              onClick={() => onToggleFilter(group.key, option)}
              onContextMenu={(event) => {
                event.preventDefault();
                onClearFilter(group.key, option);
              }}
              title={!isAvailable && mode === "neutral"
                ? (getNestedTranslation(dictionary ?? {}, "ui.archive.help.noMatchingEntries", "No matching entries with current filters") ?? "No matching entries with current filters")
                : undefined}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all duration-150 ${modeClass} ${availabilityClass}`}
            >
              <ArchiveFilterOptionIcon
                iconOpacityClass={iconOpacityClass}
                kind={kind}
                label={localizedFilterOptionLabel}
                option={option}
                groupKey={group.key}
              />
              {localizedFilterOptionLabel}
              {mode !== "neutral" && (
                <span className="ml-1 font-bold">{mode === "include" ? "●" : "×"}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ArchiveGridControls({
  activeSortKey,
  dictionary,
  filterAvailability,
  filterGroups,
  filterState,
  isFilterOpen,
  kind,
  resultCount,
  search,
  sortDirection,
  sortOptions,
  useTrackShapeAsName,
  onClearAllFilters,
  onClearFilter,
  onSearchChange,
  onSortDirectionToggle,
  onSortKeyChange,
  onToggleFilter,
  onToggleFiltersOpen,
}: ArchiveGridControlsProps) {
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const [sortMenuPosition, setSortMenuPosition] = useState<{ top: number; left: number; minWidth: number } | null>(null);
  const sortMenuRef = useRef<HTMLDivElement | null>(null);
  const sortMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const sortMenuListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      const isInsideTrigger = sortMenuRef.current?.contains(target);
      const isInsideMenu = sortMenuListRef.current?.contains(target);
      if (!isInsideTrigger && !isInsideMenu) {
        setIsSortMenuOpen(false);
      }
    }

    window.addEventListener("mousedown", handlePointerDown);
    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    if (!isSortMenuOpen) return;

    function updateSortMenuPosition() {
      const rect = sortMenuButtonRef.current?.getBoundingClientRect();
      if (!rect) return;

      const minWidth = Math.max(220, Math.round(rect.width));
      const left = Math.min(window.innerWidth - minWidth - 12, Math.max(12, rect.right - minWidth));

      setSortMenuPosition({
        top: Math.round(rect.bottom + 6),
        left: Math.round(left),
        minWidth,
      });
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsSortMenuOpen(false);
      }
    }

    updateSortMenuPosition();
    window.addEventListener("resize", updateSortMenuPosition);
    window.addEventListener("scroll", updateSortMenuPosition, true);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", updateSortMenuPosition);
      window.removeEventListener("scroll", updateSortMenuPosition, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSortMenuOpen]);

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
            <span className="opacity-35">Archive / </span>
            <span className="gradient-text-gold">{getKindLabel(kind)}</span>
          </h1>
          <p className="mt-1 text-sm text-[var(--text-faint)]">
            {getNestedTranslation(dictionary ?? {}, "ui.archive.summary.shown", "{count} shown")?.replace("{count}", String(resultCount))}
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
          <div className="relative flex-grow md:w-80">
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={getNestedTranslation(dictionary ?? {}, "ui.archive.actions.searchPlaceholder", "Search database...") ?? "Search database..."}
              className="input-field py-2.5 pl-10 pr-4 text-sm"
            />
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgba(255,255,255,0.3)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleFiltersOpen}
            className={`btn-ghost ${isFilterOpen ? "active" : ""}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            {getNestedTranslation(dictionary ?? {}, "ui.archive.actions.filters", "Filters")}
          </button>
        </div>
      </div>

      {isFilterOpen && (
        <div className="relative z-40 space-y-2 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.25)] p-4 shadow-inner animate-in fade-in slide-in-from-top-2 duration-200">
          {filterGroups.map((group) => (
            <ArchiveFilterGroupRow
              key={group.key}
              dictionary={dictionary}
              filterAvailability={filterAvailability}
              filterState={filterState}
              group={group}
              kind={kind}
              useTrackShapeAsName={useTrackShapeAsName}
              onClearFilter={onClearFilter}
              onToggleFilter={onToggleFilter}
            />
          ))}

          <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-[rgba(255,255,255,0.05)] pt-2 text-[10px] italic text-[rgba(255,255,255,0.25)]">
            <span>
              {getNestedTranslation(dictionary ?? {}, "ui.archive.help.filterHint", "Click once to include · twice to exclude · third click or right click resets")}
            </span>
            <button
              type="button"
              onClick={onClearAllFilters}
              className="font-semibold not-italic text-[var(--accent-gold)] opacity-80 transition-opacity hover:opacity-100"
            >
              {getNestedTranslation(dictionary ?? {}, "ui.archive.actions.clearFilters", "Clear filters")}
            </button>
            <div ref={sortMenuRef} className="ml-auto flex items-center gap-2 not-italic">
              <div className="relative z-40">
                <button
                  ref={sortMenuButtonRef}
                  type="button"
                  onClick={() => setIsSortMenuOpen((current) => !current)}
                  className="inline-flex min-w-[148px] items-center justify-between gap-3 rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[rgba(255,255,255,0.22)]"
                  aria-haspopup="listbox"
                  aria-expanded={isSortMenuOpen}
                >
                  <span className="text-[rgba(255,255,255,0.55)]">
                    {getNestedTranslation(dictionary ?? {}, "ui.archive.actions.sortBy", "Sort by")}
                  </span>
                  <span>{getSortLabel(activeSortKey, sortOptions)}</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform ${isSortMenuOpen ? "rotate-180" : ""}`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
              <button
                type="button"
                onClick={onSortDirectionToggle}
                aria-label={(sortDirection === "asc"
                  ? getNestedTranslation(dictionary ?? {}, "ui.archive.actions.asc", "Ascending")
                  : getNestedTranslation(dictionary ?? {}, "ui.archive.actions.desc", "Descending")) ?? undefined}
                title={(sortDirection === "asc"
                  ? getNestedTranslation(dictionary ?? {}, "ui.archive.actions.asc", "Ascending")
                  : getNestedTranslation(dictionary ?? {}, "ui.archive.actions.desc", "Descending")) ?? undefined}
                className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[rgba(255,255,255,0.22)]"
              >
                <SortDirectionIcon direction={sortDirection} />
                {sortDirection === "asc"
                  ? getNestedTranslation(dictionary ?? {}, "ui.archive.actions.asc", "Asc")
                  : getNestedTranslation(dictionary ?? {}, "ui.archive.actions.desc", "Desc")}
              </button>
            </div>
          </div>
        </div>
      )}

      {isSortMenuOpen && sortMenuPosition && typeof document !== "undefined"
        ? createPortal(
          <div
            ref={sortMenuListRef}
            role="listbox"
            className="fixed z-[200] overflow-hidden rounded-lg border"
            style={{
              top: sortMenuPosition.top,
              left: sortMenuPosition.left,
              minWidth: sortMenuPosition.minWidth,
              borderColor: "rgba(255,255,255,0.14)",
              backgroundColor: "rgba(34,23,53,0.98)",
              boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
            }}
          >
            {sortOptions.map((option) => {
              const isSelected = option.value === activeSortKey;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSortKeyChange(option.value);
                    setIsSortMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${isSelected
                    ? "bg-[rgba(203,132,46,0.16)] text-white"
                    : "text-[rgba(255,255,255,0.78)] hover:bg-[rgba(255,255,255,0.06)] hover:text-white"
                    }`}
                >
                  <span>{option.label}</span>
                  {isSelected
                    ? <span className="text-[var(--accent-gold)]">{getNestedTranslation(dictionary ?? {}, "ui.archive.labels.current", "Current")}</span>
                    : null}
                </button>
              );
            })}
          </div>,
          document.body
        )
        : null}
    </>
  );
}
