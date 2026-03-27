"use client";

import { useEffect, useMemo, useState } from "react";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { formatTimelineDisplayDate, parseTimelineInput } from "@/data/timeline/utils";
import { getNestedTranslation } from "@/lib/i18n";
import { TimelineEvent } from "@/types/timeline";

type NoticeTab = "Banners" | "Events" | "Patches" | "Progression" | "Other";

const TABS: NoticeTab[] = ["Banners", "Events", "Patches", "Progression", "Other"];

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

interface HomeNoticesProps {
	events: TimelineEvent[];
}

type RelativeUnitLabels = {
	day: string;
	hour: string;
	minute: string;
};

function formatNoticeDuration(
	totalMs: number,
	units: RelativeUnitLabels,
	options?: {
		includeMinutes?: boolean;
	}
): string {
	const safeMs = Math.max(0, totalMs);
	if (safeMs <= 0) {
		return `0${units.minute}`;
	}

	const totalMinutes = Math.max(1, Math.ceil(safeMs / 60_000));
	const days = Math.floor(totalMinutes / (24 * 60));
	const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
	const minutes = totalMinutes % 60;
	const parts: string[] = [];
	const includeMinutes = options?.includeMinutes ?? true;

	if (days > 0) parts.push(`${days}${units.day}`);
	if (hours > 0) parts.push(`${hours}${units.hour}`);
	if (includeMinutes && (minutes > 0 || parts.length === 0)) parts.push(`${minutes}${units.minute}`);
	if (!includeMinutes && parts.length === 0) parts.push(`0${units.hour}`);

	return parts.join(" ");
}

function injectDuration(template: string, duration: string): string {
	return template.replace("{duration}", duration);
}

export function HomeNotices({ events }: HomeNoticesProps) {
	const [activeTab, setActiveTab] = useState<NoticeTab>("Banners");
	const [nowMs, setNowMs] = useState(() => Date.now());
	const uiDictionary = useUiDictionary();
	const now = useMemo(() => new Date(nowMs), [nowMs]);

	useEffect(() => {
		const updateNow = () => setNowMs(Date.now());
		updateNow();

		const intervalId = window.setInterval(updateNow, 60_000);
		return () => window.clearInterval(intervalId);
	}, []);

	const relativeUnits = useMemo<RelativeUnitLabels>(() => ({
		day: getNestedTranslation(uiDictionary, "ui.home.notices.relative.units.day", "d") || "d",
		hour: getNestedTranslation(uiDictionary, "ui.home.notices.relative.units.hour", "h") || "h",
		minute: getNestedTranslation(uiDictionary, "ui.home.notices.relative.units.minute", "m") || "m",
	}), [uiDictionary]);

	const relativeTemplates = useMemo(() => ({
		left: getNestedTranslation(uiDictionary, "ui.home.notices.relative.left", "{duration} left") || "{duration} left",
		ago: getNestedTranslation(uiDictionary, "ui.home.notices.relative.ago", "{duration} ago") || "{duration} ago",
		in: getNestedTranslation(uiDictionary, "ui.home.notices.relative.in", "in {duration}") || "in {duration}",
	}), [uiDictionary]);

	const filteredNotices = useMemo(() => {
		const noticesForTab = events
			.filter((event) => event.category === activeTab)
			.map((event) => ({
				event,
				parsedStart: parseTimelineInput(event.startDate, "startOfDay").date,
				parsedEnd: parseTimelineInput(event.endDate, "endOfDay").date,
			}));
		const upcomingNoticesByNearest = noticesForTab
			.filter(({ parsedStart }) => parsedStart.getTime() > now.getTime())
			.sort((a, b) => a.parsedStart.getTime() - b.parsedStart.getTime());
		const currentNotices = noticesForTab
			.filter(({ parsedStart, parsedEnd }) => parsedStart.getTime() <= now.getTime() && parsedEnd.getTime() >= now.getTime())
			.sort((a, b) => b.parsedStart.getTime() - a.parsedStart.getTime());
		const pastNotices = noticesForTab
			.filter(({ parsedEnd }) => parsedEnd.getTime() < now.getTime())
			.sort((a, b) => b.parsedStart.getTime() - a.parsedStart.getTime());

		const selectedUpcoming = [...upcomingNoticesByNearest.slice(0, 3)]
			.sort((a, b) => b.parsedStart.getTime() - a.parsedStart.getTime());
		const selectedCurrent = currentNotices.slice(0, 2);
		const selectedPast = pastNotices.slice(0, 2);
		const selectedIds = new Set([
			...selectedUpcoming.map(({ event }) => event.id),
			...selectedCurrent.map(({ event }) => event.id),
			...selectedPast.map(({ event }) => event.id),
		]);

		const remainingUpcoming = upcomingNoticesByNearest
			.filter(({ event }) => !selectedIds.has(event.id))
			.sort((a, b) => b.parsedStart.getTime() - a.parsedStart.getTime());
		const remainingCurrent = currentNotices.filter(({ event }) => !selectedIds.has(event.id));
		const remainingPast = pastNotices.filter(({ event }) => !selectedIds.has(event.id));

		const combined = [...selectedUpcoming, ...selectedCurrent, ...selectedPast];
		const fillers = [...remainingUpcoming, ...remainingCurrent, ...remainingPast];

		return [...combined, ...fillers]
			.slice(0, 5)
			.map(({ event }) => event);
		}, [activeTab, events, nowMs]);

	return (
		<div>
			<h2 className="heading-bar mb-4 text-xl">
				{getNestedTranslation(uiDictionary, "ui.home.notices.heading", "Notices")}
			</h2>

			<div className="mb-3 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap">
				{TABS.map((tab) => (
					<button
						key={tab}
						onClick={() => setActiveTab(tab)}
						className={`tab-pill min-w-0 px-2.5 text-[11px] sm:text-[13px] ${activeTab === tab ? "active" : ""}`}
					>
						<span className="hidden sm:inline">
							{getNestedTranslation(uiDictionary, `ui.home.notices.tabs.${tab}`, tab)}
						</span>
						<span className="sm:hidden">
							{getNestedTranslation(uiDictionary, `ui.timeline.categoriesCompact.${tab}`, tab)}
						</span>
					</button>
				))}
			</div>

			<div className="min-h-[140px] space-y-2">
				{filteredNotices.map((notice, i) => {
					const parsedStart = parseTimelineInput(notice.startDate, "startOfDay").date;
					const parsedEnd = parseTimelineInput(notice.endDate, "endOfDay").date;
					const isPast = parsedEnd.getTime() < now.getTime();
						const isCurrent = parsedStart.getTime() <= now.getTime() && parsedEnd.getTime() >= now.getTime();
						const relativeText = isPast
							? injectDuration(
								relativeTemplates.ago,
								formatNoticeDuration(now.getTime() - parsedEnd.getTime(), relativeUnits, { includeMinutes: false })
							)
							: isCurrent
								? injectDuration(
									relativeTemplates.left,
									formatNoticeDuration(parsedEnd.getTime() - now.getTime(), relativeUnits)
								)
								: injectDuration(
									relativeTemplates.in,
									formatNoticeDuration(parsedStart.getTime() - now.getTime(), relativeUnits)
								);
						const statusLabel = isPast
							? getNestedTranslation(uiDictionary, "ui.home.notices.status.past", "Past")
							: isCurrent
							? getNestedTranslation(uiDictionary, "ui.home.notices.status.current", "Current")
							: getNestedTranslation(uiDictionary, "ui.home.notices.status.upcoming", "Upcoming");
						const statusClasses = isPast
							? "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)] text-[rgba(255,255,255,0.55)]"
							: isCurrent
								? "border-[rgba(240,201,109,0.28)] bg-[rgba(240,201,109,0.12)] text-[var(--accent-gold)]"
								: "border-[rgba(123,200,255,0.24)] bg-[rgba(123,200,255,0.1)] text-[#9edbff]";
						const relativeClasses = isPast
							? "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)] text-[rgba(255,255,255,0.62)]"
							: isCurrent
								? "border-[rgba(240,201,109,0.24)] bg-[rgba(240,201,109,0.09)] text-[var(--accent-gold)]"
								: "border-[rgba(123,200,255,0.2)] bg-[rgba(123,200,255,0.08)] text-[#9edbff]";
						const cardClasses = isPast
							? "border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] opacity-75"
							: isCurrent
							? "border-[rgba(240,201,109,0.18)] bg-[rgba(255,255,255,0.04)]"
							: "border-[rgba(123,200,255,0.14)] bg-[rgba(255,255,255,0.035)]";
					const hasImage = Boolean(notice.image);

					return (
						<div
							key={notice.id}
							className={`group fade-in relative cursor-pointer overflow-hidden rounded-xl border px-3 py-2.5 transition-all duration-200 hover:translate-x-1 hover:border-[rgba(255,255,255,0.14)] hover:bg-[rgba(255,255,255,0.07)] sm:px-3 sm:py-2 ${cardClasses}`}
							style={{ animationDelay: `${i * 40}ms` }}
						>
							{hasImage && (
								<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
									<div
										className="absolute inset-y-0 right-0 w-[54%] max-w-[190px] sm:max-w-[240px]"
										style={{
											maskImage:
												"linear-gradient(to right, transparent 0px, black 88px, black 100%)",
											WebkitMaskImage:
												"linear-gradient(to right, transparent 0px, black 88px, black 100%)",
										}}
									>
										<SmartImage
											bases={toSmartImageBases(notice.image)}
											alt=""
											formats={["webp"]}
											width={320}
											height={160}
											className="h-full w-full object-cover object-right opacity-50 mix-blend-overlay transition-opacity duration-200 group-hover:opacity-75"
										/>
									</div>
									<div
										className="absolute inset-0"
										style={{
											background:
												"linear-gradient(to right, rgba(34,28,56,0) 0%, rgba(34,28,56,0.02) 48%, rgba(34,28,56,0.12) 66%, rgba(34,28,56,0.26) 82%, rgba(34,28,56,0.42) 100%)",
										}}
									/>
								</div>
							)}
							<div className={`relative z-10 ${hasImage ? "pr-12 sm:pr-24" : ""}`}>
								<div className="flex min-w-0 items-start gap-2">
									<span className={`inline-flex shrink-0 items-center rounded-full border px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.18em] ${statusClasses}`}>
										{statusLabel}
									</span>
									<div className="min-w-0 flex-1">
										<span className="line-clamp-2 block min-w-0 text-[13px] font-semibold leading-snug text-white transition-colors group-hover:text-[var(--accent-gold)] sm:text-sm">
											{notice.title}
											{notice.titleSuffix}
										</span>
										{(notice.subtitle || notice.subtitleSuffix) && (
											<span className="mt-1 block min-w-0 text-[8px] font-bold uppercase tracking-[0.14em] text-[var(--accent-gold)] opacity-60 sm:tracking-widest">
												{notice.subtitle}
												{notice.subtitleSuffix && (
													<span style={{ color: notice.subtitleSuffixColor }}>
														{notice.subtitleSuffix}
													</span>
												)}
											</span>
										)}
									</div>
								</div>
									<div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.12em] text-[var(--text-faint)]">
										<span>
										{formatTimelineDisplayDate(notice.startDate, "startOfDay")}
										{notice.endDate !== notice.startDate
											? ` - ${formatTimelineDisplayDate(notice.endDate, "endOfDay")}`
											: ""}
										</span>
										<span className={`inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-semibold normal-case tracking-[0.04em] ${relativeClasses}`}>
											{relativeText}
										</span>
									</div>
								</div>
							</div>
					);
				})}

				{filteredNotices.length === 0 && (
					<p className="pt-2 text-sm italic text-[var(--text-faint)]">
						{(
							getNestedTranslation(uiDictionary, "ui.home.notices.empty", "No active {tab} at this time.")
							|| "No active {tab} at this time."
						).replace(
							"{tab}",
							(getNestedTranslation(uiDictionary, `ui.home.notices.tabs.${activeTab}`, activeTab) || activeTab).toLowerCase()
						)}
					</p>
				)}
			</div>
		</div>
	);
}
