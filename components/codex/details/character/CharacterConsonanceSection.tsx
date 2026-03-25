"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { getLevelData } from "@/data/shared/GameLevelData";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { FloatingTooltip } from "@/components/codex/details/common/FloatingTooltip";
import { getGenericEntityImageBases } from "@/lib/media";
import { getNestedTranslation, localizePath } from "@/lib/i18n";
import { getLocalizedWeaponType, matchesWeaponPreference } from "@/lib/weapons";
import { Character, Weapon } from "@/types";
import { WEAPON_ICON_MAP } from "@/components/codex/archive/archiveGridIcons";

type Translator = (key: string, params?: Record<string, string | number>) => string | null;

type CharacterConsonanceSectionProps = {
  character: Character;
  weapon: Weapon;
  dictionary: Record<string, unknown>;
  t: Translator;
  level: number;
  atkFractionDigits: number;
};

function formatValue(value: number, fractionDigits = 0, suffix = ""): string {
  const rounded = Number(value.toFixed(fractionDigits));
  const text = Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(fractionDigits);
  return `${text}${suffix}`;
}

export function CharacterConsonanceSection({
  character,
  weapon,
  dictionary,
  t,
  level,
  atkFractionDigits,
}: CharacterConsonanceSectionProps) {
  const currentLocale = useCurrentLocale();
  const [applyPreference, setApplyPreference] = useState(false);
  const levelData = getLevelData(level, "weapon") ?? { mult: 1, vol: 20, expMax: 0 };
  const name = getNestedTranslation(dictionary, `weapon.${weapon.id}.name`) || (typeof weapon.name === "string" ? weapon.name : `Weapon ${weapon.id}`);
  const description = getNestedTranslation(dictionary, `weapon.${weapon.id}.description`) || "";
  const localizedWeaponType = getLocalizedWeaponType(dictionary, weapon.type) || weapon.type;
  const localizedAttackType = getNestedTranslation(
    dictionary,
    `attackTypes.${weapon.attackType}`,
    weapon.attackType
  ) || weapon.attackType;
  const levelShortLabel = t("ui.weaponDetail.levelShort") || "Lv.";
  const localizedCharacterName = t("name") || character.internalName;
  const imageBases = [
    ...getGenericEntityImageBases("weapons", weapon.image),
    ...getGenericEntityImageBases("weapons", weapon.icon),
  ];
  const matchesPreference =
    matchesWeaponPreference(character.preferredMelee, weapon.type)
    || matchesWeaponPreference(character.preferredRanged, weapon.type);
  const baseAtk = weapon.stats.atk * levelData.mult;
  const preferenceBonus = matchesPreference && applyPreference ? baseAtk * 0.2 : 0;
  const finalAtk = baseAtk + preferenceBonus;

  const attackStatLabel = t(`attributes.ATK_${weapon.attackType}`) || `${weapon.attackType} ATK`;
  const attackTooltip = useMemo(
    () => (
      <div className="space-y-1.5">
        <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--accent-gold)]">
          {t("ui.characterDetail.consonance.preferenceBonus") || "Preference Bonus"}
        </p>
        <p className="text-sm font-bold leading-snug text-white">
          {formatValue(baseAtk, atkFractionDigits)} {"->"} {formatValue(finalAtk, atkFractionDigits)}
        </p>
        <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.88)]">
          {t("ui.characterDetail.consonance.preferenceDescription") || "Character weapon preference applies +20% ATK to this Consonance Weapon."}
        </p>
        <p className="text-xs font-semibold leading-relaxed text-[rgba(235,228,255,0.74)]">
          {(t("ui.characterDetail.consonance.bonusAdded") || "Bonus added: +{value}")
            .replace("{value}", formatValue(preferenceBonus, atkFractionDigits))}
        </p>
      </div>
    ),
    [atkFractionDigits, baseAtk, finalAtk, preferenceBonus, t]
  );

  const statCards = [
    {
      label: attackStatLabel,
      value: formatValue(finalAtk, atkFractionDigits),
      isPreferenceModified: matchesPreference && applyPreference,
    },
    {
      label: t("attributes.CRI") || "CRIT Chance",
      value: formatValue(weapon.stats.critChance, 0, "%"),
    },
    {
      label: t("attributes.CRD") || "CRIT Damage",
      value: formatValue(weapon.stats.critDamage, 0, "%"),
    },
    {
      label: t("attributes.AttackSpeed") || "ATK Speed",
      value: formatValue(weapon.stats.atkSpeed),
    },
    {
      label: t("attributes.TriggerProbability") || "Trigger Probability",
      value: formatValue(weapon.stats.triggerProb, 0, "%"),
    },
  ];

  if ("atkRange" in weapon.stats && weapon.stats.atkRange != null) {
    statCards.push({
      label: t("attributes.AttackRange") || "ATK Range",
      value: formatValue(weapon.stats.atkRange),
    });
  }

  if ("multishot" in weapon.stats && weapon.stats.multishot != null) {
    statCards.push({
      label: t("attributes.MultiShoot") || "Multishot",
      value: formatValue(weapon.stats.multishot),
    });
  }

  if ("magCapacity" in weapon.stats && weapon.stats.magCapacity != null) {
    statCards.push({
      label: t("attributes.MagazineCapacity") || "Mag Capacity",
      value: formatValue(weapon.stats.magCapacity),
    });
  }

  if ("maxAmmo" in weapon.stats && weapon.stats.maxAmmo != null) {
    statCards.push({
      label: t("attributes.BulletMax") || "Max Ammo",
      value: formatValue(weapon.stats.maxAmmo),
    });
  }

  if ("ammoConversion" in weapon.stats && weapon.stats.ammoConversion != null) {
    statCards.push({
      label: t("attributes.BulletConver") || "Ammo Conversion Rate",
      value: formatValue(weapon.stats.ammoConversion, 0, "%"),
    });
  }

  return (
    <section className="mt-8 rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(25,18,45,0.7)] p-4 shadow-2xl backdrop-blur-md">
      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <div className="relative overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.22)] p-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(240,192,96,0.14),transparent_60%)]" />
          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  {t("ui.characterDetail.consonance.heading") || "Consonance Weapon"}
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-white">{name}</h2>
              </div>
              {WEAPON_ICON_MAP[weapon.type] && (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.32)]">
                  <SmartImage
                    bases={[`/common/weapon_type/${WEAPON_ICON_MAP[weapon.type]}`]}
	                    alt={localizedWeaponType}
                    width={28}
                    height={28}
                    formats={["svg"]}
                    className="opacity-90"
                  />
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgba(255,255,255,0.72)]">
              <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)] px-2 py-1">
                {levelShortLabel} {level}
              </span>
              <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)] px-2 py-1">
	                {localizedWeaponType}
              </span>
              <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)] px-2 py-1">
                {localizedAttackType}
              </span>
            </div>

            <div className="relative mt-5 flex min-h-[260px] flex-1 items-center justify-center">
              <SmartImage
                bases={imageBases}
                alt={name}
                className="h-full w-full object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.75)]"
                fallback={<span className="text-sm text-[rgba(255,255,255,0.34)]">{weapon.image}</span>}
              />
            </div>

            <div className="mt-4 space-y-3 rounded-xl border border-[rgba(240,192,96,0.16)] bg-[rgba(240,192,96,0.06)] p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgba(255,255,255,0.7)]">
                {t("ui.characterDetail.consonance.syncedNote") || "Synced to character level. Cannot be swapped or enhanced separately."}
              </p>
              {matchesPreference && (
                <div className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.16)] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[rgba(255,255,255,0.55)]">
                        {t("ui.characterDetail.consonance.weaponPreference") || "Weapon Preference"}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[rgba(255,255,255,0.84)]">
                        {t("ui.characterDetail.consonance.preferenceSummary", {
                          name: localizedCharacterName,
                        }) || `${localizedCharacterName} matches this weapon type and can gain +20% ATK.`}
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
                      title={applyPreference
                        ? (t("ui.characterDetail.consonance.disablePreferenceBonus") || "Disable preference ATK bonus")
                        : (t("ui.characterDetail.consonance.enablePreferenceBonus") || "Enable preference ATK bonus")}
                    >
                      <span>{t("ui.characterDetail.consonance.applyPreference") || "Apply Preference"}</span>
                      <span
                        className="inline-flex min-w-[28px] items-center justify-center rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.12em]"
                        style={{
                          color: applyPreference ? "#1f1307" : "rgba(255,255,255,0.7)",
                          background: applyPreference ? "rgba(255,214,112,0.95)" : "rgba(255,255,255,0.08)",
                        }}
                      >
                        {applyPreference
                          ? (t("ui.characterDetail.consonance.toggleOn") || "On")
                          : (t("ui.characterDetail.consonance.toggleOff") || "Off")}
                      </span>
                    </button>
                  </div>
                </div>
              )}
              <Link
                href={localizePath(currentLocale, `/archive/weapons/${weapon.id}`)}
                className="inline-flex items-center rounded-lg border border-[rgba(240,192,96,0.24)] bg-[rgba(240,192,96,0.12)] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-gold)] transition-colors hover:bg-[rgba(240,192,96,0.18)]"
              >
                {t("ui.characterDetail.consonance.openWeaponDetail") || "Open Full Weapon Detail"}
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(20,14,35,0.72)] p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                {t("ui.characterDetail.consonance.baseStats") || "Base Stats"}
              </h3>
              {matchesPreference && (
                <span className="rounded border border-[rgba(240,192,96,0.18)] bg-[rgba(240,192,96,0.08)] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[rgba(255,220,148,0.88)]">
                  {t("ui.characterDetail.consonance.preferenceAtkBadge") || "Preference +20% ATK"}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
              {statCards.map((stat) => (
                stat.isPreferenceModified ? (
                  <FloatingTooltip
                    key={stat.label}
                    preferredPlacement="left"
                    tooltipClassName="w-64"
                    content={attackTooltip}
                  >
                    <div className="cursor-help rounded-lg border border-[rgba(240,192,96,0.18)] bg-[rgba(240,192,96,0.08)] px-3 py-2">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {stat.label}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xl font-bold text-[#f3c975]">
                        {stat.value}
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[rgba(240,192,96,0.35)] bg-[rgba(240,192,96,0.12)] text-[9px] font-black leading-none text-[var(--accent-gold)]">
                          ?
                        </span>
                      </p>
                    </div>
                  </FloatingTooltip>
                ) : (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] px-3 py-2"
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xl font-bold text-white">{stat.value}</p>
                  </div>
                )
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(20,14,35,0.72)] p-4">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-white">
              {t("ui.characterDetail.consonance.description") || "Description"}
            </h3>
            <div className="rounded-lg border border-[rgba(255,255,255,0.05)] bg-[rgba(0,0,0,0.22)] px-4 py-3 text-[13px] leading-relaxed text-[rgba(255,255,255,0.85)]">
              {description
                ? <FormattedText text={description} />
                : <span className="italic opacity-50">{t("ui.characterDetail.consonance.descriptionPending") || "Description pending"}</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
