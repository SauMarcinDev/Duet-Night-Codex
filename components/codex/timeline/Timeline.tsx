"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { TimelineEvent, TimelineCategory } from "@/types/timeline";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { formatTimelineDisplayDate, parseTimelineInput } from "@/data/timeline/utils";
import { getIntlLocale, getNestedTranslation } from "@/lib/i18n";

interface TimelineProps {
	events: TimelineEvent[];
	daysToShow?: number;
	compact?: boolean;
}

type TimelineLaneEvent = TimelineEvent & {
	visibleStartDays: number;
	visibleEndDays: number;
	parsedStart: Date;
	parsedEnd: Date;
};

const LANES: TimelineCategory[] = ["Patches", "Banners", "Events", "Progression", "Other"];
const DESKTOP_DAY_WIDTH = 64;
const MOBILE_DAY_WIDTH = 48;
const DESKTOP_LANE_LABEL_WIDTH = 200;
const MOBILE_LANE_LABEL_WIDTH = 94;
const TIMELINE_IMAGE_MAX_WIDTH = 300;
const TIMELINE_IMAGE_FADE_WIDTH = 160;
const TIMELINE_IMAGE_STICKY_FADE_WIDTH = 84;
const TIMELINE_IMAGE_STICKY_THRESHOLD = 600;
const TIMELINE_IMAGE_STICKY_VIEWPORT_GAP = 0;
const TIMELINE_TEXT_STICKY_THRESHOLD = 560;
const TIMELINE_TEXT_STICKY_VIEWPORT_GAP = 8;
const TIMELINE_TEXT_MIN_WIDTH = 140;
const TIMELINE_TEXT_STICKY_MAX_WIDTH = 360;
const MOBILE_TEXT_IMAGE_RESERVE_REDUCTION = 180;
const DAY_MS = 1000 * 60 * 60 * 24;
const MOBILE_BREAKPOINT_QUERY = "(max-width: 767px)";
const TIMELINE_CATEGORY_LABEL_KEYS: Record<TimelineCategory, string> = {
	Patches: "ui.timeline.categories.Patches",
	Banners: "ui.timeline.categories.Banners",
	Events: "ui.timeline.categories.Events",
	Progression: "ui.timeline.categories.Progression",
	Other: "ui.timeline.categories.Other",
};
const TIMELINE_MOBILE_CATEGORY_LABEL_KEYS: Record<TimelineCategory, string> = {
	Patches: "ui.timeline.categoriesCompact.Patches",
	Banners: "ui.timeline.categoriesCompact.Banners",
	Events: "ui.timeline.categoriesCompact.Events",
	Progression: "ui.timeline.categoriesCompact.Progression",
	Other: "ui.timeline.categoriesCompact.Other",
};

function normalizeTimelineImagePath(path?: string): string | undefined {
	if (!path) return undefined;

	const withoutExtension = path.replace(/\.(png|webp|jpe?g|avif)$/i, "");
	if (withoutExtension.startsWith("/")) {
		return withoutExtension;
	}

	return `/timeline/${withoutExtension}`;
}

function toSmartImageBases(path?: string): string[] {
	const normalized = normalizeTimelineImagePath(path);
	return normalized ? [normalized] : [];
}

function getLaneBlockHeight(rowCount: number): number {
	const visibleRows = Math.max(rowCount, 1);
	return 24 + visibleRows * 40 + (visibleRows - 1) * 8;
}

export function Timeline({ events, daysToShow = 31, compact = false }: TimelineProps) {
	const [now, setNow] = useState<Date | null>(null);
	const currentLocale = useCurrentLocale();
	const uiDictionary = useUiDictionary();
	const scrollViewportRef = useRef<HTMLDivElement | null>(null);
	const [scrollViewportWidth, setScrollViewportWidth] = useState(0);
	const scrollAnimationFrameRef = useRef<number | null>(null);
	const scrollTrackingFrameRef = useRef<number | null>(null);
	const lastTrackedScrollLeftRef = useRef(0);
	const stableScrollFramesRef = useRef(0);
	const [isMobileViewport, setIsMobileViewport] = useState(false);
	const dayWidth = isMobileViewport ? MOBILE_DAY_WIDTH : DESKTOP_DAY_WIDTH;
	const laneLabelWidth = isMobileViewport ? MOBILE_LANE_LABEL_WIDTH : DESKTOP_LANE_LABEL_WIDTH;
	const intlLocale = getIntlLocale(currentLocale);

	// Sync time logic similar to CurrentTime but simplified for interval
	useEffect(() => {
		const updateNow = () => setNow(new Date());
		const frameId = window.requestAnimationFrame(updateNow);
		const timer = window.setInterval(updateNow, 60000);
		return () => {
			window.cancelAnimationFrame(frameId);
			window.clearInterval(timer);
		};
	}, []);

	useEffect(() => {
		const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT_QUERY);
		const updateViewportMode = () => setIsMobileViewport(mediaQuery.matches);

		updateViewportMode();

		if (typeof mediaQuery.addEventListener === "function") {
			mediaQuery.addEventListener("change", updateViewportMode);
			return () => mediaQuery.removeEventListener("change", updateViewportMode);
		}

		mediaQuery.addListener(updateViewportMode);
		return () => mediaQuery.removeListener(updateViewportMode);
	}, []);

	useEffect(() => {
		const element = scrollViewportRef.current;
		if (!element) return;

		const updateWidth = () => {
			setScrollViewportWidth(element.clientWidth);
		};
		const updateScrollVariable = () => {
			element.style.setProperty("--timeline-scroll-left", `${element.scrollLeft}px`);
		};

		const stopMobileScrollTracking = () => {
			if (scrollTrackingFrameRef.current !== null) {
				window.cancelAnimationFrame(scrollTrackingFrameRef.current);
				scrollTrackingFrameRef.current = null;
			}
		};

		const trackMobileScroll = () => {
			const currentScrollLeft = element.scrollLeft;
			updateScrollVariable();

			if (Math.abs(currentScrollLeft - lastTrackedScrollLeftRef.current) < 0.5) {
				stableScrollFramesRef.current += 1;
			} else {
				stableScrollFramesRef.current = 0;
			}

			lastTrackedScrollLeftRef.current = currentScrollLeft;

			if (stableScrollFramesRef.current >= 3) {
				scrollTrackingFrameRef.current = null;
				return;
			}

			scrollTrackingFrameRef.current = window.requestAnimationFrame(trackMobileScroll);
		};

		const requestScrollVariableUpdate = () => {
			if (isMobileViewport) {
				updateScrollVariable();
				lastTrackedScrollLeftRef.current = element.scrollLeft;
				stableScrollFramesRef.current = 0;

				if (scrollTrackingFrameRef.current === null) {
					scrollTrackingFrameRef.current = window.requestAnimationFrame(trackMobileScroll);
				}
				return;
			}

			if (scrollAnimationFrameRef.current !== null) return;
			scrollAnimationFrameRef.current = window.requestAnimationFrame(() => {
				updateScrollVariable();
				scrollAnimationFrameRef.current = null;
			});
		};

		updateWidth();
		updateScrollVariable();

		const observer = new ResizeObserver(updateWidth);
		observer.observe(element);
		element.addEventListener("scroll", requestScrollVariableUpdate, { passive: true });

		return () => {
			observer.disconnect();
			element.removeEventListener("scroll", requestScrollVariableUpdate);
			if (scrollAnimationFrameRef.current !== null) {
				window.cancelAnimationFrame(scrollAnimationFrameRef.current);
				scrollAnimationFrameRef.current = null;
			}
			stopMobileScrollTracking();
		};
	}, [isMobileViewport]);

	// Determine the date range (start of current month)
	const currentMonthStart = useMemo(() => {
		const d = new Date();
		d.setDate(1);
		d.setHours(0, 0, 0, 0);
		return d;
	}, []);

	const daysLabels = useMemo(() => {
		return Array.from({ length: daysToShow }).map((_, i) => {
			const d = new Date(currentMonthStart);
			d.setDate(i + 1);
			return {
				day: d.getDate(),
				weekday: d.toLocaleDateString(intlLocale, { weekday: "short" }).toLowerCase(),
				isToday: now ? d.toDateString() === now.toDateString() : false,
			};
		});
	}, [currentMonthStart, daysToShow, intlLocale, now]);

	// Logic to calculate lanes and rows
	const timelineData = useMemo(() => {
		const lanes: Record<TimelineCategory, { rows: TimelineLaneEvent[][] }> = {
			Patches: { rows: [] },
			Banners: { rows: [] },
			Events: { rows: [] },
			Progression: { rows: [] },
			Other: { rows: [] },
		};

		// Sort events by start date
		const sortedEvents = [...events].sort((a, b) =>
			parseTimelineInput(a.startDate, "startOfDay").date.getTime() - parseTimelineInput(b.startDate, "startOfDay").date.getTime()
		);

		sortedEvents.forEach(event => {
			const lane = lanes[event.category];
			const start = parseTimelineInput(event.startDate, "startOfDay").date;
			const end = parseTimelineInput(event.endDate, "endOfDay").date;

			// Calculate exact positions relative to the visible month for precise hand-offs at reset time.
			const diffStart = (start.getTime() - currentMonthStart.getTime()) / DAY_MS;
			const diffEnd = (end.getTime() - currentMonthStart.getTime()) / DAY_MS;

			const visibleStartDays = Math.max(0, diffStart);
			const visibleEndDays = Math.min(daysToShow, diffEnd + 1 / DAY_MS);

			// Skip if totally out of range
			if (visibleEndDays <= 0 || visibleStartDays >= daysToShow) return;

			// Fit into rows
			let placed = false;
			for (const row of lane.rows) {
				const lastEventInRow = row[row.length - 1];
				if (start.getTime() >= lastEventInRow.parsedEnd.getTime()) {
					row.push({ ...event, visibleStartDays, visibleEndDays, parsedStart: start, parsedEnd: end });
					placed = true;
					break;
				}
			}

			if (!placed) {
				lane.rows.push([{ ...event, visibleStartDays, visibleEndDays, parsedStart: start, parsedEnd: end }]);
			}
		});

		return lanes;
	}, [events, currentMonthStart, daysToShow]);

	const nowPosition = useMemo(() => {
		if (!now) return -1000;
		// Calculate precise position including hours/minutes
		const diff = (now.getTime() - currentMonthStart.getTime()) / DAY_MS;
		return diff * dayWidth;
	}, [now, currentMonthStart, dayWidth]);

	const visibleCategories = useMemo(
		() => LANES.filter((category) => !(compact && timelineData[category].rows.length === 0)),
		[compact, timelineData]
	);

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
								style={{ height: getLaneBlockHeight(lane.rows.length), width: laneLabelWidth }}
							>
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
							</div>
						);
					})}
				</div>

				<div ref={scrollViewportRef} className="min-w-0 flex-1 overflow-x-auto custom-scrollbar">
					<div
						className="relative min-w-max pb-4"
						style={{ width: daysToShow * dayWidth }}
					>
						{/* Timeline Header (Days) */}
						<div className="sticky top-0 z-30 flex h-14 border-b border-[rgba(255,255,255,0.1)] bg-[rgba(25,22,45,0.9)] backdrop-blur-xl">
							{daysLabels.map((d, i) => {
								const showMonth = i === 0 || d.day === 1;
								return (
									<div
										key={i}
										className={`relative flex shrink-0 flex-col items-center justify-center border-r border-[rgba(255,255,255,0.05)] text-[9px] uppercase sm:text-[10px] ${d.isToday ? 'bg-[rgba(154,143,208,0.2)] text-white' : 'text-[var(--text-muted)]'}`}
										style={{ width: dayWidth }}
									>
										{showMonth && (
											<span className="absolute -top-3 left-1 text-[7px] font-bold text-[var(--accent-gold)] opacity-80 whitespace-nowrap uppercase tracking-tighter sm:text-[8px]">
												{new Date(currentMonthStart.getTime() + i * DAY_MS).toLocaleDateString(intlLocale, { month: "short" })}
											</span>
										)}
										<span className="opacity-60">{d.weekday}</span>
										<span className={`text-xs font-display leading-none sm:text-sm ${d.isToday ? 'text-[var(--accent-gold)] font-bold' : ''}`}>{d.day}</span>
									</div>
								);
							})}
						</div>

						{/* Current Time Line */}
						<div
							className="pointer-events-none absolute bottom-0 top-0 z-40 w-[2px] bg-[rgba(255,255,255,0.8)] shadow-[0_0_15px_rgba(255,255,255,0.5)]"
							style={{ left: nowPosition }}
						>
							<div className="absolute top-[0px] left-1/2 -translate-x-1/2 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-bold text-[#1a162d] shadow-lg">
								{getNestedTranslation(uiDictionary, "ui.timeline.now", "Now")}
							</div>
						</div>

						{/* Lanes */}
						{visibleCategories.map(category => {
							const lane = timelineData[category];

							return (
								<div key={category} className="group relative border-b border-[rgba(255,255,255,0.05)] last:border-0 transition-colors hover:bg-[rgba(255,255,255,0.02)]">
									{/* Grid Background */}
									<div
										className="pointer-events-none absolute inset-0 z-0"
										style={{
											backgroundImage: `repeating-linear-gradient(to right, transparent 0px, transparent ${dayWidth - 1}px, rgba(255,255,255,0.03) ${dayWidth - 1}px, rgba(255,255,255,0.03) ${dayWidth}px)`,
										}}
									/>

									{/* Rows for events */}
									<div className="flex flex-col gap-2 py-3 pr-4">
										{lane.rows.map((row, rowIdx) => (
											<div key={rowIdx} className="relative h-10 w-full">
													{row.map((event: TimelineLaneEvent) => {
														const isEnded = now ? event.parsedEnd < now : false;
														const isCurrent = now ? now >= event.parsedStart && now <= event.parsedEnd : false;
													const eventLeft = event.visibleStartDays * dayWidth + 4;
													const eventWidth = Math.max((event.visibleEndDays - event.visibleStartDays) * dayWidth - 8, 28);
													const shouldUseStickyImage = Boolean(event.image) && eventWidth > TIMELINE_IMAGE_STICKY_THRESHOLD && scrollViewportWidth > 0;
													const imageVisualWidth = event.image ? Math.min(TIMELINE_IMAGE_MAX_WIDTH, eventWidth) : 0;
													const imageReservedWidth = event.image
														? Math.max(
															imageVisualWidth - (shouldUseStickyImage ? TIMELINE_IMAGE_STICKY_FADE_WIDTH : TIMELINE_IMAGE_FADE_WIDTH),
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
																Math.max(
																	TIMELINE_TEXT_MIN_WIDTH,
																	contentViewportWidth - actionReserve - 48
																)
															)
														)
														: textAvailableWidth;
													const stickyTextOffset = shouldUseStickyText
														? `clamp(0px, calc(var(--timeline-scroll-left, 0px) - ${eventLeft}px + ${TIMELINE_TEXT_STICKY_VIEWPORT_GAP}px), ${Math.max(textAvailableWidth - stickyTextWidth, 0)}px)`
														: "0px";
													const commonProps = {
														className: `absolute top-0 h-full transition-all duration-200 ease-out hover:z-10 hover:-translate-y-0.5 group/event ${isEnded ? 'opacity-40 grayscale-[0.5]' : ''}`,
														style: {
															left: eventLeft,
															width: eventWidth,
														},
													};
													const tooltipContent = (
														<>
															<p className="mb-1 font-bold text-white">
																{event.title}
																{event.titleSuffix}
															</p>
															{(event.subtitle || event.subtitleSuffix) && (
																<p className="mb-1 text-[var(--accent-gold)] uppercase tracking-wider">
																	{event.subtitle}
																	{event.subtitleSuffix && (
																		<span style={{ color: event.subtitleSuffixColor }}>
																			{event.subtitleSuffix}
																		</span>
																	)}
																</p>
															)}
															<p className="text-[var(--text-muted)]">
																{formatTimelineDisplayDate(event.startDate, "startOfDay")} - {formatTimelineDisplayDate(event.endDate, "endOfDay")}
															</p>
															{event.description && (
																<p className="mt-1 text-[rgba(255,255,255,0.72)]">
																	{event.description}
																</p>
															)}
														</>
													);

													const content = (
														<>
															<div
																className="absolute inset-0 z-0 rounded-lg border shadow-lg"
																style={{
																	backgroundColor: event.color ? `${event.color}33` : "rgba(154,143,208,0.2)",
																	borderColor: event.color || "rgba(154,143,208,0.4)",
																}}
															/>

															<div className="absolute inset-0 z-[1] overflow-hidden rounded-lg pointer-events-none">
																{event.image && (
																	<div className="absolute inset-0 overflow-hidden">
																		<div
																			className={shouldUseStickyImage ? "absolute inset-y-0" : "ml-auto h-full w-full"}
																			style={{
																				right: shouldUseStickyImage ? stickyImageRight : undefined,
																				width: shouldUseStickyImage ? TIMELINE_IMAGE_MAX_WIDTH : undefined,
																				maxWidth: TIMELINE_IMAGE_MAX_WIDTH,
																				maskImage: `linear-gradient(to right, transparent 0px, black ${shouldUseStickyImage ? TIMELINE_IMAGE_STICKY_FADE_WIDTH : TIMELINE_IMAGE_FADE_WIDTH}px, black 100%)`,
																				WebkitMaskImage: `linear-gradient(to right, transparent 0px, black ${shouldUseStickyImage ? TIMELINE_IMAGE_STICKY_FADE_WIDTH : TIMELINE_IMAGE_FADE_WIDTH}px, black 100%)`,
																				willChange: shouldUseStickyImage ? "right" : undefined,
																			}}
																		>
																			<SmartImage
																				bases={toSmartImageBases(event.image)}
																				alt=""
																				width={512}
																				height={128}
																				className="h-full w-full object-cover object-right opacity-40 mix-blend-overlay transition-opacity group-hover/event:opacity-60"
																			/>
																		</div>
																	</div>
																)}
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
																			<span className="text-xs font-bold leading-[1.25] text-white truncate">
																				{event.title}
																				{event.titleSuffix}
																			</span>
																			{(event.subtitle || event.subtitleSuffix) && (
																				<span className="text-[9px] uppercase leading-[1.25] tracking-wider text-[rgba(255,255,255,0.6)] truncate">
																					{event.subtitle}
																					{event.subtitleSuffix && (
																						<span style={{ color: event.subtitleSuffixColor }}>
																							{event.subtitleSuffix}
																						</span>
																					)}
																				</span>
																			)}
																		</div>

																		<div className="absolute right-3 top-1/2 z-20 flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap">
																			{showLinkBadge && (
																				<span className="shrink-0 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.08)] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white/80">
																					{getNestedTranslation(uiDictionary, "ui.timeline.link", "Link")}
																				</span>
																			)}
																			{isCurrent && (
																				<div className="flex h-5 shrink-0 items-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.15)] px-2 text-[8px] font-bold text-[var(--accent-gold)] backdrop-blur-md">
																					{getNestedTranslation(uiDictionary, "ui.timeline.active", "Active")}
																				</div>
																			)}
																		</div>
																	</>
																) : (
																	<div className="flex h-full items-center justify-between gap-2">
																		<div className="min-w-0 flex-1 pr-2">
																			<div className="flex flex-col gap-px truncate">
																				<span className="text-xs font-bold leading-[1.25] text-white truncate">
																					{event.title}
																					{event.titleSuffix}
																				</span>
																				{(event.subtitle || event.subtitleSuffix) && (
																					<span className="text-[9px] uppercase leading-[1.25] tracking-wider text-[rgba(255,255,255,0.6)] truncate">
																						{event.subtitle}
																						{event.subtitleSuffix && (
																							<span style={{ color: event.subtitleSuffixColor }}>
																								{event.subtitleSuffix}
																							</span>
																						)}
																					</span>
																				)}
																			</div>
																		</div>

																		<div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
																			{showLinkBadge && (
																				<span className="rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.08)] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white/80">
																					{getNestedTranslation(uiDictionary, "ui.timeline.link", "Link")}
																				</span>
																			)}
																			{isCurrent && (
																				<div className="flex h-5 items-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.15)] px-2 text-[8px] font-bold text-[var(--accent-gold)] backdrop-blur-md">
																					{getNestedTranslation(uiDictionary, "ui.timeline.active", "Active")}
																				</div>
																			)}
																		</div>
																	</div>
																)}
															</div>

														</>
													);

													return (
														event.link ? (
															<a
																key={event.id}
																href={event.link}
																{...commonProps}
															>
																<FloatingTooltip
																	content={tooltipContent}
																	preferredPlacement="top"
																	anchorMode="cursor"
																	wrapperClassName="h-full w-full"
																	tooltipClassName="w-56 rounded-md border border-[rgba(255,255,255,0.12)] bg-black/95 p-2 text-center text-[10px] shadow-2xl backdrop-blur-md"
																>
																	{content}
																</FloatingTooltip>
															</a>
														) : (
															<div key={event.id} {...commonProps}>
																<FloatingTooltip
																	content={tooltipContent}
																	preferredPlacement="top"
																	anchorMode="cursor"
																	wrapperClassName="h-full w-full"
																	tooltipClassName="w-56 rounded-md border border-[rgba(255,255,255,0.12)] bg-black/95 p-2 text-center text-[10px] shadow-2xl backdrop-blur-md"
																>
																	{content}
																</FloatingTooltip>
															</div>
														)
													);
												})}
											</div>
										))}
										{lane.rows.length === 0 && (
											<div className="flex h-10 items-center pl-4 text-[10px] italic text-[var(--text-muted)] opacity-30">
												{(
													getNestedTranslation(uiDictionary, "ui.timeline.emptyLane", "No active {category}")
													|| "No active {category}"
												).replace(
													"{category}",
													(
														getNestedTranslation(
															uiDictionary,
															TIMELINE_CATEGORY_LABEL_KEYS[category],
															category
														)
														|| category
													).toLowerCase()
												)}
											</div>
										)}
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
