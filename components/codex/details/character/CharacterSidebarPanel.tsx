import { useEffect, useLayoutEffect, useState } from "react";
import { Character } from "@/types";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { getCharacterImageBases } from "@/lib/media";
import { ROLE_ICON_MAP, WEAPON_ICON_MAP } from "@/components/codex/archive/archiveGridIcons";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { CollapsiblePanel } from "@/components/codex/details/common/CollapsiblePanel";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { getWeaponTypeFallbackLabel, getWeaponTypeTranslationKey } from "@/lib/weapons";
import { getElementAssetKey } from "@/lib/elements";

type Translator = (key: string, params?: Record<string, string | number>) => string | null;

type CharacterSidebarPanelProps = {
  character: Character;
  t: Translator;
  miniSplashBases: string[];
  profileTabs: string[];
  tabLabelKeys: Record<string, string>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const useHydratingLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function CharacterSidebarPanel({
  character,
  t,
  miniSplashBases,
  profileTabs,
  tabLabelKeys,
  activeTab,
  setActiveTab,
}: CharacterSidebarPanelProps) {
  const { showInternalIds, showInternalNames } = useCodexSettings();
  const [hasHydrated, setHasHydrated] = useState(false);

  useHydratingLayoutEffect(() => {
    setHasHydrated(true);
  }, []);

  const shouldShowInternalIds = hasHydrated && showInternalIds;
  const shouldShowInternalNames = hasHydrated && showInternalNames;
  const roles = Array.isArray(character.roles) ? character.roles : [character.roles];
  const localizedName = t("name") || character.internalName;
  const titleName = shouldShowInternalNames ? character.internalName : localizedName;
  const preferredMeleeLabel = t(getWeaponTypeTranslationKey(character.preferredMelee) || "")
    || getWeaponTypeFallbackLabel(character.preferredMelee);
  const preferredRangedLabel = t(getWeaponTypeTranslationKey(character.preferredRanged) || "")
    || getWeaponTypeFallbackLabel(character.preferredRanged);
  const localizedElement = t(`ui.elements.${character.element}`) || character.element;

  return (
    <CollapsiblePanel title={t("ui.characterDetail.panels.profile") || "Character Profile"}>
      <div className="space-y-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.15)] bg-[rgba(30,25,50,0.85)] p-4 backdrop-blur-md">
          <div className="flex items-start gap-3 md:items-center md:gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[rgba(255,255,255,0.2)] bg-[rgba(0,0,0,0.4)] backdrop-blur-md shadow-lg">
              <SmartImage
                bases={[`/common/elements/${getElementAssetKey(character.element)}`]}
                alt={`${localizedElement} icon`}
                className="h-10 w-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                formats={["webp"]}
                fallback={null}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="min-w-0 text-3xl md:text-4xl font-bold text-white tracking-tight leading-none">
                  {titleName}
                </p>
                {shouldShowInternalIds && (
                  <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                    {character.id}
                  </span>
                )}
              </div>
              <p className="mt-1 text-base text-[var(--accent-gold)] font-bold uppercase tracking-widest opacity-90">
                {t("subtitle") || roles.map((role) => t(`ui.characterRoles.${role}.name`) || role).join(" / ")}
              </p>
            </div>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[rgba(255,255,255,0.2)] bg-[rgba(0,0,0,0.45)] shadow-lg xl:hidden">
              <SmartImage
                bases={getCharacterImageBases(character.internalName, character.images.icon)}
                alt={`${character.internalName} icon`}
                className="h-full w-full object-cover"
                formats={["svg"]}
                fallback={null}
              />
            </div>
          </div>

          <p className="mt-3 flex flex-wrap gap-2 text-sm">
            <span className="rounded bg-[rgba(154,143,208,0.2)] px-2 py-0.5 text-[rgba(154,143,208,1)] border border-[rgba(154,143,208,0.3)]">
              {t(`ui.playStyles.${character.bestPlayStyle}`) || character.bestPlayStyle}
            </span>
          </p>

          <div className="mt-3 overflow-hidden rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.25)] xl:hidden">
            <SmartImage
              bases={miniSplashBases}
              alt={`${character.internalName} mini splash`}
              className="h-full w-full object-cover object-center"
              width={1024}
              height={256}
              fallback={null}
            />
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] leading-none">
              {t("ui.profile.characterRoles") || "Character Roles"}
            </span>
            {roles.map((role) => (
              <FloatingTooltip
                key={role}
                disabled={!t(`ui.characterRoles.${role}.description`)}
                content={
                  <>
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                      {t(`ui.characterRoles.${role}.name`) || role}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {t(`ui.characterRoles.${role}.description`)}
                    </p>
                  </>
                }
                tooltipClassName="w-56"
              >
                <div className="group/role relative flex items-center gap-3 rounded-lg bg-[rgba(255,255,255,0.03)] p-2.5 border border-[rgba(255,255,255,0.08)] transition-all hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] shadow-inner">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-[rgba(232,228,216,0.15)] backdrop-blur-sm group-hover/role:bg-[rgba(232,228,216,0.25)] transition-colors">
                    <SmartImage
                      bases={[`/common/role_type/${ROLE_ICON_MAP[role]}`]}
                      alt={`${role} icon`}
                      width={24}
                      height={24}
                      className="h-5 w-5 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)] invert brightness-200"
                      formats={["svg"]}
                    />
                  </div>
                  <span className="text-sm font-bold text-white uppercase tracking-wider leading-none">
                    {t(`ui.characterRoles.${role}.name`) || role}
                  </span>
                </div>
              </FloatingTooltip>
            ))}

            <div className="mt-1 grid grid-cols-1 gap-2">
              <WeaponPreferenceBadge
                label={t("ui.profile.preferredMelee") || "Preferred Melee"}
                value={preferredMeleeLabel}
                weaponType={character.preferredMelee}
              />
              <WeaponPreferenceBadge
                label={t("ui.profile.preferredRanged") || "Preferred Ranged"}
                value={preferredRangedLabel}
                weaponType={character.preferredRanged}
              />
            </div>
          </div>
        </div>

        <nav className="rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(30,25,50,0.4)] p-1.5 backdrop-blur-md">
              {profileTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full mb-1 flex items-center rounded-md px-3 py-1.5 text-sm font-semibold transition-all duration-200 ${activeTab === tab
                ? "bg-[rgba(154,143,208,0.25)] text-white border border-[rgba(154,143,208,0.3)] shadow-sm"
                : "text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.05)] hover:text-white"
                }`}
            >
              {t(tabLabelKeys[tab] || "") || tab}
            </button>
          ))}
        </nav>
      </div>
    </CollapsiblePanel>
  );
}

function WeaponPreferenceBadge({
  label,
  value,
  weaponType,
}: {
  label: string;
  value: string;
  weaponType: keyof typeof WEAPON_ICON_MAP;
}) {
  return (
    <div className="rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-2.5 py-2 shadow-inner">
      <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
        {label}
      </p>
      <div className="flex items-center gap-2 rounded-md border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] px-2 py-1.5">
        {WEAPON_ICON_MAP[weaponType] && (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[rgba(232,228,216,0.15)] backdrop-blur-sm">
            <SmartImage
              bases={[`/common/weapon_type/${WEAPON_ICON_MAP[weaponType]}`]}
              alt={value}
              width={18}
              height={18}
              formats={["svg"]}
              className="h-4.5 w-4.5 opacity-80 invert brightness-200"
            />
          </div>
        )}
        <span className="min-w-0 text-sm font-bold uppercase leading-tight tracking-[0.08em] text-white break-words">
          {value}
        </span>
      </div>
    </div>
  );
}
