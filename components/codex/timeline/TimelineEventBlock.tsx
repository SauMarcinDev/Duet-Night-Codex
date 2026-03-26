"use client";

import { ReactNode } from "react";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { formatTimelineDisplayDate } from "@/data/timeline/utils";
import {
  MOBILE_TEXT_IMAGE_RESERVE_REDUCTION,
  TimelineLaneEvent,
  TIMELINE_IMAGE_FADE_WIDTH,
  TIMELINE_IMAGE_MAX_WIDTH,
  TIMELINE_IMAGE_STICKY_FADE_WIDTH,
  TIMELINE_IMAGE_STICKY_THRESHOLD,
  TIMELINE_IMAGE_STICKY_VIEWPORT_GAP,
  TIMELINE_TEXT_MIN_WIDTH,
  TIMELINE_TEXT_STICKY_MAX_WIDTH,
  TIMELINE_TEXT_STICKY_THRESHOLD,
  TIMELINE_TEXT_STICKY_VIEWPORT_GAP,
  toSmartImageBases,
} from "@/components/codex/timeline/timelineUtils";

type TimelineEventBlockProps = {
  event: TimelineLaneEvent;
  now: Date | null;
  dayWidth: number;
  isMobileViewport: boolean;
  scrollViewportWidth: number;
  linkLabel: string;
  activeLabel: string;
};

function TimelineEventTooltip({
  event,
}: {
  event: TimelineLaneEvent;
}) {
  return (
    <>
      <p className="mb-1 font-bold text-white">
        {event.title}
        {event.titleSuffix}
      </p>
      {event.subtitle || event.subtitleSuffix ? (
        <p className="mb-1 uppercase tracking-wider text-[var(--accent-gold)]">
          {event.subtitle}
          {event.subtitleSuffix ? (
            <span style={{ color: event.subtitleSuffixColor }}>
              {event.subtitleSuffix}
            </span>
          ) : null}
        </p>
      ) : null}
      <p className="text-[var(--text-muted)]">
        {formatTimelineDisplayDate(event.startDate, "startOfDay")} -{" "}
        {formatTimelineDisplayDate(event.endDate, "endOfDay")}
      </p>
      {event.description ? (
        <p className="mt-1 text-[rgba(255,255,255,0.72)]">{event.description}</p>
      ) : null}
    </>
  );
}

function TimelineEventContent({
  event,
  shouldUseStickyImage,
  stickyImageRight,
  stickyTextOffset,
  stickyTextWidth,
  shouldUseStickyText,
  isCurrent,
  showLinkBadge,
  activeLabel,
  linkLabel,
}: {
  event: TimelineLaneEvent;
  shouldUseStickyImage: boolean;
  stickyImageRight?: string;
  stickyTextOffset: string;
  stickyTextWidth: number;
  shouldUseStickyText: boolean;
  isCurrent: boolean;
  showLinkBadge: boolean;
  activeLabel: string;
  linkLabel: string;
}) {
  return (
    <>
      <div
        className="absolute inset-0 z-0 rounded-lg border shadow-lg"
        style={{
          backgroundColor: event.color ? `${event.color}33` : "rgba(154,143,208,0.2)",
          borderColor: event.color || "rgba(154,143,208,0.4)",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-lg">
        {event.image ? (
          <div className="absolute inset-0 overflow-hidden">
            <div
              className={shouldUseStickyImage ? "absolute inset-y-0" : "ml-auto h-full w-full"}
              style={{
                right: shouldUseStickyImage ? stickyImageRight : undefined,
                width: shouldUseStickyImage ? TIMELINE_IMAGE_MAX_WIDTH : undefined,
                maxWidth: TIMELINE_IMAGE_MAX_WIDTH,
                maskImage: `linear-gradient(to right, transparent 0px, black ${
                  shouldUseStickyImage
                    ? TIMELINE_IMAGE_STICKY_FADE_WIDTH
                    : TIMELINE_IMAGE_FADE_WIDTH
                }px, black 100%)`,
                WebkitMaskImage: `linear-gradient(to right, transparent 0px, black ${
                  shouldUseStickyImage
                    ? TIMELINE_IMAGE_STICKY_FADE_WIDTH
                    : TIMELINE_IMAGE_FADE_WIDTH
                }px, black 100%)`,
                willChange: shouldUseStickyImage ? "right" : undefined,
              }}
            >
              <SmartImage
                bases={toSmartImageBases(event.image)}
                alt=""
                width={512}
                height={128}
                formats={["webp"]}
                className="h-full w-full object-cover object-right opacity-40 mix-blend-overlay transition-opacity group-hover/event:opacity-60"
              />
            </div>
          </div>
        ) : null}
      </div>

      <div className="relative z-10 h-full w-full overflow-hidden rounded-lg px-3">
        {shouldUseStickyText ? (
          <>
            <div
              className="absolute inset-y-0 left-2 flex min-w-0 flex-col justify-center gap-px"
              style={{
                width: `${stickyTextWidth}px`,
                transform: `translateX(${stickyTextOffset})`,
                willChange: "transform",
              }}
            >
              <span className="truncate text-xs font-bold leading-[1.25] text-white">
                {event.title}
                {event.titleSuffix}
              </span>
              {event.subtitle || event.subtitleSuffix ? (
                <span className="truncate text-[9px] uppercase leading-[1.25] tracking-wider text-[rgba(255,255,255,0.6)]">
                  {event.subtitle}
                  {event.subtitleSuffix ? (
                    <span style={{ color: event.subtitleSuffixColor }}>
                      {event.subtitleSuffix}
                    </span>
                  ) : null}
                </span>
              ) : null}
            </div>

            <div className="absolute right-3 top-1/2 z-20 flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap">
              {showLinkBadge ? (
                <span className="shrink-0 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.08)] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white/80">
                  {linkLabel}
                </span>
              ) : null}
              {isCurrent ? (
                <div className="flex h-5 shrink-0 items-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.15)] px-2 text-[8px] font-bold text-[var(--accent-gold)] backdrop-blur-md">
                  {activeLabel}
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="flex h-full items-center justify-between gap-2">
            <div className="min-w-0 flex-1 pr-2">
              <div className="flex flex-col gap-px truncate">
                <span className="truncate text-xs font-bold leading-[1.25] text-white">
                  {event.title}
                  {event.titleSuffix}
                </span>
                {event.subtitle || event.subtitleSuffix ? (
                  <span className="truncate text-[9px] uppercase leading-[1.25] tracking-wider text-[rgba(255,255,255,0.6)]">
                    {event.subtitle}
                    {event.subtitleSuffix ? (
                      <span style={{ color: event.subtitleSuffixColor }}>
                        {event.subtitleSuffix}
                      </span>
                    ) : null}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
              {showLinkBadge ? (
                <span className="rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.08)] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white/80">
                  {linkLabel}
                </span>
              ) : null}
              {isCurrent ? (
                <div className="flex h-5 items-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.15)] px-2 text-[8px] font-bold text-[var(--accent-gold)] backdrop-blur-md">
                  {activeLabel}
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function TimelineEventWrapper({
  event,
  commonProps,
  children,
}: {
  event: TimelineLaneEvent;
  commonProps: {
    className: string;
    style: {
      left: number;
      width: number;
    };
  };
  children: ReactNode;
}) {
  if (event.link) {
    return (
      <a key={event.id} href={event.link} {...commonProps}>
        {children}
      </a>
    );
  }

  return (
    <div key={event.id} {...commonProps}>
      {children}
    </div>
  );
}

export function TimelineEventBlock({
  event,
  now,
  dayWidth,
  isMobileViewport,
  scrollViewportWidth,
  linkLabel,
  activeLabel,
}: TimelineEventBlockProps) {
  const isEnded = now ? event.parsedEnd < now : false;
  const isCurrent = now ? now >= event.parsedStart && now <= event.parsedEnd : false;
  const eventLeft = event.visibleStartDays * dayWidth + 4;
  const eventWidth = Math.max(
    (event.visibleEndDays - event.visibleStartDays) * dayWidth - 8,
    28
  );
  const shouldUseStickyImage =
    Boolean(event.image) &&
    eventWidth > TIMELINE_IMAGE_STICKY_THRESHOLD &&
    scrollViewportWidth > 0;
  const imageVisualWidth = event.image
    ? Math.min(TIMELINE_IMAGE_MAX_WIDTH, eventWidth)
    : 0;
  const imageReservedWidth = event.image
    ? Math.max(
        imageVisualWidth -
          (shouldUseStickyImage
            ? TIMELINE_IMAGE_STICKY_FADE_WIDTH
            : TIMELINE_IMAGE_FADE_WIDTH),
        0
      )
    : 0;
  const effectiveImageReservedWidth = isMobileViewport
    ? Math.max(imageReservedWidth - MOBILE_TEXT_IMAGE_RESERVE_REDUCTION, 0)
    : imageReservedWidth;
  const showLinkBadge = Boolean(event.link) && !isMobileViewport;
  const actionReserve = showLinkBadge && isCurrent ? 120 : showLinkBadge || isCurrent ? 72 : 20;
  const contentViewportWidth = scrollViewportWidth;
  const stickyImageRight = shouldUseStickyImage
    ? `clamp(0px, calc(${eventLeft + eventWidth}px - var(--timeline-scroll-left, 0px) - ${scrollViewportWidth}px + ${TIMELINE_IMAGE_STICKY_VIEWPORT_GAP}px), ${Math.max(eventWidth - TIMELINE_IMAGE_MAX_WIDTH, 0)}px)`
    : undefined;
  const textReservedRight = effectiveImageReservedWidth + actionReserve;
  const textAvailableWidth = Math.max(eventWidth - textReservedRight - 24, 0);
  const shouldUseStickyText =
    eventWidth > TIMELINE_TEXT_STICKY_THRESHOLD &&
    scrollViewportWidth > 0 &&
    textAvailableWidth > TIMELINE_TEXT_MIN_WIDTH;
  const stickyTextWidth = shouldUseStickyText
    ? Math.max(
        TIMELINE_TEXT_MIN_WIDTH,
        Math.min(
          textAvailableWidth,
          TIMELINE_TEXT_STICKY_MAX_WIDTH,
          Math.max(TIMELINE_TEXT_MIN_WIDTH, contentViewportWidth - actionReserve - 48)
        )
      )
    : textAvailableWidth;
  const stickyTextOffset = shouldUseStickyText
    ? `clamp(0px, calc(var(--timeline-scroll-left, 0px) - ${eventLeft}px + ${TIMELINE_TEXT_STICKY_VIEWPORT_GAP}px), ${Math.max(textAvailableWidth - stickyTextWidth, 0)}px)`
    : "0px";

  const commonProps = {
    className: `absolute top-0 h-full transition-all duration-200 ease-out hover:z-10 hover:-translate-y-0.5 group/event ${
      isEnded ? "grayscale-[0.5] opacity-40" : ""
    }`,
    style: {
      left: eventLeft,
      width: eventWidth,
    },
  };

  return (
    <TimelineEventWrapper event={event} commonProps={commonProps}>
      <FloatingTooltip
        content={<TimelineEventTooltip event={event} />}
        preferredPlacement="top"
        anchorMode="cursor"
        wrapperClassName="h-full w-full"
        tooltipClassName="w-56 rounded-md border border-[rgba(255,255,255,0.12)] bg-black/95 p-2 text-center text-[10px] shadow-2xl backdrop-blur-md"
      >
        <TimelineEventContent
          event={event}
          shouldUseStickyImage={shouldUseStickyImage}
          stickyImageRight={stickyImageRight}
          stickyTextOffset={stickyTextOffset}
          stickyTextWidth={stickyTextWidth}
          shouldUseStickyText={shouldUseStickyText}
          isCurrent={isCurrent}
          showLinkBadge={showLinkBadge}
          activeLabel={activeLabel}
          linkLabel={linkLabel}
        />
      </FloatingTooltip>
    </TimelineEventWrapper>
  );
}
