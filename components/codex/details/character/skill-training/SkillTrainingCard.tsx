import { Dispatch, SetStateAction } from "react";
import { DetailSlider } from "@/components/codex/details/common/DetailSlider";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { SmartImage } from "@/components/codex/media/SmartImage";
import {
  ActiveBoostIds,
  ActiveBoostTotals,
  getActiveBoostMetadata,
} from "@/components/codex/details/character/skillTrainingBoosts";
import {
  DescriptionCarrier,
  getDescriptionSections,
  RenderableAttribute,
  resolveSkillIconLabel,
  resolveTranslation,
  SkillNode,
  SkillTrainingAttributeList,
  Translator,
} from "@/components/codex/details/character/skill-training/skillTrainingUtils";
import {
  getCharacterImageBases,
  getCharacterImageFormats,
  getCharacterVideoPaths,
} from "@/lib/media";
import { Character, LocalizableValue } from "@/types";

type SkillTrainingCardProps = {
  character: Character;
  node: SkillNode;
  t: Translator;
  currentSkillLevel: number;
  onSkillLevelChange: (id: number, val: number) => void;
  activeBoostIds: ActiveBoostIds;
  activeBoostTotals: ActiveBoostTotals;
  onToggleBoost: (id: number) => void;
  shouldShowInternalIds: boolean;
  levelShortLabel: string;
  skillAttributeDecimals: number;
  expandedScalingKeys: Record<string, boolean>;
  onToggleScaling: (key: string) => void;
  touchTooltipBoostId: number | null;
  setTouchTooltipBoostId: Dispatch<SetStateAction<number | null>>;
};

function resolveSkillName(
  t: Translator,
  skill: { id?: number; name?: LocalizableValue }
) {
  return (
    t(String(skill.name)) ||
    (skill.id ? t(`skills.${skill.id}.name`) : null) ||
    String(skill.name)
  );
}

function resolveSkillDescription(
  t: Translator,
  skill: { id?: number; description?: LocalizableValue }
) {
  return (
    t(String(skill.description)) ||
    (skill.id ? t(`skills.${skill.id}.description`) : null) ||
    String(skill.description)
  );
}

function SkillDescriptionBlock({
  title,
  description,
  sections,
  titleClassName = "mb-0.5 text-[10px] font-bold uppercase tracking-wider text-[rgba(192,64,208,1)]",
  bodyClassName = "text-sm font-medium not-italic text-[rgba(192,64,208,0.85)]",
  contentClassName = "text-[rgba(255,255,255,0.8)]",
}: {
  title?: string;
  description: string;
  sections: ReturnType<typeof getDescriptionSections>;
  titleClassName?: string;
  bodyClassName?: string;
  contentClassName?: string;
}) {
  return (
    <>
      {title ? <p className={titleClassName}>{title}</p> : null}
      <div className={contentClassName}>
        <FormattedText text={description} />
      </div>
      {sections.map((section, idx) => (
        <div key={`${title ?? "section"}-${idx}`} className="mt-2 not-italic">
          {section.title ? (
            <p className={titleClassName}>{section.title}</p>
          ) : null}
          <div className={bodyClassName}>
            <FormattedText text={section.description} />
          </div>
        </div>
      ))}
    </>
  );
}

function SkillBoostBadges({
  statBoosts,
  activeBoostIds,
  onToggleBoost,
  touchTooltipBoostId,
  setTouchTooltipBoostId,
  t,
}: {
  statBoosts: NonNullable<SkillNode["statBoosts"]>;
  activeBoostIds: ActiveBoostIds;
  onToggleBoost: (id: number) => void;
  touchTooltipBoostId: number | null;
  setTouchTooltipBoostId: Dispatch<SetStateAction<number | null>>;
  t: Translator;
}) {
  return (
    <div className="absolute -top-4 right-2 z-30 flex gap-2 sm:-top-5 sm:right-4 sm:gap-3">
      {statBoosts.map((boost, idx) => {
        const metadata = getActiveBoostMetadata(boost);
        const boostValue = metadata?.value ?? null;
        const boostIsPercentage = metadata?.isPercentage ?? false;
        const isActive = metadata ? !!activeBoostIds[metadata.id] : false;

        return (
          <FloatingTooltip
            key={idx}
            forceOpen={touchTooltipBoostId === metadata?.id}
            clickToToggle={false}
            preferredPlacement="top"
            tooltipClassName="w-40 rounded border border-[rgba(255,255,255,0.15)] bg-black/95 p-3 text-center text-[11px] shadow-[0_4px_25px_rgba(0,0,0,0.8)]"
            content={
              <>
                <p className="mb-1 text-xs font-bold uppercase tracking-tighter text-white">
                  {resolveTranslation(t, boost?.name)}
                </p>
                <p className="italic leading-tight text-[var(--accent-gold)]">
                  {resolveTranslation(t, boost?.description)}
                </p>
              </>
            }
          >
            <button
              type="button"
              data-boost-node="true"
              aria-pressed={isActive}
              onClick={() => {
                if (!metadata) return;
                onToggleBoost(metadata.id);
                setTouchTooltipBoostId((current) =>
                  current === metadata.id ? null : metadata.id
                );
              }}
              className={`group/node relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-200 hover:scale-110 sm:h-[40px] sm:w-[40px] ${
                isActive
                  ? "border-[var(--accent-gold)] bg-[rgba(55,44,18,0.95)] shadow-[0_0_16px_rgba(234,179,8,0.18)]"
                  : "border-[rgba(255,255,255,0.15)] bg-[rgba(25,20,40,0.95)] hover:!border-[var(--accent-gold)] hover:bg-[rgba(35,30,55,1)] group-hover:border-[rgba(255,255,255,0.35)]"
              }`}
            >
              <span
                className={`text-[11px] font-bold tracking-tighter transition-colors ${
                  isActive
                    ? "text-[var(--accent-gold)]"
                    : "text-[rgba(255,255,255,0.9)] group-hover/node:text-[var(--accent-gold)]"
                }`}
              >
                {boostValue !== null ? (
                  <>
                    +{boostValue}
                    {boostIsPercentage ? "%" : ""}
                  </>
                ) : null}
              </span>
            </button>
          </FloatingTooltip>
        );
      })}
    </div>
  );
}

function AuxiliarySkillCard({
  auxNode,
  auxIndex,
  character,
  t,
  shouldShowInternalIds,
  skillAttributeDecimals,
  activeBoostTotals,
  expandedScalingKeys,
  onToggleScaling,
}: {
  auxNode: NonNullable<SkillNode["aux"]>[number];
  auxIndex: number;
  character: Character;
  t: Translator;
  shouldShowInternalIds: boolean;
  skillAttributeDecimals: number;
  activeBoostTotals: ActiveBoostTotals;
  expandedScalingKeys: Record<string, boolean>;
  onToggleScaling: (key: string) => void;
}) {
  if (!auxNode) return null;

  const auxLabel =
    auxIndex === 0
      ? t("ui.characterDetail.skillTraining.extraEffect") || "Extra Effect"
      : t("ui.characterDetail.skillTraining.teamSynergy") || "Team Synergy";
  const descriptionSections = getDescriptionSections(
    (auxNode || {}) as DescriptionCarrier
  ).map((section) => ({
    ...section,
    title: section.title ? t(String(section.title)) || String(section.title) : undefined,
    description: t(String(section.description)) || String(section.description),
  }));

  return (
    <div className="bg-[rgba(255,255,255,0.025)] p-2 transition-colors hover:bg-[rgba(255,255,255,0.05)] sm:rounded sm:border sm:border-[rgba(255,255,255,0.05)] sm:bg-[rgba(255,255,255,0.03)] sm:p-3">
      <div className="min-w-0">
        <div className="mb-1 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="min-w-0 text-md font-bold leading-tight text-white">
                {resolveSkillName(t, auxNode)}
              </p>
              {shouldShowInternalIds && auxNode.id ? (
                <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[10px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                  {auxNode.id}
                </span>
              ) : null}
            </div>
          </div>
          <p className="shrink-0 pt-0.5 text-right text-[10px] font-bold uppercase tracking-widest text-[var(--accent-gold)] opacity-80">
            {auxLabel}
          </p>
        </div>
        <div className="text-sm italic leading-relaxed text-[rgba(255,255,255,0.65)]">
          <SkillDescriptionBlock
            description={resolveSkillDescription(t, auxNode)}
            sections={descriptionSections}
            contentClassName="text-[rgba(255,255,255,0.65)]"
            bodyClassName="text-[rgba(192,64,208,0.85)]"
          />
        </div>
        {auxNode.attributes && auxNode.attributes.length > 0 ? (
          <div className="mt-2 flex flex-col gap-1 bg-[rgba(0,0,0,0.16)] p-1.5 sm:rounded-md sm:border sm:border-[rgba(255,255,255,0.05)] sm:bg-[rgba(0,0,0,0.2)] sm:p-2">
            <SkillTrainingAttributeList
              attributes={auxNode.attributes as RenderableAttribute[]}
              scopeKey={`${auxNode.id ?? auxIndex}-aux`}
              character={character}
              activeBoostTotals={activeBoostTotals}
              level={1}
              t={t}
              skillAttributeDecimals={skillAttributeDecimals}
              expandedScalingKeys={expandedScalingKeys}
              onToggleScaling={onToggleScaling}
              variant="aux"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SkillSupplementaryPanel({
  node,
  character,
  t,
  shouldShowInternalIds,
  skillAttributeDecimals,
  activeBoostTotals,
  expandedScalingKeys,
  onToggleScaling,
}: {
  node: SkillNode;
  character: Character;
  t: Translator;
  shouldShowInternalIds: boolean;
  skillAttributeDecimals: number;
  activeBoostTotals: ActiveBoostTotals;
  expandedScalingKeys: Record<string, boolean>;
  onToggleScaling: (key: string) => void;
}) {
  const { skill } = node;

  if (node.aux) {
    return (
      <div className="grid grid-cols-1 gap-2 pt-2.5 sm:border-t sm:border-[rgba(255,255,255,0.05)] sm:pt-3">
        {node.aux.map((auxNode, idx) => (
          <AuxiliarySkillCard
            key={idx}
            auxNode={auxNode}
            auxIndex={idx}
            character={character}
            t={t}
            shouldShowInternalIds={shouldShowInternalIds}
            skillAttributeDecimals={skillAttributeDecimals}
            activeBoostTotals={activeBoostTotals}
            expandedScalingKeys={expandedScalingKeys}
            onToggleScaling={onToggleScaling}
          />
        ))}
      </div>
    );
  }

  if (skill.video) {
    return (
      <div className="relative aspect-[5/2] overflow-hidden bg-black sm:rounded-lg sm:border sm:border-[rgba(255,255,255,0.1)]">
        <video
          loop
          muted
          autoPlay
          playsInline
          className="h-full w-full object-cover"
          poster={`${getCharacterImageBases(character.internalName, skill.icon)[0]}.svg`}
        >
          {getCharacterVideoPaths(character.internalName, skill.video).map((src) => (
            <source key={src} src={src} type="video/mp4" />
          ))}
        </video>
      </div>
    );
  }

  return (
    <div className="bg-[rgba(255,255,255,0.01)] py-6 text-center sm:rounded-lg sm:border sm:border-dashed sm:border-[rgba(255,255,255,0.05)]">
      <p className="text-[10px] uppercase tracking-tighter text-[var(--text-muted)] opacity-40">
        {t("ui.characterDetail.skillTraining.systemCoreSynchronized") ||
          "System Core Synchronized"}
      </p>
    </div>
  );
}

export function SkillTrainingCard({
  character,
  node,
  t,
  currentSkillLevel,
  onSkillLevelChange,
  activeBoostIds,
  activeBoostTotals,
  onToggleBoost,
  shouldShowInternalIds,
  levelShortLabel,
  skillAttributeDecimals,
  expandedScalingKeys,
  onToggleScaling,
  touchTooltipBoostId,
  setTouchTooltipBoostId,
}: SkillTrainingCardProps) {
  const { skill } = node;
  const localizedSections = getDescriptionSections(
    skill as DescriptionCarrier
  ).map((section) => ({
    ...section,
    title: section.title ? t(String(section.title)) || String(section.title) : undefined,
    description: t(String(section.description)) || String(section.description),
  }));

  return (
    <div className="group relative flex flex-col">
      {node.statBoosts ? (
        <SkillBoostBadges
          statBoosts={node.statBoosts}
          activeBoostIds={activeBoostIds}
          onToggleBoost={onToggleBoost}
          touchTooltipBoostId={touchTooltipBoostId}
          setTouchTooltipBoostId={setTouchTooltipBoostId}
          t={t}
        />
      ) : null}

      <article className="relative z-10 flex flex-col overflow-hidden rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] p-2.5 shadow-lg transition-all group-hover:border-[rgba(255,255,255,0.2)] group-hover:bg-[rgba(255,255,255,0.06)] sm:p-4">
        <div
          className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl opacity-10 transition-opacity group-hover:opacity-20 ${
            node.isPassive ? "bg-[#a0a0ff]" : "bg-[var(--accent-gold)]"
          }`}
        />

        <div className="mb-2.5 flex items-center justify-between sm:mb-4">
          <div className="flex min-w-0 items-start gap-2.5 sm:items-center sm:gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(0,0,0,0.3)] shadow-lg transition-colors group-hover:border-[var(--accent-gold)] sm:h-14 sm:w-14">
              <SmartImage
                bases={getCharacterImageBases(character.internalName, skill.icon)}
                alt={`${skill.id} icon`}
                className="h-full w-full object-cover"
                formats={getCharacterImageFormats(skill.icon)}
                fallback={null}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="min-w-0 text-lg font-bold leading-snug text-white sm:text-2xl">
                  {resolveSkillName(t, skill)}
                </p>
                {shouldShowInternalIds ? (
                  <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                    {skill.id}
                  </span>
                ) : null}
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest shadow-sm ${
                    node.isPassive
                      ? "border-[#a0a0ff33] bg-[#a0a0ff11] text-[#a0a0ff]"
                      : "border-[rgba(184,158,103,0.2)] bg-[rgba(184,158,103,0.1)] text-[var(--accent-gold)]"
                  }`}
                >
                  {resolveSkillIconLabel(t, skill.category)}
                </span>
                <span className="text-sm font-mono font-bold text-white opacity-80">
                  {levelShortLabel} {currentSkillLevel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-2.5 sm:mb-4">
          <DetailSlider
            min={1}
            max={12}
            value={currentSkillLevel}
            onChange={(value) => onSkillLevelChange(skill.id, value)}
            small
          />
        </div>

        <div className="mb-2.5 sm:mb-4">
          <div className="relative z-20 border-l-2 border-[rgba(255,255,255,0.1)] pl-2.5 text-sm italic leading-relaxed sm:pl-3 sm:text-md">
            <SkillDescriptionBlock
              description={resolveSkillDescription(t, skill)}
              sections={localizedSections}
            />
          </div>
        </div>

        <div className="mb-2.5 flex flex-col gap-1 rounded-lg border border-[rgba(255,255,255,0.03)] bg-[rgba(0,0,0,0.2)] p-1.5 shadow-inner sm:mb-4 sm:gap-1.5 sm:p-2.5">
          <SkillTrainingAttributeList
            attributes={(skill.attributes || []) as RenderableAttribute[]}
            scopeKey={String(skill.id)}
            character={character}
            activeBoostTotals={activeBoostTotals}
            level={currentSkillLevel}
            t={t}
            skillAttributeDecimals={skillAttributeDecimals}
            expandedScalingKeys={expandedScalingKeys}
            onToggleScaling={onToggleScaling}
            variant="main"
          />
        </div>

        <div className="mt-auto">
          <SkillSupplementaryPanel
            node={node}
            character={character}
            t={t}
            shouldShowInternalIds={shouldShowInternalIds}
            skillAttributeDecimals={skillAttributeDecimals}
            activeBoostTotals={activeBoostTotals}
            expandedScalingKeys={expandedScalingKeys}
            onToggleScaling={onToggleScaling}
          />
        </div>
      </article>
    </div>
  );
}
