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
		<CollapsiblePanel title={t("ui.characterDetail.panels.introns") || "Introns"} className="relative z-10 mt-8 w-full">
			<div className="rounded-xl border border-[var(--panel-border)] bg-[rgba(25,18,45,0.75)] p-5 backdrop-blur-md">
				<h2 className="heading-bar text-2xl mb-4">
          {t("ui.characterDetail.panels.introns") || "Introns"}
        </h2>
					<div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
						{introns.map(({ level, intron }) => {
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
								className="group relative flex flex-col items-start gap-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.2)] p-4 transition-all hover:bg-[rgba(255,255,255,0.04)] hover:border-[rgba(255,255,255,0.15)] shadow-inner"
							>
								<div className="flex items-center gap-3 w-full border-b border-[rgba(255,255,255,0.05)] pb-3">
									<div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-gold)] bg-[rgba(184,158,103,0.15)] shadow-[0_0_10px_rgba(184,158,103,0.2)] overflow-hidden">
											<SmartImage
												bases={[`/common/intron/IntronNum_${level}`]}
											alt={`Intron Level ${level}`}
											width={40}
											height={40}
											formats={["svg"]}
											className="object-contain p-1"
										/>
									</div>
									<h3 className="text-md font-bold text-white uppercase tracking-wider">
										{t(`introns.iLvl${level}.name`) ||
											t(`ui.characterDetail.introns.levels.${level}`) ||
											(t("ui.characterDetail.introns.level") || "Intron Level {level}")
												.replace("{level}", String(level))}
									</h3>
								</div>
								<div className="text-sm leading-relaxed text-[rgba(255,255,255,0.75)] pt-1">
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
