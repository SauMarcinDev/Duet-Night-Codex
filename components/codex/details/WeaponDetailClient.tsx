"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { WeaponHeroPanel } from "@/components/codex/details/weapon/WeaponHeroPanel";
import { WeaponStatsPanel } from "@/components/codex/details/weapon/WeaponStatsPanel";
import {
  applyStatModifier,
  buildWeaponSkillStatModifiers,
  buildWeaponStatsGrid,
  formatStatNumber,
  isStatModified,
  resolveSkillParamValue,
  resolveWeaponSkillDescription,
} from "@/components/codex/details/weapon/weaponDetailUtils";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { CHARACTERS } from "@/data";
import { getLevelData } from "@/data/shared/GameLevelData";
import { Character, Weapon } from "@/types";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { getCharacterImageBases, getGenericEntityImageBases } from "@/lib/media";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { createTranslator, getNestedTranslation, localizePath } from "@/lib/i18n";
import { getLocalizedWeaponAttackStatLabel, getLocalizedWeaponType, matchesWeaponPreference } from "@/lib/weapons";
import { WEAPON_ICON_MAP } from "@/components/codex/archive/archiveGridIcons";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { ReleaseNoticeBanner, ReleaseNoticeToggleBadge } from "@/components/codex/ReleaseStatusIndicators";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { getLocalizedArchiveWeaponCategory, getLocalizedArchiveWeaponKind } from "@/lib/archiveLocalization";

export function WeaponDetailClient({
  weapon,
  dictionary,
}: {
  weapon: Weapon;
  dictionary: Record<string, unknown>;
}) {
  const currentLocale = useCurrentLocale();
  const [level, setLevel] = useState(80);
  const [smelt, setSmelt] = useState(1);
  const [now] = useState<Date>(() => new Date());
  const [skillEffectOverrides, setSkillEffectOverrides] = useState<Record<number, boolean>>({});
  const [applyPreference, setApplyPreference] = useState(false);
  const {
    skillAttributeDecimals,
    applyWeaponSkillEffectsByDefault,
    showInternalIds,
    showInternalNames,
  } = useCodexSettings();

  const t = createTranslator(dictionary);
  const isConsonanceWeapon = weapon.weaponKind === "Consonance";
  const multipliers = isConsonanceWeapon
    ? (weapon.multipliers ?? [])
    : getWeaponMultipliers(weapon.type, weapon.multipliers);
  const levelData = getLevelData(level, "weapon") ?? { mult: 1, vol: 20, expMax: 0 };
  const releaseStatus = useMemo(() => getNormalizedReleaseStatus(weapon, now), [now, weapon]);
  const weaponIcon = WEAPON_ICON_MAP[weapon.type];

  const idStr = String(weapon.id);
  const nameKey = weapon.name === "name" ? `weapon.${idStr}.name` : (weapon.name as string);
  const descKey = weapon.skill.description === "description"
    ? `weapon.${idStr}.skill.description`
    : (weapon.skill.description as string);
  const loreKey = weapon.name === "name" ? `weapon.${idStr}.description` : "";

  const translatedName = getNestedTranslation(dictionary, nameKey) || (typeof weapon.name === "string" ? weapon.name : "");
  const displayName = showInternalNames && weapon.internalName
    ? weapon.internalName
    : translatedName || `Weapon ${weapon.id}`;
  const weaponDetailT = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t(`ui.weaponDetail.${key}`, params) || fallback;
  const localizedWeaponType = getLocalizedWeaponType(dictionary, weapon.type) || weapon.type;
  const localizedWeaponCategory = getLocalizedArchiveWeaponCategory(dictionary, weapon.category);
  const localizedAttackType = getNestedTranslation(
    dictionary,
    `attackTypes.${weapon.attackType}`,
    weapon.attackType
  ) || weapon.attackType;
  const localizedAttackStatLabel = getLocalizedWeaponAttackStatLabel(dictionary, weapon.attackType) || `ATK_${weapon.attackType}`;
  const localizedWeaponKind = weapon.weaponKind
    ? getLocalizedArchiveWeaponKind(dictionary, weapon.weaponKind)
    : "";
  const weaponLore = loreKey ? (getNestedTranslation(dictionary, loreKey) || "") : "";

  const ownerCharacter = useMemo<Character | null>(
    () => (
      weapon.ownerCharacterId
        ? CHARACTERS.find((character) => character.id === weapon.ownerCharacterId) ?? null
        : null
    ),
    [weapon.ownerCharacterId]
  );
  const ownerCharacterLocalizedName = getNestedTranslation(dictionary, "linkedCharacter.name")
    || getNestedTranslation(dictionary, "name")
    || ownerCharacter?.internalName
    || weapon.ownerInternalName
    || `Character ${weapon.ownerCharacterId ?? ""}`.trim();
  const ownerCharacterDisplayName = showInternalNames
    ? (ownerCharacter?.internalName ?? weapon.ownerInternalName ?? ownerCharacterLocalizedName)
    : ownerCharacterLocalizedName;
  const ownerCharacterHref = ownerCharacter
    ? localizePath(currentLocale, `/archive/characters/${ownerCharacter.internalName.toLowerCase()}`)
    : null;
  const ownerCharacterHeadBases = ownerCharacter
    ? getCharacterImageBases(ownerCharacter.internalName, ownerCharacter.images.head)
    : [];
  const matchesPreference = Boolean(
    isConsonanceWeapon
      && ownerCharacter
      && (
        matchesWeaponPreference(ownerCharacter.preferredMelee, weapon.type)
        || matchesWeaponPreference(ownerCharacter.preferredRanged, weapon.type)
      )
  );
  const weaponImageBases = useMemo(
    () => [
      ...getGenericEntityImageBases("weapons", weapon.image),
      ...getGenericEntityImageBases("weapons", weapon.icon),
    ],
    [weapon.icon, weapon.image]
  );

  const skillParamValues = useMemo(
    () => (isConsonanceWeapon ? [] : weapon.skill.params.map((param) => resolveSkillParamValue(param, smelt))),
    [isConsonanceWeapon, smelt, weapon.skill.params]
  );

  const enhancementLabel = t("ui.labels.enhancement") || "Enhancement";
  const levelShortLabel = t("ui.labels.levelShort") || "Lv.";
  const baseLabel = t("ui.labels.base") || "Base";
  const consonanceProfileLabel = weaponDetailT("consonanceProfile", "Consonance Profile");
  const linkedCharacterLabel = weaponDetailT("linkedCharacter", "Linked Character");
  const weaponSkillLabel = weaponDetailT("weaponSkill", "Weapon Skill");
  const skillDescriptionPendingLabel = weaponDetailT("skillDescriptionPending", "Skill description pending");
  const baseAttributesLabel = weaponDetailT("baseAttributes", "Base Attributes");
  const applySkillLabel = weaponDetailT("applySkill", "Apply Skill");
  const enableSkillEffectsLabel = weaponDetailT("enableSkillEffects", "Enable skill-based stat modifiers");
  const disableSkillEffectsLabel = weaponDetailT("disableSkillEffects", "Disable skill-based stat modifiers");
  const multipliersLabel = weaponDetailT("multipliers", "Multipliers");
  const changeAppliedLabel = weaponDetailT("changeApplied", "Change applied");
  const expToNextLabel = weaponDetailT("expToNext", "EXP to Next");
  const descriptionPendingLabel = t("ui.labels.descriptionPending") || "Description pending";
  const preferenceBonusLabel = t("ui.characterDetail.consonance.preferenceBonus") || "Preference Bonus";
  const preferenceDescriptionLabel = t("ui.characterDetail.consonance.preferenceDescription")
    || "Character weapon preference applies +20% ATK to this Consonance Weapon.";
  const bonusAddedTemplate = t("ui.characterDetail.consonance.bonusAdded") || "Bonus added: +{value}";
  const syncedNoteLabel = t("ui.characterDetail.consonance.syncedNote")
    || "Synced to character level. Cannot be swapped or enhanced separately.";
  const weaponPreferenceLabel = t("ui.characterDetail.consonance.weaponPreference") || "Weapon Preference";
  const applyPreferenceLabel = t("ui.characterDetail.consonance.applyPreference") || "Apply Preference";
  const toggleOnLabel = t("ui.characterDetail.consonance.toggleOn") || "On";
  const toggleOffLabel = t("ui.characterDetail.consonance.toggleOff") || "Off";
  const enablePreferenceBonusLabel = t("ui.characterDetail.consonance.enablePreferenceBonus")
    || "Enable preference ATK bonus";
  const disablePreferenceBonusLabel = t("ui.characterDetail.consonance.disablePreferenceBonus")
    || "Disable preference ATK bonus";
  const preferenceSummaryLabel = t("ui.characterDetail.consonance.preferenceSummary", {
    name: ownerCharacterDisplayName,
  }) || `${ownerCharacterDisplayName} matches this weapon type and can gain +20% ATK.`;

  const skillDesc = useMemo(
    () => resolveWeaponSkillDescription({
      dictionary,
      weapon,
      descKey,
      isConsonanceWeapon,
      skillParamValues,
    }),
    [descKey, dictionary, isConsonanceWeapon, skillParamValues, weapon]
  );

  const skillStatModifiers = useMemo(
    () => buildWeaponSkillStatModifiers(weapon, isConsonanceWeapon, skillParamValues),
    [isConsonanceWeapon, skillParamValues, weapon]
  );

  const hasSkillBasedModifiers = Object.keys(skillStatModifiers).length > 0;
  const applySkillEffects = skillEffectOverrides[weapon.id] ?? applyWeaponSkillEffectsByDefault;
  const shouldApplySkillEffects = !isConsonanceWeapon && applySkillEffects && hasSkillBasedModifiers;

  const atkRaw = weapon.stats.atk * levelData.mult;
  const skillAdjustedAtkRaw = applyStatModifier(atkRaw, skillStatModifiers.ATK, shouldApplySkillEffects);
  const preferenceBonus = isConsonanceWeapon && matchesPreference && applyPreference ? skillAdjustedAtkRaw * 0.2 : 0;
  const adjustedAtkRaw = skillAdjustedAtkRaw + preferenceBonus;
  const atkDisplay = formatStatNumber(adjustedAtkRaw, skillAttributeDecimals);
  const atkIsSkillModified = isStatModified(skillStatModifiers.ATK, shouldApplySkillEffects);
  const atkIsPreferenceModified = isConsonanceWeapon && matchesPreference && applyPreference;
  const atkIsModified = atkIsSkillModified || atkIsPreferenceModified;

  const statsGrid = useMemo(
    () => buildWeaponStatsGrid({
      weapon,
      skillStatModifiers,
      shouldApplySkillEffects,
      skillAttributeDecimals,
      t,
    }),
    [shouldApplySkillEffects, skillAttributeDecimals, skillStatModifiers, t, weapon]
  );

  return (
    <>
      <ReleaseNoticeBanner
        badgeKind={releaseStatus.badgeKind}
        releaseDate={releaseStatus.releaseDate}
        noticeKey={`weapon:${(weapon.internalName ?? String(weapon.id)).toLowerCase()}`}
      />
      <section className="relative mx-auto mt-2 h-auto overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[var(--panel-bg)] shadow-2xl md:mt-4 md:h-[calc(100vh-100px)]">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-[-5%] top-[-15%] h-[80%] w-[70%] bg-[radial-gradient(circle_at_center,rgba(203,132,46,0.12),transparent_58%)] blur-3xl mix-blend-screen" />
          <div className="absolute bottom-[5%] left-[5%] h-[60%] w-[45%] bg-[radial-gradient(circle_at_center,rgba(153,101,50,0.08),transparent_60%)] blur-2xl mix-blend-screen" />
          <div className="absolute left-[30%] top-[20%] h-[40%] w-[40%] bg-[radial-gradient(circle_at_center,rgba(220,160,60,0.04),transparent_60%)] blur-2xl mix-blend-screen" />
        </div>

        <div className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-2">
          <WeaponHeroPanel
            weaponIcon={weaponIcon}
            localizedWeaponType={localizedWeaponType}
            displayName={displayName}
            weaponId={weapon.id}
            showInternalIds={showInternalIds}
            localizedWeaponCategory={localizedWeaponCategory}
            localizedAttackType={localizedAttackType}
            isConsonanceWeapon={isConsonanceWeapon}
            localizedWeaponKind={localizedWeaponKind}
            weaponImageBases={weaponImageBases}
            weaponImage={weapon.image}
            releaseNoticeBadge={
              <ReleaseNoticeToggleBadge
                badgeKind={releaseStatus.badgeKind}
                releaseDate={releaseStatus.releaseDate}
                noticeKey={`weapon:${(weapon.internalName ?? String(weapon.id)).toLowerCase()}`}
              />
            }
          />

          <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 pb-12 md:max-h-full md:pb-5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.2)] [&::-webkit-scrollbar]:w-1.5">
            {isConsonanceWeapon ? (
              <div className="rounded-xl border border-[rgba(240,192,96,0.18)] bg-[rgba(44,29,14,0.45)] p-4 shadow-lg backdrop-blur-md">
                <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
                  <div className="h-3.5 w-1 rounded-full bg-[var(--accent-gold)]" />
                  {consonanceProfileLabel}
                </h2>
                <div className="space-y-3">
                  {ownerCharacter && ownerCharacterHref && (
                    <Link
                      href={ownerCharacterHref}
                      className="group flex items-center gap-3 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.22)] px-3 py-2 transition-colors hover:bg-[rgba(255,255,255,0.06)]"
                    >
                      <div className="h-12 w-12 overflow-hidden rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(0,0,0,0.28)]">
                        <SmartImage
                          bases={ownerCharacterHeadBases}
                          alt={ownerCharacterDisplayName}
                          className="h-full w-full object-cover"
                          fallback={null}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[rgba(255,255,255,0.5)]">
                          {linkedCharacterLabel}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-sm font-bold text-white group-hover:text-[var(--accent-gold)]">
                            {ownerCharacterDisplayName}
                          </p>
                          {showInternalIds && ownerCharacter && (
                            <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                              {ownerCharacter.id}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  )}

                  <div className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.22)] px-4 py-3 text-[13px] leading-relaxed text-[rgba(255,255,255,0.85)]">
                    {weaponLore ? (
                      <FormattedText text={weaponLore} />
                    ) : (
                      <span className="italic opacity-50">{descriptionPendingLabel}</span>
                    )}
                  </div>

                  {matchesPreference && (
                    <div className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.16)] p-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[rgba(255,255,255,0.55)]">
                            {weaponPreferenceLabel}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[rgba(255,255,255,0.84)]">
                            {preferenceSummaryLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setApplyPreference((current) => !current)}
                          className="inline-flex items-center gap-2 rounded-md border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] transition-all"
                          style={{
                            borderColor: applyPreference ? "rgba(240,192,96,0.42)" : "rgba(255,255,255,0.12)",
                            background: applyPreference
                              ? "linear-gradient(135deg, rgba(90,61,18,0.42) 0%, rgba(62,38,18,0.28) 100%)"
                              : "rgba(255,255,255,0.04)",
                            boxShadow: applyPreference ? "0 0 12px rgba(203,132,46,0.12)" : "none",
                            color: "white",
                          }}
                          title={applyPreference ? disablePreferenceBonusLabel : enablePreferenceBonusLabel}
                        >
                          <span>{applyPreferenceLabel}</span>
                          <span
                            className="inline-flex min-w-[28px] items-center justify-center rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.12em]"
                            style={{
                              color: applyPreference ? "#1f1307" : "rgba(255,255,255,0.7)",
                              background: applyPreference ? "rgba(255,214,112,0.95)" : "rgba(255,255,255,0.08)",
                            }}
                          >
                            {applyPreference ? toggleOnLabel : toggleOffLabel}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgba(255,255,255,0.58)]">
                    {syncedNoteLabel}
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-[rgba(203,132,46,0.22)] bg-[rgba(25,18,45,0.65)] shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 border-b border-[rgba(203,132,46,0.15)] px-4 py-3" style={{ borderLeft: "3px solid rgba(203,132,46,0.8)" }}>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">{weaponSkillLabel}</h2>
                </div>
                <div className="px-4 py-3 text-[13px] leading-relaxed text-[rgba(255,255,255,0.88)]">
                  {skillDesc ? (
                    <FormattedText text={skillDesc} />
                  ) : (
                    <span className="italic opacity-50">{skillDescriptionPendingLabel}</span>
                  )}
                </div>
              </div>
            )}

            <WeaponStatsPanel
              enhancementLabel={enhancementLabel}
              levelShortLabel={levelShortLabel}
              baseLabel={baseLabel}
              level={level}
              setLevel={setLevel}
              smelt={smelt}
              setSmelt={setSmelt}
              isConsonanceWeapon={isConsonanceWeapon}
              baseAttributesLabel={baseAttributesLabel}
              hasSkillBasedModifiers={hasSkillBasedModifiers}
              shouldApplySkillEffects={shouldApplySkillEffects}
              onToggleSkillEffects={() =>
                setSkillEffectOverrides((prev) => ({
                  ...prev,
                  [weapon.id]: !(prev[weapon.id] ?? applyWeaponSkillEffectsByDefault),
                }))
              }
              applySkillLabel={applySkillLabel}
              toggleOnLabel={toggleOnLabel}
              toggleOffLabel={toggleOffLabel}
              enableSkillEffectsLabel={enableSkillEffectsLabel}
              disableSkillEffectsLabel={disableSkillEffectsLabel}
              localizedAttackStatLabel={localizedAttackStatLabel}
              atkIsModified={atkIsModified}
              atkIsPreferenceModified={atkIsPreferenceModified}
              atkDisplay={atkDisplay}
              atkRaw={atkRaw}
              skillAdjustedAtkRaw={skillAdjustedAtkRaw}
              preferenceBonus={preferenceBonus}
              skillAttributeDecimals={skillAttributeDecimals}
              skillStatModifiers={skillStatModifiers}
              changeAppliedLabel={changeAppliedLabel}
              preferenceBonusLabel={preferenceBonusLabel}
              preferenceDescriptionLabel={preferenceDescriptionLabel}
              bonusAddedTemplate={bonusAddedTemplate}
              levelExpMax={levelData.expMax}
              expToNextLabel={expToNextLabel}
              statsGrid={statsGrid}
              multipliersLabel={multipliersLabel}
              multipliers={multipliers}
              getMultiplierLabel={(label, suffix) => ({
                label: t(`attributes.${label}`) || label,
                suffix: suffix ? (t(`attributes.${suffix}`) || suffix) : "",
              })}
            />
          </div>
        </div>
      </section>
    </>
  );
}
