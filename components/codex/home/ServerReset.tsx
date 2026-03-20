"use client";

import { useState, useEffect, useCallback } from "react";

type Region = "Asia" | "Europe" | "America";

interface ResetConfig {
	offset: number;    // UTC offset in hours
	resetHour: number; // Hour of daily reset (0-23, server-local)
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

export function ServerReset() {
	const [activeRegion, setActiveRegion] = useState<Region>("Asia");
	const [timeLeft, setTimeLeft] = useState("");
	const [serverOffset, setServerOffset] = useState(0);

	// Sync once with time API to correct system clock drift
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
				// Silently fall back to local clock
			}
		})();
	}, []);

	const tick = useCallback(() => {
		const now = new Date(Date.now() + serverOffset);
		setTimeLeft(calcTimeLeft(now, REGION_CONFIGS[activeRegion]));
	}, [activeRegion, serverOffset]);

	useEffect(() => {
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	}, [tick]);

	return (
		<div>
			<h2 className="heading-bar text-xl mb-4">Server Reset</h2>

			{/* Region tabs */}
			<div className="flex gap-1.5 mb-4">
				{REGIONS.map((region) => (
					<button
						key={region}
						onClick={() => setActiveRegion(region)}
						className={`tab-pill flex-1 text-center ${activeRegion === region ? "active" : ""}`}
					>
						{region}
					</button>
				))}
			</div>

			{/* Countdown */}
			<div className="flex flex-col items-center justify-center rounded-xl
        border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.2)]
        py-5 px-4 shadow-inner">
				<p className="font-display text-5xl font-bold tabular-nums tracking-tight
          gradient-text-gold text-glow-gold min-h-[1.2em]">
					{timeLeft || "──:──:──"}
				</p>
				<p className="mt-1.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-faint)]">
					until {activeRegion} daily reset
				</p>
			</div>
		</div>
	);
}
