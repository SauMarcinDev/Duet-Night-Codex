"use client";

import { useMemo } from "react";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { TimelineEvent, TimelineCategory } from "@/types/timeline";
import { getIntlLocale, getNestedTranslation } from "@/lib/i18n";
import { TimelineEventBlock } from "@/components/codex/timeline/TimelineEventBlock";
import {
  buildTimelineLanes,
  DAY_MS,
  DESKTOP_DAY_WIDTH,
  DESKTOP_LANE_LABEL_WIDTH,
  getLaneBlockHeight,
  LANES,
  MOBILE_DAY_WIDTH,
  MOBILE_LANE_LABEL_WIDTH,
  TIMELINE_CATEGORY_LABEL_KEYS,
  TIMELINE_MOBILE_CATEGORY_LABEL_KEYS,
} from "@/components/codex/timeline/timelineUtils";
import { useTimelineViewport } from "@/components/codex/timeline/useTimelineViewport";

interface TimelineProps {
  events: TimelineEvent[];
  daysToShow?: number;
  compact?: boolean;
}

function TimelineLaneLabel({
  category,
  laneLabelWidth,
  isMobileViewport,
  uiDictionary,
}: {
  category: TimelineCategory;
  laneLabelWidth: number;
  isMobileViewport: boolean;
  uiDictionary: Record<string, unknown>;
}) {
  return (
    <span
      className="text-[10px] font-bold uppercase tracking-wide text-white opacity-40 sm:text-xs sm:tracking-wider"
      style={{ width: laneLabelWidth - (isMobileViewport ? 16 : 32) }}
    >
      {isMobileViewport
        ? getNestedTranslation(
            uiDictionary,
            TIMELINE_MOBILE_CATEGORY_LABEL_KEYS[category],
            category
          )
        : getNestedTranslation(
            uiDictionary,
            TIMELINE_CATEGORY_LABEL_KEYS[category],
            category
          )}
    </span>
  );
}

function TimelineEmptyLane({
  category,
  uiDictionary,
}: {
  category: TimelineCategory;
  uiDictionary: Record<string, unknown>;
}) {
  const laneName =
    getNestedTranslation(
      uiDictionary,
      TIMELINE_CATEGORY_LABEL_KEYS[category],
      category
    ) || category;

  return (
    <div className="flex h-10 items-center pl-4 text-[10px] italic text-[var(--text-muted)] opacity-30">
      {(
        getNestedTranslation(uiDictionary, "ui.timeline.emptyLane", "No active {category}") ||
        "No active {category}"
      ).replace("{category}", laneName.toLowerCase())}
    </div>
  );
}

export function Timeline({ events, daysToShow = 31, compact = false }: TimelineProps) {
  const currentLocale = useCurrentLocale();
  const uiDictionary = useUiDictionary();
  const { now, isMobileViewport, scrollViewportRef, scrollViewportWidth } =
    useTimelineViewport();

  const dayWidth = isMobileViewport ? MOBILE_DAY_WIDTH : DESKTOP_DAY_WIDTH;
  const laneLabelWidth = isMobileViewport
    ? MOBILE_LANE_LABEL_WIDTH
    : DESKTOP_LANE_LABEL_WIDTH;
  const intlLocale = getIntlLocale(currentLocale);

  const currentMonthStart = useMemo(() => {
    const date = new Date();
    date.setDate(1);
    date.setHours(0, 0, 0, 0);
    return date;
  }, []);

  const daysLabels = useMemo(() => {
    return Array.from({ length: daysToShow }).map((_, index) => {
      const date = new Date(currentMonthStart);
      date.setDate(index + 1);

      return {
        day: date.getDate(),
        weekday: date.toLocaleDateString(intlLocale, {
          weekday: "short",
        }).toLowerCase(),
        isToday: now ? date.toDateString() === now.toDateString() : false,
      };
    });
  }, [currentMonthStart, daysToShow, intlLocale, now]);

  const timelineData = useMemo(
    () => buildTimelineLanes(events, currentMonthStart, daysToShow),
    [currentMonthStart, daysToShow, events]
  );

  const nowPosition = useMemo(() => {
    if (!now) return -1000;
    const diff = (now.getTime() - currentMonthStart.getTime()) / DAY_MS;
    return diff * dayWidth;
  }, [currentMonthStart, dayWidth, now]);

  const visibleCategories = useMemo(
    () => LANES.filter((category) => !(compact && timelineData[category].rows.length === 0)),
    [compact, timelineData]
  );

  const linkLabel =
    getNestedTranslation(uiDictionary, "ui.timeline.link", "Link") || "Link";
  const activeLabel =
    getNestedTranslation(uiDictionary, "ui.timeline.active", "Active") || "Active";
  const nowLabel =
    getNestedTranslation(uiDictionary, "ui.timeline.now", "Now") || "Now";

  return (
    <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(20,18,35,0.6)] backdrop-blur-md">
      <div className="flex min-w-0">
        <div className="shrink-0 border-r border-[rgba(255,255,255,0.1)] bg-[rgba(20,18,35,0.82)] backdrop-blur-sm">
          <div
            className="sticky top-0 z-30 flex h-14 items-center justify-center border-b border-[rgba(255,255,255,0.1)] bg-[rgba(25,22,45,0.9)] px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)] backdrop-blur-xl sm:px-4 sm:text-xs sm:tracking-widest"
            style={{ width: laneLabelWidth }}
          >
            {currentMonthStart.toLocaleDateString(intlLocale, { month: "long" })}
          </div>

          {visibleCategories.map((category) => {
            const lane = timelineData[category];

            return (
              <div
                key={category}
                className="flex items-center border-b border-[rgba(255,255,255,0.05)] px-2 sm:px-4"
                style={{
                  height: getLaneBlockHeight(lane.rows.length),
                  width: laneLabelWidth,
                }}
              >
                <TimelineLaneLabel
                  category={category}
                  laneLabelWidth={laneLabelWidth}
                  isMobileViewport={isMobileViewport}
                  uiDictionary={uiDictionary}
                />
              </div>
            );
          })}
        </div>

        <div ref={scrollViewportRef} className="custom-scrollbar min-w-0 flex-1 overflow-x-auto">
          <div className="relative min-w-max pb-4" style={{ width: daysToShow * dayWidth }}>
            <div className="sticky top-0 z-30 flex h-14 border-b border-[rgba(255,255,255,0.1)] bg-[rgba(25,22,45,0.9)] backdrop-blur-xl">
              {daysLabels.map((dayLabel, index) => {
                const showMonth = index === 0 || dayLabel.day === 1;

                return (
                  <div
                    key={index}
                    className={`relative flex shrink-0 flex-col items-center justify-center border-r border-[rgba(255,255,255,0.05)] text-[9px] uppercase sm:text-[10px] ${
                      dayLabel.isToday
                        ? "bg-[rgba(154,143,208,0.2)] text-white"
                        : "text-[var(--text-muted)]"
                    }`}
                    style={{ width: dayWidth }}
                  >
                    {showMonth ? (
                      <span className="absolute -top-3 left-1 whitespace-nowrap uppercase tracking-tighter text-[7px] font-bold text-[var(--accent-gold)] opacity-80 sm:text-[8px]">
                        {new Date(currentMonthStart.getTime() + index * DAY_MS).toLocaleDateString(
                          intlLocale,
                          { month: "short" }
                        )}
                      </span>
                    ) : null}
                    <span className="opacity-60">{dayLabel.weekday}</span>
                    <span
                      className={`font-display text-xs leading-none sm:text-sm ${
                        dayLabel.isToday ? "font-bold text-[var(--accent-gold)]" : ""
                      }`}
                    >
                      {dayLabel.day}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className="pointer-events-none absolute bottom-0 top-0 z-40 w-[2px] bg-[rgba(255,255,255,0.8)] shadow-[0_0_15px_rgba(255,255,255,0.5)]"
              style={{ left: nowPosition }}
            >
              <div className="absolute left-1/2 top-[0px] -translate-x-1/2 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-bold text-[#1a162d] shadow-lg">
                {nowLabel}
              </div>
            </div>

            {visibleCategories.map((category) => {
              const lane = timelineData[category];

              return (
                <div
                  key={category}
                  className="group relative border-b border-[rgba(255,255,255,0.05)] transition-colors last:border-0 hover:bg-[rgba(255,255,255,0.02)]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{
                      backgroundImage: `repeating-linear-gradient(to right, transparent 0px, transparent ${
                        dayWidth - 1
                      }px, rgba(255,255,255,0.03) ${dayWidth - 1}px, rgba(255,255,255,0.03) ${dayWidth}px)`,
                    }}
                  />

                  <div className="flex flex-col gap-2 py-3 pr-4">
                    {lane.rows.map((row, rowIndex) => (
                      <div key={rowIndex} className="relative h-10 w-full">
                        {row.map((event) => (
                          <TimelineEventBlock
                            key={event.id}
                            event={event}
                            now={now}
                            dayWidth={dayWidth}
                            isMobileViewport={isMobileViewport}
                            scrollViewportWidth={scrollViewportWidth}
                            linkLabel={linkLabel}
                            activeLabel={activeLabel}
                          />
                        ))}
                      </div>
                    ))}

                    {lane.rows.length === 0 ? (
                      <TimelineEmptyLane category={category} uiDictionary={uiDictionary} />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(154, 143, 208, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(154, 143, 208, 0.5);
        }
      `}</style>
    </div>
  );
}
