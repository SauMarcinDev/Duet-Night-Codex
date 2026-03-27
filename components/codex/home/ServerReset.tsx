"use client";

import { useEffect, useMemo, useState } from "react";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { getNestedTranslation } from "@/lib/i18n";

type Region = "Asia" | "Europe" | "America";

interface ResetConfig {
	offset: number;
	resetHour: number;
}

const REGION_CONFIGS: Record<Region, ResetConfig> = {
	Asia: { offset: 8, resetHour: 4 },
	Europe: { offset: 1, resetHour: 4 },
	America: { offset: -5, resetHour: 4 },
};

const REGIONS = Object.keys(REGION_CONFIGS) as Region[];

function calcTimeLeft(now: Date, config: ResetConfig): string {
	const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
	const regionTime = new Date(utcMs + 3_600_000 * config.offset);

	const nextReset = new Date(regionTime);
	nextReset.setHours(config.resetHour, 0, 0, 0);
	if (regionTime >= nextReset) nextReset.setDate(nextReset.getDate() + 1);

	const diff = nextReset.getTime() - regionTime.getTime();
	const h = Math.floor(diff / 3_600_000);
	const m = Math.floor((diff % 3_600_000) / 60_000);
	const s = Math.floor((diff % 60_000) / 1_000);
	return `${h.toString().padStart(2, "0")}h ${m.toString().padStart(2, "0")}m ${s.toString().padStart(2, "0")}s`;
}

export function ServerReset({ compact = false }: { compact?: boolean }) {
	const [activeRegion, setActiveRegion] = useState<Region>("Asia");
	const [serverOffset, setServerOffset] = useState(0);
	const [nowMs, setNowMs] = useState<number | null>(null);
  const uiDictionary = useUiDictionary();

	useEffect(() => {
		(async () => {
			try {
				const res = await fetch(
					"https://timeapi.io/api/Time/current/zone?timeZone=UTC",
					{ cache: "no-store" }
				);
				if (res.ok) {
					const data = await res.json();
					setServerOffset(new Date(data.dateTime).getTime() - Date.now());
				}
			} catch {
				// Silently fall back to local clock.
			}
		})();
	}, []);

	useEffect(() => {
		setNowMs(Date.now());
		const id = setInterval(() => {
			setNowMs(Date.now());
		}, 1000);
		return () => clearInterval(id);
	}, []);

	const countdownText = useMemo(() => {
		if (nowMs === null) {
			return "--h --m --s";
		}
		return calcTimeLeft(new Date(nowMs + serverOffset), REGION_CONFIGS[activeRegion]);
	}, [activeRegion, nowMs, serverOffset]);
  const localizedRegion = getNestedTranslation(uiDictionary, `ui.home.serverReset.regions.${activeRegion}`, activeRegion) || activeRegion;

	return (
		<div
			className={
				compact
					? "mt-3 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-3 shadow-inner"
					: ""
			}
		>
			<div className={compact ? "mb-2.5 flex items-center justify-between gap-3" : "mb-4"}>
				<h2 className={compact ? "heading-bar text-sm" : "heading-bar text-xl"}>
          {getNestedTranslation(uiDictionary, "ui.home.serverReset.heading", "Server Reset")}
        </h2>
				{compact && (
					<span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--text-faint)]">
						{getNestedTranslation(uiDictionary, "ui.home.serverReset.dailyCycle", "Daily cycle")}
					</span>
				)}
			</div>

			<div className={compact ? "mb-3 flex gap-1.5" : "mb-4 flex gap-1.5"}>
				{REGIONS.map((region) => (
					<button
						key={region}
						type="button"
						onClick={() => setActiveRegion(region)}
						className={`tab-pill flex-1 text-center ${activeRegion === region ? "active" : ""} ${compact ? "px-2 py-1 text-[11px]" : ""}`}
					>
						{getNestedTranslation(uiDictionary, `ui.home.serverReset.regions.${region}`, region)}
					</button>
				))}
			</div>

			<div
				className={`flex flex-col items-center justify-center rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.2)] shadow-inner ${compact ? "px-3 py-3.5" : "px-4 py-5"}`}
			>
				<p
					className={`min-h-[1.2em] font-display font-bold tabular-nums tracking-tight gradient-text-gold text-glow-gold ${compact ? "text-3xl md:text-4xl" : "text-5xl"}`}
				>
					{countdownText}
				</p>
				<p
					className={`font-semibold uppercase tracking-widest text-[var(--text-faint)] ${compact ? "mt-1 text-[9px]" : "mt-1.5 text-[10px]"}`}
				>
					{(
            getNestedTranslation(uiDictionary, "ui.home.serverReset.countdownLabel", "until {region} daily reset")
            || "until {region} daily reset"
          ).replace("{region}", localizedRegion)}
				</p>
			</div>
		</div>
	);
}
