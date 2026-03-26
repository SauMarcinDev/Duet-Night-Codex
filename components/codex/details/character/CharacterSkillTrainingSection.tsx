import { useEffect, useState } from "react";
import { CollapsiblePanel } from "@/components/codex/details/common/CollapsiblePanel";
import { SkillTrainingCard } from "@/components/codex/details/character/skill-training/SkillTrainingCard";
import {
  CharacterSkillTrainingSectionProps,
  getSkillNodes,
} from "@/components/codex/details/character/skill-training/skillTrainingUtils";
import { useHydratedFlag } from "@/components/codex/hooks/useHydratedFlag";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";

export function CharacterSkillTrainingSection({
  character,
  t,
  skillLevels,
  onSkillLevelChange,
  activeBoostIds,
  activeBoostTotals,
  onToggleBoost,
}: CharacterSkillTrainingSectionProps) {
  const { skillAttributeDecimals, showInternalIds } = useCodexSettings();
  const hasHydrated = useHydratedFlag();
  const [expandedScalingKeys, setExpandedScalingKeys] = useState<
    Record<string, boolean>
  >({});
  const [touchTooltipBoostId, setTouchTooltipBoostId] = useState<number | null>(
    null
  );

  const panelTitle =
    t("ui.characterDetail.panels.skillTraining") || "Skill Training";
  const levelShortLabel = t("ui.labels.levelShort") || "Lv.";
  const shouldShowInternalIds = hasHydrated && showInternalIds;
  const skillNodes = getSkillNodes(character);

  useEffect(() => {
    const closeTooltipOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-boost-node="true"]')) {
        return;
      }
      setTouchTooltipBoostId(null);
    };

    document.addEventListener("pointerdown", closeTooltipOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", closeTooltipOnOutsidePointer);
    };
  }, []);

  const toggleScalingKey = (key: string) => {
    setExpandedScalingKeys((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <CollapsiblePanel
      title={panelTitle}
      className="relative z-10 mt-4 w-full sm:mt-8"
    >
      <div className="rounded-xl border border-[var(--panel-border)] bg-[rgba(25,18,45,0.75)] p-2.5 backdrop-blur-md sm:p-5">
        <h2 className="heading-bar mb-3 text-xl sm:mb-4 sm:text-2xl">
          {panelTitle}
        </h2>
        <div className="mt-2.5 grid grid-cols-1 items-start gap-5 sm:mt-4 sm:gap-6 xl:grid-cols-3">
          {skillNodes.map((node) => {
            const currentSkillLevel = skillLevels[node.skill.id] || 10;

            return (
              <SkillTrainingCard
                key={node.skill.id}
                character={character}
                node={node}
                t={t}
                currentSkillLevel={currentSkillLevel}
                onSkillLevelChange={onSkillLevelChange}
                activeBoostIds={activeBoostIds}
                activeBoostTotals={activeBoostTotals}
                onToggleBoost={onToggleBoost}
                shouldShowInternalIds={shouldShowInternalIds}
                levelShortLabel={levelShortLabel}
                skillAttributeDecimals={skillAttributeDecimals}
                expandedScalingKeys={expandedScalingKeys}
                onToggleScaling={toggleScalingKey}
                touchTooltipBoostId={touchTooltipBoostId}
                setTouchTooltipBoostId={setTouchTooltipBoostId}
              />
            );
          })}
        </div>
      </div>
    </CollapsiblePanel>
  );
}
