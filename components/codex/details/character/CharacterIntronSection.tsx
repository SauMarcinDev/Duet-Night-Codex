import { CHARACTER_INTRON_LEVELS, Character, Intron } from "@/types";
import { CollapsiblePanel } from "@/components/codex/details/common/CollapsiblePanel";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { SmartImage } from "@/components/codex/media/SmartImage";

type Translator = (key: string, params?: Record<string, string | number>) => string | null;
type CharacterIntronEntry = {
	level: (typeof CHARACTER_INTRON_LEVELS)[number];
	intron: Intron;
};

export function CharacterIntronSection({
	character,
	t,
}: {
	character: Character;
	t: Translator;
}) {
	const introns = CHARACTER_INTRON_LEVELS
		.map<CharacterIntronEntry | null>(level => {
			const intron = character.introns[level];
			return intron ? { level, intron } : null;
	})
		.filter((item): item is CharacterIntronEntry => item !== null);

	if (introns.length === 0) return null;

	return (
		<>
			<CollapsiblePanel title={t("ui.characterDetail.panels.introns") || "Introns"} className="relative z-10 mt-8 w-full">
				<div className="rounded-xl border border-[var(--panel-border)] bg-[rgba(25,18,45,0.75)] p-5 backdrop-blur-md">
					<h2 className="heading-bar text-2xl mb-4">
	          {t("ui.characterDetail.panels.introns") || "Introns"}
	        </h2>
						<div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
							{introns.map(({ level, intron }) => {
								const isIntronSeven = level === 7;
								const params: Record<string, string | number> = {};
								const resolveLocalizable = (val: any): string => {
									if (!val) return "";
									if (Array.isArray(val)) return val.map(v => t(v) || v).join("");
									return t(val) || val || "";
								};

								const normalizeValues = (input: any): any[] => {
									if (input === undefined || input === null) return [];
									return Array.isArray(input) ? input : [input];
								};

								const valueEntries = normalizeValues(intron.values);
								valueEntries.forEach((entry, idx) => {
									const isObject = typeof entry === "object" && entry !== null;
									const val = isObject ? entry.value : (entry as number);
									
									// Resolve isPercentage
									let isPct = false;
									if (isObject && entry.isPercentage !== undefined) {
										isPct = entry.isPercentage;
									} else if (Array.isArray(intron.isPercentage)) {
										isPct = !!intron.isPercentage[idx];
									} else {
										isPct = !!intron.isPercentage;
									}

									// Resolve suffix
									let suffixStr = "";
									if (isObject && entry.suffix) {
										suffixStr = resolveLocalizable(entry.suffix);
									} else if (intron.suffix) {
										if (typeof intron.suffix === "object" && !Array.isArray(intron.suffix)) {
											const mapped = (intron.suffix as Record<number, any>)[idx];
											if (mapped) suffixStr = resolveLocalizable(mapped);
										} else if (Array.isArray(intron.suffix) && Array.isArray(intron.values) && intron.suffix.length === intron.values.length) {
											suffixStr = resolveLocalizable(intron.suffix[idx]);
										} else {
											suffixStr = resolveLocalizable(intron.suffix);
										}
									}

									let formatted = isPct ? `${val}%` : val.toString();
									if (suffixStr) {
										formatted = `${formatted}${suffixStr}`;
									}
									params[idx.toString()] = formatted;
								});

								const intronDescriptionKey = String(intron.description);
								const rawDescription =
									intronDescriptionKey.trim().length === 0 && level === 7
										? t("ui.characterDetail.introns.soon") || "Soon"
										: t(intronDescriptionKey, params) || intronDescriptionKey;

								return (
									<div
										key={level}
										className={`group relative flex flex-col items-start gap-4 overflow-hidden rounded-xl border p-4 transition-all shadow-inner ${
											isIntronSeven
												? "intron-seven-card"
												: "border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.2)] hover:bg-[rgba(255,255,255,0.04)] hover:border-[rgba(255,255,255,0.15)]"
										}`}
									>
										{isIntronSeven ? (
											<div className="pointer-events-none absolute inset-0 overflow-hidden">
												<div className="absolute -left-8 top-10 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(255,144,116,0.18)_0%,transparent_74%)] blur-2xl" />
												<div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,166,128,0.52),transparent)]" />
												<div className="intron-seven-sheen" />
												<span className="intron-seven-spark left-[18%] top-[78%]" />
												<span className="intron-seven-spark intron-seven-spark-delay-1 left-[74%] top-[76%]" />
											</div>
										) : null}
										<div className="relative z-10 flex w-full items-center gap-3 border-b border-[rgba(255,255,255,0.05)] pb-3">
											<div
												className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border ${
													isIntronSeven
														? "intron-seven-icon"
														: "border-[var(--accent-gold)] bg-[rgba(184,158,103,0.15)] shadow-[0_0_10px_rgba(184,158,103,0.2)]"
												}`}
											>
												{isIntronSeven ? (
													<>
														<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,204,170,0.34)_0%,rgba(255,132,108,0.10)_48%,transparent_76%)]" />
														<div className="intron-seven-ring" />
													</>
												) : null}
													<SmartImage
														bases={[`/common/intron/IntronNum_${level}`]}
													alt={`Intron Level ${level}`}
												width={40}
												height={40}
												formats={["svg"]}
														className="object-contain p-1"
												/>
											</div>
											<h3
												className={`text-md font-bold uppercase tracking-wider ${isIntronSeven ? "intron-seven-title" : "text-white"}`}
											>
												{t(`introns.iLvl${level}.name`) ||
													t(`ui.characterDetail.introns.levels.${level}`) ||
													(t("ui.characterDetail.introns.level") || "Intron Level {level}")
														.replace("{level}", String(level))}
											</h3>
										</div>
										<div className="relative z-10 pt-1 text-sm leading-relaxed text-[rgba(255,255,255,0.75)]">
											<FormattedText text={rawDescription} />
										</div>
									</div>
							);
						})}
					</div>
				</div>
			</CollapsiblePanel>
			<style jsx>{`
				.intron-seven-card {
					background: linear-gradient(160deg, rgba(63, 28, 32, 0.96) 0%, rgba(48, 20, 26, 0.95) 45%, rgba(22, 10, 16, 0.98) 100%);
					border-color: rgba(255, 140, 104, 0.36);
					box-shadow: inset 0 1px 0 rgba(255, 214, 194, 0.06), inset 0 0 0 1px rgba(255, 126, 92, 0.04);
					transition:
						box-shadow 220ms var(--ease-smooth),
						border-color 220ms var(--ease-smooth),
						background 220ms var(--ease-smooth);
				}

				.intron-seven-card:hover {
					border-color: rgba(255, 178, 142, 0.58);
					background: linear-gradient(160deg, rgba(74, 34, 38, 0.98) 0%, rgba(56, 24, 30, 0.96) 45%, rgba(28, 14, 20, 0.99) 100%);
					box-shadow:
						inset 0 1px 0 rgba(255, 226, 206, 0.10),
						inset 0 0 0 1px rgba(255, 144, 108, 0.08);
				}

				.intron-seven-icon {
					border-color: rgba(255, 165, 132, 0.62);
					background: linear-gradient(180deg, rgba(84, 34, 30, 0.92) 0%, rgba(55, 22, 20, 0.96) 100%);
					box-shadow: inset 0 0 14px rgba(255, 214, 180, 0.06);
					transition:
						border-color 220ms var(--ease-smooth),
						background 220ms var(--ease-smooth),
						box-shadow 220ms var(--ease-smooth);
				}

				.intron-seven-card:hover .intron-seven-icon {
					border-color: rgba(255, 188, 154, 0.74);
					background: linear-gradient(180deg, rgba(92, 40, 36, 0.94) 0%, rgba(62, 26, 24, 0.97) 100%);
					box-shadow:
						inset 0 0 16px rgba(255, 220, 192, 0.09),
						0 0 0 1px rgba(255, 176, 136, 0.08);
				}

				.intron-seven-title {
					background: linear-gradient(135deg, #ffe0b9 0%, #ffb37d 42%, #ff8b77 100%);
					-webkit-background-clip: text;
					background-clip: text;
					-webkit-text-fill-color: transparent;
					transition: filter 220ms var(--ease-smooth);
				}

				.intron-seven-card:hover .intron-seven-title {
					filter: brightness(1.04);
				}

				.intron-seven-card:hover .intron-seven-sheen {
					opacity: 0.26;
				}

				.intron-seven-sheen {
					position: absolute;
					inset: -30% -42%;
					pointer-events: none;
					background: linear-gradient(
						100deg,
						transparent 36%,
						rgba(255, 245, 214, 0.04) 46%,
						rgba(255, 233, 172, 0.16) 50%,
						rgba(255, 245, 214, 0.04) 54%,
						transparent 64%
					);
					animation: intron-seven-sheen-drift 5.8s linear infinite;
					opacity: 0.18;
					transition: opacity 220ms var(--ease-smooth);
				}

				.intron-seven-spark {
					position: absolute;
					z-index: 0;
					width: 6px;
					height: 6px;
					border-radius: 9999px;
					pointer-events: none;
					background: radial-gradient(circle, rgba(255, 235, 182, 0.95) 0%, rgba(255, 158, 78, 0.82) 55%, transparent 100%);
					box-shadow: 0 0 10px rgba(255, 143, 64, 0.36);
					opacity: 0;
					animation: intron-seven-spark-rise 4.2s ease-out infinite;
				}

				.intron-seven-spark-delay-1 {
					animation-delay: 1.05s;
				}

				.intron-seven-ring {
					position: absolute;
					inset: 5px;
					border-radius: 9999px;
					border: 1px solid rgba(255, 192, 164, 0.22);
					opacity: 0.85;
					animation: intron-seven-ring-spin 8s linear infinite;
				}

				@keyframes intron-seven-sheen-drift {
					0% {
						opacity: 0.08;
						transform: translate3d(-56%, 0, 0) skewX(-18deg);
					}
					50% {
						opacity: 0.26;
					}
					100% {
						opacity: 0.08;
						transform: translate3d(56%, 0, 0) skewX(-18deg);
					}
				}

				@keyframes intron-seven-spark-rise {
					0% {
						opacity: 0;
						transform: translate3d(0, 10px, 0) scale(0.85);
					}
					18% {
						opacity: 0.7;
					}
					100% {
						opacity: 0;
						transform: translate3d(4px, -18px, 0) scale(1.08);
					}
				}

				@keyframes intron-seven-ring-spin {
					from {
						transform: rotate(0deg);
					}
					to {
						transform: rotate(360deg);
					}
				}

				@media (prefers-reduced-motion: reduce) {
					.intron-seven-sheen,
					.intron-seven-spark,
					.intron-seven-ring {
						animation: none !important;
						opacity: 0.24;
					}
				}
			`}</style>
		</>
	);
}
