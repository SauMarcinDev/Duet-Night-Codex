import type { ReactNode } from "react";
import { Character } from "@/types";
import { CharacterSkinSelector, type CharacterSkinSelectorOption } from "@/components/codex/common/CharacterSkinSelector";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { ROLE_ICON_MAP, WEAPON_ICON_MAP } from "@/components/codex/archive/archiveGridIcons";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { CollapsiblePanel } from "@/components/codex/details/common/CollapsiblePanel";
import { useHydratedFlag } from "@/components/codex/hooks/useHydratedFlag";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import {
  ALL_WEAPON_PREFERENCE,
  normalizeWeaponPreference,
} from "@/lib/weapons";
import { getElementAssetKey } from "@/lib/elements";

type Translator = (key: string, params?: Record<string, string | number>) => string | null;

type CharacterSidebarPanelProps = {
  character: Character;
  t: Translator;
  miniSplashBases: string[];
  iconBases: string[];
  profileTabs: string[];
  tabLabelKeys: Record<string, string>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  skinOptions: CharacterSkinSelectorOption[];
  selectedSkinId: string | null;
  onSkinSelect: (skinId: string | null) => void;
  activeSkinName?: string | null;
  activeSkinDescription?: string | null;
  releaseNoticeBadge?: ReactNode;
};

const SOON_TABS = new Set(["Profile", "Ascension"]);

function getPreferenceLabel(
  preference: Character["preferredMelee"] | Character["preferredRanged"],
  t: Translator,
): string {
  if (preference === ALL_WEAPON_PREFERENCE) {
    return t("ui.labels.all") || "All";
  }

  return normalizeWeaponPreference(preference)
    .map((type) => t(`weaponTypes.${String(type).toLowerCase()}`) || String(type))
    .join(" / ");
}

export function CharacterSidebarPanel({
  character,
  t,
  miniSplashBases,
  iconBases,
  profileTabs,
  tabLabelKeys,
  activeTab,
  setActiveTab,
  skinOptions,
  selectedSkinId,
  onSkinSelect,
  activeSkinName,
  activeSkinDescription,
  releaseNoticeBadge,
}: CharacterSidebarPanelProps) {
  const { showInternalIds, showInternalNames } = useCodexSettings();
  const hasHydrated = useHydratedFlag();

  const shouldShowInternalIds = hasHydrated && showInternalIds;
  const shouldShowInternalNames = hasHydrated && showInternalNames;
  const roles = Array.isArray(character.roles) ? character.roles : [character.roles];
  const localizedName = t("name") || character.internalName;
  const titleName = shouldShowInternalNames ? character.internalName : localizedName;
  const preferredMeleeLabel = getPreferenceLabel(character.preferredMelee, t);
  const preferredRangedLabel = getPreferenceLabel(character.preferredRanged, t);
  const localizedElement = t(`ui.elements.${character.element}`) || character.element;

  return (
    <CollapsiblePanel title={t("ui.characterDetail.panels.profile") || "Character Profile"}>
      <div className="space-y-2 sm:space-y-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.15)] bg-[rgba(30,25,50,0.85)] px-2.5 pb-2.5 pt-1.5 sm:p-4 backdrop-blur-md">
          <div className="flex items-start gap-2.5 md:items-center md:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[rgba(255,255,255,0.2)] bg-[rgba(0,0,0,0.4)] backdrop-blur-md shadow-lg sm:h-14 sm:w-14">
              <SmartImage
                bases={[`/common/elements/${getElementAssetKey(character.element)}`]}
                alt={`${localizedElement} icon`}
                className="h-8 w-8 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] sm:h-10 sm:w-10"
                formats={["webp"]}
                fallback={null}
              />
            </div>
            <div className="min-w-0 flex-1">
              {releaseNoticeBadge ? (
                <div className="mb-1.5 flex items-center">
                  {releaseNoticeBadge}
                </div>
              ) : null}
              <div className="flex flex-wrap items-center gap-2">
                <p className="min-w-0 text-[2rem] font-bold leading-none tracking-tight text-white md:text-4xl">
                  {titleName}
                </p>
                {shouldShowInternalIds && (
                  <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                    {character.id}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent-gold)] opacity-90 sm:text-base sm:tracking-widest">
                {t("subtitle") || roles.map((role) => t(`ui.characterRoles.${role}.name`) || role).join(" / ")}
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[rgba(255,255,255,0.2)] bg-[rgba(0,0,0,0.45)] shadow-lg xl:hidden sm:h-14 sm:w-14">
              <SmartImage
                bases={iconBases}
                alt={`${character.internalName} icon`}
                className="h-full w-full object-cover"
                formats={["svg"]}
                fallback={null}
              />
            </div>
          </div>

          <p className="mt-2.5 flex flex-wrap gap-2 text-sm sm:mt-3">
            <span className="rounded bg-[rgba(154,143,208,0.2)] px-2 py-0.5 text-[rgba(154,143,208,1)] border border-[rgba(154,143,208,0.3)]">
              {t(`ui.playStyles.${character.bestPlayStyle}`) || character.bestPlayStyle}
            </span>
          </p>

		          {skinOptions.length > 1 && (
		            <div className="mt-2.5 flex flex-col gap-2 sm:mt-3">
		              <div className="flex flex-wrap items-center gap-2">
		                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
		                  {t("ui.characterDetail.skinSelector.label") || "Skin:"}
		                </p>
		                <CharacterSkinSelector
		                  options={skinOptions}
		                  selectedId={selectedSkinId}
		                  onSelect={onSkinSelect}
		                  className="self-start"
		                />
		              </div>
	              {(activeSkinName || activeSkinDescription) ? (
	                <div className="rounded-lg border border-[rgba(229,180,92,0.18)] bg-[linear-gradient(180deg,rgba(66,45,17,0.22)_0%,rgba(37,25,11,0.18)_100%)] px-3 py-2.5">
                  {activeSkinName ? (
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[rgba(244,208,129,0.94)]">
                      {activeSkinName}
                    </p>
                  ) : null}
                  {activeSkinDescription ? (
                    <p className="mt-1 text-xs leading-relaxed text-[rgba(255,241,214,0.78)]">
                      {activeSkinDescription}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          )}

          <div className="mt-2.5 overflow-hidden rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.25)] xl:hidden sm:mt-3">
            <SmartImage
              bases={miniSplashBases}
              alt={`${character.internalName} mini splash`}
              className="h-full w-full object-cover object-center"
              width={1024}
              height={256}
              fallback={null}
            />
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:mt-4">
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
                <div className="group/role relative flex items-center gap-2.5 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-2 shadow-inner transition-all hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.06)] sm:p-2.5">
                  <div className="flex h-7 w-7 items-center justify-center sm:h-8 sm:w-8">
                    <SmartImage
                      bases={[`/common/role_type/${ROLE_ICON_MAP[role]}`]}
                      alt={`${role} icon`}
                      width={24}
                      height={24}
                      className="h-4.5 w-4.5 sm:h-5 sm:w-5"
                      formats={["svg"]}
                    />
                  </div>
                  <span className="text-sm font-bold uppercase leading-none tracking-[0.12em] text-white sm:tracking-wider">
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

        <nav className="rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(30,25,50,0.4)] p-1 backdrop-blur-md sm:p-1.5">
          {profileTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`mb-1 flex w-full items-center rounded-md px-3 py-1.5 text-sm font-semibold transition-all duration-200 ${activeTab === tab
                ? "bg-[rgba(154,143,208,0.25)] text-white border border-[rgba(154,143,208,0.3)] shadow-sm"
                : "text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.05)] hover:text-white"
                }`}
            >
              <span>{t(tabLabelKeys[tab] || "") || tab}</span>
              {SOON_TABS.has(tab) ? (
                <span className="ml-auto rounded border border-[rgba(184,158,103,0.28)] bg-[rgba(184,158,103,0.14)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                  {t("ui.codexSettings.badges.soon") || "Soon"}
                </span>
              ) : null}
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
  weaponType: Character["preferredMelee"] | Character["preferredRanged"];
}) {
  const normalizedTypes = normalizeWeaponPreference(weaponType);
  const iconType = weaponType === ALL_WEAPON_PREFERENCE || normalizedTypes.length !== 1
    ? null
    : normalizedTypes[0];

  return (
    <div className="rounded-lg border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] pt-1.5 shadow-inner sm:pt-2">
      <p className="mb-1 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)] sm:px-2.5 sm:tracking-[0.18em]">
        {label}
      </p>
      <div className="flex items-center gap-2 rounded-b-lg border-t border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] px-2 py-1.5 sm:px-2.5 sm:py-2">
        {iconType && WEAPON_ICON_MAP[iconType] && (
          <div className="flex h-6 w-6 shrink-0 items-center justify-center sm:h-7 sm:w-7">
            <SmartImage
              bases={[`/common/weapon_type/${WEAPON_ICON_MAP[iconType]}`]}
              alt={value}
              width={18}
              height={18}
              formats={["svg"]}
              className="h-5 w-5 sm:h-6 sm:w-6"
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
