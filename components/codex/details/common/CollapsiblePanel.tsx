"use client";

import { useEffect, useState } from "react";

const MinimizeIcon = ({ className }: { className?: string }) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
		<polyline points="4 14 10 14 10 20"></polyline>
		<polyline points="20 10 14 10 14 4"></polyline>
		<line x1="14" y1="10" x2="21" y2="3"></line>
		<line x1="3" y1="21" x2="10" y2="14"></line>
	</svg>
);

const MaximizeIcon = ({ className }: { className?: string }) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
		<polyline points="15 3 21 3 21 9"></polyline>
		<polyline points="9 21 3 21 3 15"></polyline>
		<line x1="21" y1="3" x2="14" y2="10"></line>
		<line x1="3" y1="21" x2="10" y2="14"></line>
	</svg>
);

export function CollapsiblePanel({
	children,
	title,
	className = "",
}: {
	children: React.ReactNode;
	title: string;
	className?: string;
}) {
	const [isMinimized, setIsMinimized] = useState(false);
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(max-width: 639px)");
		const updateIsMobile = () => {
			const nextIsMobile = mediaQuery.matches;
			setIsMobile(nextIsMobile);
			if (nextIsMobile) {
				setIsMinimized(false);
			}
		};

		updateIsMobile();
		mediaQuery.addEventListener("change", updateIsMobile);

		return () => {
			mediaQuery.removeEventListener("change", updateIsMobile);
		};
	}, []);

	if (!isMobile && isMinimized) {
		return (
			<div className={`flex flex-col items-start ${className}`}>
				<button
					onClick={() => setIsMinimized(false)}
					className="flex items-center gap-3 rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(30,25,50,0.85)] px-4 py-2 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-105 hover:bg-[rgba(255,255,255,0.08)] hover:border-[var(--accent-gold)] group"
					title={`Expand ${title}`}
				>
					<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(255,255,255,0.1)] group-hover:bg-[var(--accent-gold)] group-hover:text-black transition-colors text-white">
						<MaximizeIcon className="h-4 w-4" />
					</div>
					<span className="font-bold text-sm uppercase tracking-wider text-[rgba(255,255,255,0.8)] group-hover:text-white transition-colors">
						{title}
					</span>
				</button>
			</div>
		);
	}

	return (
		<div className={`relative group/panel w-full ${className}`}>
			{!isMobile && (
				<button
					onClick={() => setIsMinimized(true)}
					className="absolute -top-3 -right-3 z-[100] flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(25,18,45,0.95)] text-[rgba(255,255,255,0.8)] shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] opacity-0 group-hover/panel:opacity-100 pointer-events-none group-hover/panel:pointer-events-auto"
					title={`Minimize ${title}`}
				>
					<MinimizeIcon className="h-4 w-4" />
				</button>
			)}
			{children}
		</div>
	);
}
