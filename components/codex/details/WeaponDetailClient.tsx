"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { CHARACTERS } from "@/data";
import { getLevelData } from "@/data/shared/GameLevelData";
import { Character, SmeltValues, Weapon, AllGameAttribute } from "@/types";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { getCharacterImageBases, getGenericEntityImageBases } from "@/lib/media";
import { DetailSlider } from "@/components/codex/details/common/DetailSlider";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { createTranslator, getNestedTranslation, localizePath } from "@/lib/i18n";
import { getLocalizedWeaponAttackStatLabel, getLocalizedWeaponType, matchesWeaponPreference } from "@/lib/weapons";
import { WEAPON_ICON_MAP } from "@/components/codex/archive/archiveGridIcons";
import { getWeaponMultipliers } from "@/data/weapons/_multipliers";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { ReleaseNoticeBanner } from "@/components/codex/ReleaseStatusIndicators";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { getLocalizedArchiveWeaponCategory, getLocalizedArchiveWeaponKind } from "@/lib/archiveLocalization";

type StatModifierBucket = {
  flat: number;
  percent: number;
};

type StatsGridItem = {
  label: string;
  baseValue: string;
  value: string;
  isSkillModified: boolean;
  tooltip?: string;
  modifierText?: string;
};

function resolveSkillParamValue(param: SmeltValues, smelt: number): number {
  const rawValue = param.value;

  if (typeof rawValue === "number") {
    return rawValue;
  }

  if (Array.isArray(rawValue)) {
    return rawValue[smelt - 1] ?? rawValue[0] ?? 0;
  }

  return Number((rawValue.base + (rawValue.incremental ?? 0) * (smelt - 1)).toFixed(2));
}

function formatStatNumber(value: number, fractionDigits: number): string {
  if (!Number.isFinite(value)) return "0";

  const roundedValue = Number(value.toFixed(fractionDigits));
  return Number.isInteger(roundedValue) ? roundedValue.toString() : roundedValue.toFixed(fractionDigits);
}

function applyStatModifier(
  baseValue: number,
  modifier: StatModifierBucket | undefined,
  shouldApply: boolean
): number {
  if (!shouldApply || !modifier) return baseValue;
  return baseValue * (1 + modifier.percent / 100) + modifier.flat;
}

function isStatModified(modifier: StatModifierBucket | undefined, shouldApply: boolean): boolean {
  if (!shouldApply || !modifier) return false;
  return modifier.flat !== 0 || modifier.percent !== 0;
}

function formatModifierText(
  modifier: StatModifierBucket | undefined,
  fractionDigits: number
): string {
  if (!modifier) return "";

  const parts: string[] = [];
  if (modifier.percent !== 0) {
    parts.push(`${modifier.percent > 0 ? "+" : ""}${formatStatNumber(modifier.percent, fractionDigits)}%`);
  }
  if (modifier.flat !== 0) {
    parts.push(`${modifier.flat > 0 ? "+" : ""}${formatStatNumber(modifier.flat, fractionDigits)}`);
  }
  return parts.join(" and ");
}

function renderStatTooltipContent(
  label: string,
  baseValue: string,
  finalValue: string,
  modifierText: string,
  changeAppliedLabel: string
) {
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--accent-gold)]">
        {label}
      </p>
      <p className="text-sm font-bold leading-snug text-white">
        {baseValue} {"->"} {finalValue}
      </p>
      <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.88)]">
        {changeAppliedLabel}: {modifierText}
      </p>
    </div>
  );
}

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
    () => (weapon.ownerCharacterId
      ? CHARACTERS.find((character) => character.id === weapon.ownerCharacterId) ?? null
      : null),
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
  const enhancementLabel = weaponDetailT("enhancement", "Enhancement");
  const levelShortLabel = weaponDetailT("levelShort", "Lv.");
  const baseLabel = weaponDetailT("base", "Base");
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
  const descriptionPendingLabel = t("ui.characterDetail.consonance.descriptionPending") || "Description pending";
  const preferenceBonusLabel = t("ui.characterDetail.consonance.preferenceBonus") || "Preference Bonus";
  const preferenceDescriptionLabel = t("ui.characterDetail.consonance.preferenceDescription") || "Character weapon preference applies +20% ATK to this Consonance Weapon.";
  const bonusAddedTemplate = t("ui.characterDetail.consonance.bonusAdded") || "Bonus added: +{value}";
  const syncedNoteLabel = t("ui.characterDetail.consonance.syncedNote") || "Synced to character level. Cannot be swapped or enhanced separately.";
  const weaponPreferenceLabel = t("ui.characterDetail.consonance.weaponPreference") || "Weapon Preference";
  const applyPreferenceLabel = t("ui.characterDetail.consonance.applyPreference") || "Apply Preference";
  const toggleOnLabel = t("ui.characterDetail.consonance.toggleOn") || "On";
  const toggleOffLabel = t("ui.characterDetail.consonance.toggleOff") || "Off";
  const enablePreferenceBonusLabel = t("ui.characterDetail.consonance.enablePreferenceBonus") || "Enable preference ATK bonus";
  const disablePreferenceBonusLabel = t("ui.characterDetail.consonance.disablePreferenceBonus") || "Disable preference ATK bonus";
  const preferenceSummaryLabel = t("ui.characterDetail.consonance.preferenceSummary", {
    name: ownerCharacterDisplayName,
  }) || `${ownerCharacterDisplayName} matches this weapon type and can gain +20% ATK.`;

  const skillDesc = useMemo(() => {
    if (isConsonanceWeapon) return "";
    let nextSkillDesc =
      getNestedTranslation(dictionary, descKey) || (typeof weapon.skill.description === "string" ? weapon.skill.description : "");

    if (!nextSkillDesc) return "";

    weapon.skill.params.forEach((param, index) => {
      const formattedValue = `${skillParamValues[index]}${param.isPercentage ? "%" : ""}`;
      nextSkillDesc = nextSkillDesc.split(`{${index}}`).join(formattedValue);
    });

    return nextSkillDesc;
  }, [descKey, dictionary, isConsonanceWeapon, skillParamValues, weapon.skill.description, weapon.skill.params]);

  const skillStatModifiers = useMemo(() => {
    if (isConsonanceWeapon) {
      return {} as Partial<Record<AllGameAttribute, StatModifierBucket>>;
    }
    const nextModifiers: Partial<Record<AllGameAttribute, StatModifierBucket>> = {};

    weapon.skill.params.forEach((param, index) => {
      if (!param.basedOn) return;

      const currentBucket = nextModifiers[param.basedOn] ?? { flat: 0, percent: 0 };
      if (param.isPercentage) {
        currentBucket.percent += skillParamValues[index];
      } else {
        currentBucket.flat += skillParamValues[index];
      }
      nextModifiers[param.basedOn] = currentBucket;
    });

    return nextModifiers;
  }, [isConsonanceWeapon, skillParamValues, weapon.skill.params]);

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

  const statsGrid = useMemo<StatsGridItem[]>(() => {
    const nextGrid: StatsGridItem[] = [];

    const pushStat = (
      attribute: AllGameAttribute,
      label: string,
      baseValue: number,
      options?: { suffix?: string }
    ) => {
      const adjustedValue = applyStatModifier(baseValue, skillStatModifiers[attribute], shouldApplySkillEffects);
      const isModified = isStatModified(skillStatModifiers[attribute], shouldApplySkillEffects);
      const modifierText = formatModifierText(skillStatModifiers[attribute], skillAttributeDecimals);
      nextGrid.push({
        label,
        baseValue: `${formatStatNumber(baseValue, skillAttributeDecimals)}${options?.suffix ?? ""}`,
        value: `${formatStatNumber(adjustedValue, skillAttributeDecimals)}${options?.suffix ?? ""}`,
        isSkillModified: isModified,
        modifierText,
        tooltip: isModified ? modifierText : undefined,
      });
    };

    pushStat("CritChance", t("attributes.CRI") || "CRIT Chance", weapon.stats.critChance, { suffix: "%" });
    pushStat("CritDamage", t("attributes.CRD") || "CRIT Damage", weapon.stats.critDamage, { suffix: "%" });
    pushStat("ATKSpeed", t("attributes.AttackSpeed") || "ATK Speed", weapon.stats.atkSpeed);
    pushStat(
      "TriggerProb",
      t("attributes.TriggerProbability") || "Trigger Probability",
      weapon.stats.triggerProb,
      { suffix: "%" }
    );

    if ("atkRange" in weapon.stats) {
      const meleeStats = weapon.stats;
      const baseAtkRange = meleeStats.atkRange ?? 0;
      const adjustedAtkRange = applyStatModifier(
        baseAtkRange,
        skillStatModifiers.ATKRange,
        shouldApplySkillEffects
      );

      if (baseAtkRange > 0 || adjustedAtkRange > 0) {
        pushStat(
          "ATKRange",
          t("attributes.AttackRange") || "ATK Range",
          baseAtkRange
        );
      }
    }

    if ("multishot" in weapon.stats) {
      const rangedStats = weapon.stats;
      if (rangedStats.magCapacity != null) {
        pushStat(
          "MagCapacity",
          t("attributes.MagazineCapacity") || "Mag Capacity",
          rangedStats.magCapacity
        );
      }
      if (rangedStats.maxAmmo != null) {
        pushStat("MaxAmmo", t("attributes.BulletMax") || "Max Ammo", rangedStats.maxAmmo);
      }
      if (rangedStats.multishot != null) {
        pushStat("Multishot", t("attributes.MultiShoot") || "Multishot", rangedStats.multishot);
      }
      if (rangedStats.ammoConversion != null) {
        pushStat(
          "AmmoConversion",
          t("attributes.BulletConver") || "Ammo Conversion Rate",
          rangedStats.ammoConversion,
          { suffix: "%" }
        );
      }
    }

    return nextGrid;
  }, [shouldApplySkillEffects, skillAttributeDecimals, skillStatModifiers, t, weapon.stats]);

  return (
    <>
      <ReleaseNoticeBanner badgeKind={releaseStatus.badgeKind} releaseDate={releaseStatus.releaseDate} />
      <section className="relative mx-auto mt-2 h-auto overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[var(--panel-bg)] shadow-2xl md:mt-4 md:h-[calc(100vh-100px)]">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-[-5%] top-[-15%] h-[80%] w-[70%] bg-[radial-gradient(circle_at_center,rgba(203,132,46,0.12),transparent_58%)] blur-3xl mix-blend-screen" />
          <div className="absolute bottom-[5%] left-[5%] h-[60%] w-[45%] bg-[radial-gradient(circle_at_center,rgba(153,101,50,0.08),transparent_60%)] blur-2xl mix-blend-screen" />
          <div className="absolute left-[30%] top-[20%] h-[40%] w-[40%] bg-[radial-gradient(circle_at_center,rgba(220,160,60,0.04),transparent_60%)] blur-2xl mix-blend-screen" />
        </div>

        <div className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-2">
          <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden border-b border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.18)] md:h-full md:min-h-0 md:border-b-0 md:border-r">
            {/* Centered radial glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_55%,rgba(203,132,46,0.14)_0%,transparent_62%)] mix-blend-screen" />
            {/* Diagonal light-slash overlay */}
            <div className="pointer-events-none absolute inset-[-40%_-60%] z-[1] rotate-[18deg] bg-[linear-gradient(115deg,transparent_38%,rgba(255,220,120,0.04)_47%,rgba(255,240,180,0.10)_50%,rgba(255,220,120,0.04)_53%,transparent_62%)]" />

            <div className="absolute left-0 top-0 z-20 w-full">
              <div className="flex items-start gap-3 p-4 pb-3">
                {/* Weapon type icon chip — larger, more dramatic */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(255,200,80,0.22)] bg-[rgba(0,0,0,0.55)] shadow-lg backdrop-blur-md" style={{ boxShadow: "0 0 18px rgba(203,132,46,0.18), inset 0 0 0 1px rgba(255,200,80,0.12)" }}>
                  {weaponIcon ? (
                    <SmartImage
                      bases={[`/common/weapon_type/${weaponIcon}`]}
                      alt={localizedWeaponType}
                      width={48}
                      height={48}
                      formats={["svg"]}
                      className="opacity-90 saturate-0 brightness-[2.2] drop-shadow-[0_2px_6px_rgba(255,200,80,0.35)]"
                    />
                  ) : (
                    <span className="text-white opacity-50">?</span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="line-clamp-2 min-w-0 font-display text-xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] md:line-clamp-none md:whitespace-normal">
                      {displayName}
                    </h1>
                    {showInternalIds && (
                      <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                        {weapon.id}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest">
                    <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[#f3f4f6] backdrop-blur-sm">{localizedWeaponCategory}</span>
                    <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[#f3f4f6] backdrop-blur-sm">{localizedWeaponType}</span>
                    <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[#f3f4f6] backdrop-blur-sm">{localizedAttackType}</span>
                    {isConsonanceWeapon && (
                      <span className="rounded border border-[rgba(240,192,96,0.32)] bg-[rgba(240,192,96,0.14)] px-2 py-0.5 text-[#f3c975] backdrop-blur-sm" style={{ boxShadow: "0 0 8px rgba(240,192,96,0.12)" }}>{localizedWeaponKind}</span>
                    )}
                  </div>
                </div>
              </div>
              {/* Gold separator line */}
              <div className="mx-4 h-px bg-gradient-to-r from-[rgba(203,132,46,0.5)] via-[rgba(203,132,46,0.15)] to-transparent" />
            </div>

            <div className="relative flex h-full w-full flex-1 items-center justify-center p-8 pt-20 md:p-12 md:pt-20">
              <SmartImage
                bases={weaponImageBases}
                alt={displayName}
                className="relative z-10 h-full w-full max-h-[300px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-out hover:scale-[1.02] md:max-h-[90%]"
                fallback={<span className="text-white opacity-30">{weapon.image}</span>}
              />
            </div>
          </div>

          <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 pb-12 md:max-h-full md:pb-5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[rgba(255,255,255,0.2)] [&::-webkit-scrollbar]:w-1.5">
            {/* Enhancement sliders card */}
            <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.65)] shadow-lg backdrop-blur-md">
              <div className="border-b border-[rgba(255,255,255,0.06)] px-4 py-2.5">
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{enhancementLabel}</p>
              </div>
              <div className="flex flex-col gap-3 p-4">
                <div className="flex items-center gap-3">
                  <span className="w-[76px] shrink-0 rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.08)] px-2 py-1.5 text-center text-[12px] font-bold tracking-wide text-white shadow-sm">
                    {levelShortLabel}&nbsp;{level}
                  </span>
                  <div className="flex-1">
                    <DetailSlider min={1} max={80} value={level} onChange={setLevel} />
                  </div>
                </div>

                {!isConsonanceWeapon && (
                  <div className="flex items-center gap-3">
                    <span className="w-[76px] shrink-0 rounded-lg border border-[rgba(203,132,46,0.35)] bg-[rgba(203,132,46,0.14)] px-2 py-1.5 text-center text-[12px] font-bold tracking-wide text-[#cb842e] shadow-sm">
                      {smelt === 1 ? baseLabel : `✦ ${smelt - 1}`}
                    </span>
                    <div className="flex-1">
                      <DetailSlider min={1} max={6} value={smelt} onChange={setSmelt} />
                    </div>
                  </div>
                )}
              </div>
            </div>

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

            <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.65)] shadow-lg backdrop-blur-md">
              <div className="flex items-center justify-between gap-3 border-b border-[rgba(255,255,255,0.06)] px-4 py-3" style={{ borderLeft: "3px solid rgba(203,132,46,0.8)" }}>
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">{baseAttributesLabel}</h2>

                {hasSkillBasedModifiers && (
                  <button
                    type="button"
                    onClick={() =>
                      setSkillEffectOverrides((prev) => ({
                        ...prev,
                        [weapon.id]: !(prev[weapon.id] ?? applyWeaponSkillEffectsByDefault),
                      }))
                    }
                    className="inline-flex items-center gap-2 rounded-md border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] transition-all"
                    style={{
                      borderColor: shouldApplySkillEffects ? "rgba(240,192,96,0.42)" : "rgba(255,255,255,0.12)",
                      background: shouldApplySkillEffects
                        ? "linear-gradient(135deg, rgba(90,61,18,0.42) 0%, rgba(62,38,18,0.28) 100%)"
                        : "rgba(255,255,255,0.04)",
                      boxShadow: shouldApplySkillEffects ? "0 0 12px rgba(203,132,46,0.18)" : "none",
                      color: "white",
                    }}
                    title={shouldApplySkillEffects ? disableSkillEffectsLabel : enableSkillEffectsLabel}
                  >
                    <span>{applySkillLabel}</span>
                    <span
                      className="inline-flex min-w-[28px] items-center justify-center rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.12em]"
                      style={{
                        color: shouldApplySkillEffects ? "#1f1307" : "rgba(255,255,255,0.7)",
                        background: shouldApplySkillEffects ? "rgba(255,214,112,0.95)" : "rgba(255,255,255,0.08)",
                      }}
                    >
                      {shouldApplySkillEffects ? toggleOnLabel : toggleOffLabel}
                    </span>
                  </button>
                )}
              </div>
              <div className="p-4">

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2">
                  {atkIsModified ? (
                    <FloatingTooltip
                      preferredPlacement="left"
                      tooltipClassName="w-64"
                      content={atkIsPreferenceModified
                        ? (
                          <div className="space-y-1.5">
                            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--accent-gold)]">{preferenceBonusLabel}</p>
                            <p className="text-sm font-bold leading-snug text-white">{formatStatNumber(skillAdjustedAtkRaw, skillAttributeDecimals)} {"->"} {atkDisplay}</p>
                            <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.88)]">{preferenceDescriptionLabel}</p>
                            <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.74)]">{bonusAddedTemplate.replace("{value}", formatStatNumber(preferenceBonus, skillAttributeDecimals))}</p>
                          </div>
                        )
                        : renderStatTooltipContent(
                          localizedAttackStatLabel,
                          formatStatNumber(atkRaw, skillAttributeDecimals),
                          atkDisplay,
                          formatModifierText(skillStatModifiers.ATK, skillAttributeDecimals),
                          changeAppliedLabel
                        )}
                    >
                      <div className="relative col-span-1 flex cursor-help flex-col gap-0.5 rounded-lg border border-[rgba(240,192,96,0.18)] bg-[rgba(203,132,46,0.08)] px-3 py-2 pr-8" style={{ boxShadow: "inset 0 0 0 1px rgba(203,132,46,0.12)" }}>
                        <span className="text-[9px] uppercase tracking-widest text-[var(--text-muted)] opacity-80">{localizedAttackStatLabel}</span>
                        <span className="inline-flex items-center gap-1 font-display text-2xl font-bold text-[#f3c975] drop-shadow-[0_0_10px_rgba(240,192,96,0.4)]">
                          {atkDisplay}
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[rgba(240,192,96,0.35)] bg-[rgba(240,192,96,0.12)] text-[9px] font-black leading-none text-[var(--accent-gold)]">?</span>
                        </span>
                      </div>
                    </FloatingTooltip>
                  ) : (
                    <div className="col-span-1 flex flex-col gap-0.5 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.28)] px-3 py-2">
                      <span className="text-[9px] uppercase tracking-widest text-[var(--text-muted)] opacity-80">{localizedAttackStatLabel}</span>
                      <span className="font-display text-2xl font-bold text-[#f3c975] drop-shadow-[0_0_10px_rgba(240,192,96,0.3)]">{atkDisplay}</span>
                    </div>
                  )}

                  <div className="col-span-1 flex flex-col justify-center gap-0.5 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.28)] px-3 py-2">
                    <span className="text-[9px] uppercase tracking-widest text-[var(--text-muted)] opacity-80">{expToNextLabel}</span>
                    <span className="text-base font-bold text-[#e5e7eb]">{levelData.expMax.toLocaleString()}</span>
                  </div>

                  {statsGrid.map((stat) => {
                    const statCard = (
                      <div
                        key={stat.label}
                        className={`relative flex flex-col gap-0.5 rounded-lg border px-3 py-2 transition-colors ${stat.isSkillModified ? "cursor-help border-[rgba(240,192,96,0.16)] bg-[rgba(203,132,46,0.06)]" : "border-[rgba(255,255,255,0.05)] bg-[rgba(0,0,0,0.22)] hover:bg-[rgba(255,255,255,0.03)]"}`}
                      >
                        <span className="truncate text-[9px] uppercase tracking-wider text-[var(--text-muted)] opacity-80">{stat.label}</span>
                        <span className={`inline-flex items-center gap-1 text-base font-bold ${stat.isSkillModified ? "text-[#f3c975]" : "text-[#f3f4f6]"}`}>
                          {stat.value}
                          {stat.isSkillModified && (
                            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[rgba(240,192,96,0.35)] bg-[rgba(240,192,96,0.12)] text-[9px] font-black leading-none text-[var(--accent-gold)]">?</span>
                          )}
                        </span>
                      </div>
                    );
                    if (!stat.isSkillModified || !stat.tooltip) return statCard;
                    return (
                      <FloatingTooltip key={stat.label} preferredPlacement="left" tooltipClassName="w-64" content={renderStatTooltipContent(stat.label, stat.baseValue, stat.value, stat.modifierText ?? "", changeAppliedLabel)}>
                        {statCard}
                      </FloatingTooltip>
                    );
                  })}
                </div>
              </div>
            </div>

            {multipliers && multipliers.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.65)] shadow-lg backdrop-blur-md">
                <div className="border-b border-[rgba(255,255,255,0.06)] px-4 py-3" style={{ borderLeft: "3px solid rgba(255,255,255,0.25)" }}>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">{multipliersLabel}</h2>
                </div>
                <div className="grid grid-cols-1 gap-px bg-[rgba(255,255,255,0.03)] p-0 sm:grid-cols-2">
                  {multipliers.map((multiplier, index) => {
                    const label = t(`attributes.${multiplier.label}`) || multiplier.label;
                    const suffix = multiplier.suffix ? (t(`attributes.${multiplier.suffix}`) || multiplier.suffix) : "";
                    return (
                      <div
                        key={index}
                        className="group flex items-center justify-between bg-[rgba(25,18,45,0.65)] px-4 py-2.5 transition-colors hover:bg-[rgba(255,255,255,0.04)]"
                      >
                        <span className="mr-2 truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] transition-colors group-hover:text-white">
                          {label}
                        </span>
                        <span className="shrink-0 text-sm font-bold text-white drop-shadow-sm group-hover:text-[var(--accent-gold)]">
                          {multiplier.value}{multiplier.isPercentage ? "%" : ""}{suffix ? ` ${suffix}` : ""}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
