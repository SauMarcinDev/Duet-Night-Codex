"use client";

import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";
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
  centerOnToday?: boolean;
  pageStepDays?: number;
  initialNowIso?: string;
}

const TIMELINE_MONTH_STRIP_HEIGHT = 10;
const TIMELINE_HEADER_HEIGHT = 56;
const TIMELINE_NOW_BUBBLE_OFFSET = 2;

function startOfDay(value: Date) {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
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

export function Timeline({
  events,
  daysToShow = 31,
  compact = false,
  centerOnToday = false,
  pageStepDays = 20,
  initialNowIso,
}: TimelineProps) {
  const currentLocale = useCurrentLocale();
  const uiDictionary = useUiDictionary();
  const { now, isMobileViewport, scrollViewportRef, scrollViewportWidth } =
    useTimelineViewport();
  const [pageOffset, setPageOffset] = useState(0);
  const hasAutoCenteredRef = useRef(false);

  const dayWidth = isMobileViewport ? MOBILE_DAY_WIDTH : DESKTOP_DAY_WIDTH;
  const laneLabelWidth = isMobileViewport
    ? MOBILE_LANE_LABEL_WIDTH
    : DESKTOP_LANE_LABEL_WIDTH;
  const intlLocale = getIntlLocale(currentLocale);
  const initialMoment = useMemo(
    () => (initialNowIso ? new Date(initialNowIso) : new Date()),
    [initialNowIso]
  );
  const currentMoment = useMemo(() => now ?? initialMoment, [initialMoment, now]);
  const today = useMemo(() => startOfDay(currentMoment), [currentMoment]);
  const halfWindowDays = Math.floor(daysToShow / 2);

  const windowStart = useMemo(() => {
    if (centerOnToday) {
      const date = new Date(today);
      date.setDate(date.getDate() - halfWindowDays + pageOffset * pageStepDays);
      return startOfDay(date);
    }

    const date = new Date(today);
    date.setDate(1);
    return startOfDay(date);
  }, [centerOnToday, halfWindowDays, pageOffset, pageStepDays, today]);

  const windowEnd = useMemo(() => {
    const date = new Date(windowStart);
    date.setDate(date.getDate() + daysToShow - 1);
    return startOfDay(date);
  }, [daysToShow, windowStart]);

  const focusDate = useMemo(() => {
    if (!centerOnToday) {
      return today;
    }

    const date = new Date(today);
    date.setDate(date.getDate() + pageOffset * pageStepDays);
    return startOfDay(date);
  }, [centerOnToday, pageOffset, pageStepDays, today]);

  const daysLabels = useMemo(() => {
    return Array.from({ length: daysToShow }).map((_, index) => {
      const date = new Date(windowStart);
      date.setDate(windowStart.getDate() + index);

      return {
        date,
        day: date.getDate(),
        weekday: date.toLocaleDateString(intlLocale, {
          weekday: "short",
        }).toLowerCase(),
        isToday: date.toDateString() === today.toDateString(),
      };
    });
  }, [daysToShow, intlLocale, today, windowStart]);

  const monthSegments = useMemo(() => {
    const horizontalPadding = isMobileViewport ? 8 : 10;
    const segments: {
      key: string;
      label: string;
      left: number;
      width: number;
      labelWidth: number;
      showLabel: boolean;
    }[] = [];
    let segmentStartIndex = 0;

    for (let index = 1; index <= daysLabels.length; index += 1) {
      const currentDay = daysLabels[index - 1];
      const nextDay = daysLabels[index];
      const isBoundary =
        index === daysLabels.length ||
        !nextDay ||
        currentDay.date.getMonth() !== nextDay.date.getMonth() ||
        currentDay.date.getFullYear() !== nextDay.date.getFullYear();

      if (!isBoundary) continue;

      const segmentStartDate = daysLabels[segmentStartIndex].date;
      const showYear =
        windowStart.getFullYear() !== windowEnd.getFullYear() ||
        segmentStartDate.getFullYear() !== today.getFullYear();
      const label = segmentStartDate
        .toLocaleDateString(intlLocale, {
          month: "long",
          ...(showYear ? { year: "numeric" } : {}),
        })
        .toUpperCase();
      const estimatedCharacterWidth = isMobileViewport ? 4.5 : 5.25;
      const labelWidth = Math.max(
        52,
        Math.ceil(label.length * estimatedCharacterWidth + horizontalPadding * 2)
      );
      const segmentWidth = (index - segmentStartIndex) * dayWidth;

      segments.push({
        key: `${segmentStartDate.getFullYear()}-${segmentStartDate.getMonth()}-${segmentStartIndex}`,
        label,
        left: segmentStartIndex * dayWidth,
        width: segmentWidth,
        labelWidth,
        showLabel: segmentWidth >= labelWidth + horizontalPadding,
      });

      segmentStartIndex = index;
    }

    return segments;
  }, [dayWidth, daysLabels, intlLocale, isMobileViewport, today, windowEnd, windowStart]);

  const timelineData = useMemo(
    () => buildTimelineLanes(events, windowStart, daysToShow),
    [daysToShow, events, windowStart]
  );

  const nowPosition = useMemo(() => {
    const diff = (currentMoment.getTime() - windowStart.getTime()) / DAY_MS;
    return diff * dayWidth;
  }, [currentMoment, dayWidth, windowStart]);

  const isTodayVisible = nowPosition >= 0 && nowPosition <= daysToShow * dayWidth;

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
  const currentDayLabel = today.toLocaleDateString(intlLocale, {
    day: "numeric",
    month: "short",
  });
  const nowTimeLabel = currentMoment.toLocaleTimeString(intlLocale, {
    hour: "2-digit",
    minute: "2-digit",
  });
  const headerLabel = centerOnToday
    ? focusDate.toLocaleDateString(intlLocale, {
        day: "numeric",
        month: "short",
      })
    : windowStart.toLocaleDateString(intlLocale, { month: "long" });
  const rangeOptions: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    ...(windowStart.getFullYear() !== windowEnd.getFullYear() ? { year: "numeric" } : {}),
  };
  const windowRangeLabel = `${windowStart.toLocaleDateString(
    intlLocale,
    rangeOptions
  )} - ${windowEnd.toLocaleDateString(intlLocale, rangeOptions)}`;
  const pageIndicator = pageOffset > 0 ? `+${pageOffset}` : `${pageOffset}`;

  useEffect(() => {
    const element = scrollViewportRef.current;
    if (!element || !centerOnToday || scrollViewportWidth <= 0) return;

    const targetScrollLeft = Math.max(
      0,
      (daysToShow * dayWidth - scrollViewportWidth) / 2
    );
    const frameId = window.requestAnimationFrame(() => {
      element.scrollTo({
        left: targetScrollLeft,
        behavior: hasAutoCenteredRef.current ? "smooth" : "auto",
      });
      hasAutoCenteredRef.current = true;
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [
    centerOnToday,
    dayWidth,
    daysToShow,
    pageOffset,
    scrollViewportRef,
    scrollViewportWidth,
  ]);

  return (
    <div
      data-timeline-root
      className="relative"
      style={{ "--timeline-scroll-left": "0px" } as CSSProperties}
    >
      {isTodayVisible ? (
        <div
          className="pointer-events-none absolute -top-[14px] z-[60] -translate-x-1/2 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-bold text-[#1a162d] shadow-lg"
          style={{
            left: `calc(${laneLabelWidth + nowPosition + TIMELINE_NOW_BUBBLE_OFFSET}px - var(--timeline-scroll-left, 0px))`,
          }}
        >
          {nowLabel}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(20,18,35,0.6)] backdrop-blur-md">
        <div className="relative flex min-w-0">
          <div className="shrink-0 border-r border-[rgba(255,255,255,0.1)] bg-[rgba(20,18,35,0.82)] backdrop-blur-sm">
            <div
              className="sticky top-0 z-30 border-b border-[rgba(255,255,255,0.1)] bg-[rgba(25,22,45,0.9)] px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)] backdrop-blur-xl sm:px-4 sm:text-xs sm:tracking-widest"
              style={{ width: laneLabelWidth, height: TIMELINE_HEADER_HEIGHT }}
            >
              <div
                className="flex items-center justify-center"
                style={{ height: TIMELINE_HEADER_HEIGHT }}
              >
                {centerOnToday ? (
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-center">{currentDayLabel}</span>
                    <span className="mt-1 text-[8px] font-medium tracking-[0.14em] text-white/55 sm:text-[9px]">
                      {nowTimeLabel}
                    </span>
                  </div>
                ) : (
                  <span className="text-center">{headerLabel}</span>
                )}
              </div>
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
              <div
                className="sticky top-0 z-30 border-b border-[rgba(255,255,255,0.1)] bg-[rgba(25,22,45,0.9)] backdrop-blur-xl"
                style={{ height: TIMELINE_HEADER_HEIGHT }}
              >
                <div
                  className="absolute left-0 top-0 z-10 flex overflow-hidden border-b border-[rgba(255,255,255,0.08)] bg-[linear-gradient(90deg,rgba(154,143,208,0.14),rgba(215,182,109,0.05))]"
                  style={{ height: TIMELINE_MONTH_STRIP_HEIGHT, width: daysToShow * dayWidth }}
                >
                  {monthSegments.map((segment) => (
                    <div
                      key={segment.key}
                      className="relative h-full shrink-0 overflow-hidden border-r border-[rgba(255,255,255,0.06)]"
                      style={{ width: segment.width }}
                    >
                      {segment.showLabel ? (
                        <div
                          className="absolute inset-y-0 left-0 flex items-center"
                          style={{
                            width: segment.labelWidth,
                            transform: `translateX(clamp(0px, calc(var(--timeline-scroll-left, 0px) - ${segment.left}px + 2px), ${Math.max(
                              segment.width - segment.labelWidth - 4,
                              0
                            )}px))`,
                            willChange: "transform",
                          }}
                        >
                          <span className="whitespace-nowrap px-1.5 text-[7px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)] opacity-75 sm:text-[8px]">
                            {segment.label}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div
                  className="absolute inset-x-0 bottom-0 flex"
                  style={{ height: TIMELINE_HEADER_HEIGHT - TIMELINE_MONTH_STRIP_HEIGHT }}
                >
                  {daysLabels.map((dayLabel, index) => (
                    <div
                      key={index}
                      className={`relative flex shrink-0 flex-col items-center justify-center border-r border-[rgba(255,255,255,0.05)] text-[9px] uppercase sm:text-[10px] ${
                        dayLabel.isToday
                          ? "bg-[rgba(154,143,208,0.2)] text-white"
                          : "text-[var(--text-muted)]"
                      }`}
                      style={{ width: dayWidth }}
                    >
                      <span className="opacity-60">{dayLabel.weekday}</span>
                      <span
                        className={`font-display text-xs leading-none sm:text-sm ${
                          dayLabel.isToday ? "font-bold text-[var(--accent-gold)]" : ""
                        }`}
                      >
                        {dayLabel.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {isTodayVisible ? (
                <div
                  className="pointer-events-none absolute bottom-0 top-0 z-40 w-[2px] bg-[rgba(255,255,255,0.8)] shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                  style={{ left: nowPosition }}
                />
              ) : null}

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
                              now={currentMoment}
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

        {centerOnToday ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.08)] bg-[rgba(18,16,30,0.88)] px-3 py-3 sm:px-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPageOffset((value) => value - 1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] text-sm text-white transition hover:border-[rgba(255,255,255,0.22)] hover:bg-[rgba(255,255,255,0.08)]"
                aria-label={`View the previous ${pageStepDays}-day window`}
              >
                ←
              </button>
              <div className="inline-flex min-w-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-gold)]">
                {pageIndicator}
              </div>
              <button
                type="button"
                onClick={() => setPageOffset(0)}
                className={`inline-flex h-9 items-center justify-center rounded-full border px-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
                  pageOffset === 0
                    ? "border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] text-white"
                    : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] text-[var(--text-muted)] hover:border-[rgba(255,255,255,0.18)] hover:bg-[rgba(255,255,255,0.08)] hover:text-white"
                }`}
                aria-label="Re-center the timeline around today"
              >
                {nowLabel}
              </button>
              <button
                type="button"
                onClick={() => setPageOffset((value) => value + 1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] text-sm text-white transition hover:border-[rgba(255,255,255,0.22)] hover:bg-[rgba(255,255,255,0.08)]"
                aria-label={`View the next ${pageStepDays}-day window`}
              >
                →
              </button>
            </div>

            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                {windowRangeLabel}
              </p>
            </div>
          </div>
        ) : null}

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
    </div>
  );
}
