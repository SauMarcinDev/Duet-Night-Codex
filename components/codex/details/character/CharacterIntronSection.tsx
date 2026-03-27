import type { CSSProperties } from "react";
import { CHARACTER_INTRON_LEVELS, Character, Intron } from "@/types";
import { CollapsiblePanel } from "@/components/codex/details/common/CollapsiblePanel";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { SmartImage } from "@/components/codex/media/SmartImage";

type Translator = (key: string, params?: Record<string, string | number>) => string | null;
type CharacterIntronEntry = {
	level: (typeof CHARACTER_INTRON_LEVELS)[number];
	intron: Intron;
};

const INTRON_SEVEN_CARD_STYLE: CSSProperties = {
	background: "linear-gradient(160deg, rgba(63,28,32,0.96) 0%, rgba(48,20,26,0.95) 45%, rgba(22,10,16,0.98) 100%)",
	borderColor: "rgba(255, 140, 104, 0.36)",
	boxShadow:
		"inset 0 1px 0 rgba(255, 214, 194, 0.08), 0 14px 32px rgba(28, 10, 14, 0.32), 0 0 24px rgba(255, 110, 92, 0.08)",
};

const INTRON_SEVEN_ICON_STYLE: CSSProperties = {
	borderColor: "rgba(255, 165, 132, 0.62)",
	background: "linear-gradient(180deg, rgba(84,34,30,0.92) 0%, rgba(55,22,20,0.96) 100%)",
	boxShadow: "0 0 18px rgba(255, 126, 92, 0.18), inset 0 0 16px rgba(255, 214, 180, 0.08)",
};

const INTRON_SEVEN_TITLE_STYLE: CSSProperties = {
	background: "linear-gradient(135deg, #ffe0b9 0%, #ffb37d 42%, #ff8b77 100%)",
	WebkitBackgroundClip: "text",
	backgroundClip: "text",
	WebkitTextFillColor: "transparent",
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
		<CollapsiblePanel title={t("ui.characterDetail.panels.introns") || "Introns"} className="relative z-10 mt-8 w-full">
			<div className="rounded-xl border border-[var(--panel-border)] bg-[rgba(25,18,45,0.75)] p-5 backdrop-blur-md">
				<h2 className="heading-bar text-2xl mb-4">
          {t("ui.characterDetail.panels.introns") || "Introns"}
        </h2>
					<div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
						{introns.map(({ level, intron }) => {
							const isIntronSeven = level === 7;
							const params: Record<string, string | number> = {};
							if (Array.isArray(intron.values)) {
								intron.values.forEach((val: number, idx: number) => {
									const isPct = Array.isArray(intron.isPercentage)
										? intron.isPercentage[idx]
										: !!intron.isPercentage;
								params[idx.toString()] = isPct ? `${val}%` : val;
							});
						} else if (intron.values !== undefined) {
							const isPct = Array.isArray(intron.isPercentage)
								? intron.isPercentage[0]
								: !!intron.isPercentage;
							params["0"] = isPct ? `${intron.values}%` : intron.values;
						}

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
									style={isIntronSeven ? INTRON_SEVEN_CARD_STYLE : undefined}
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
											style={isIntronSeven ? INTRON_SEVEN_ICON_STYLE : undefined}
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
											className={`text-md font-bold uppercase tracking-wider ${isIntronSeven ? "" : "text-white"}`}
											style={isIntronSeven ? INTRON_SEVEN_TITLE_STYLE : undefined}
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
	);
}
