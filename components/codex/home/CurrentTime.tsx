"use client";

import { useState, useEffect } from "react";

export function CurrentTime() {
	const [time, setTime] = useState("");
	const [offset, setOffset] = useState(0);

	// One-shot time sync
	useEffect(() => {
		(async () => {
			try {
				const res = await fetch(
					"https://timeapi.io/api/Time/current/zone?timeZone=UTC",
					{ cache: "no-store" }
				);
				if (res.ok) {
					const data = await res.json();
					setOffset(new Date(data.dateTime).getTime() - Date.now());
				}
			} catch {
				// Fall back to local clock silently
			}
		})();
	}, []);

	useEffect(() => {
		const update = () => setTime(new Date(Date.now() + offset).toLocaleTimeString());
		update();
		const id = setInterval(update, 1000);
		return () => clearInterval(id);
	}, [offset]);

	return (
		<div className="mt-4 flex items-center justify-between gap-4 rounded-xl
      border border-[rgba(168,100,220,0.3)] bg-[rgba(168,100,220,0.10)]
      px-4 py-3 transition-colors hover:bg-[rgba(168,100,220,0.15)]">
			<p className="text-sm text-[var(--text-muted)] leading-snug max-w-[60%]">
				Welcome, traveler. Explore character kits, weapons, timelines, and growth tools.
			</p>
			<div className="hidden md:flex flex-col items-end shrink-0">
				<span className="font-mono text-xl font-bold text-[var(--accent-purple)]
          drop-shadow-[0_0_10px_rgba(184,85,224,0.5)]">
					{time || "──:──:──"}
				</span>
				<span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-faint)] mt-0.5">
					Synced UTC
				</span>
			</div>
		</div>
	);
}
