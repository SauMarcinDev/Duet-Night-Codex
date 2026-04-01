"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Character, Weapon } from "@/types";
import { getLevelData, CHAR_EXP_TABLE } from "@/data/shared/GameLevelData";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { getCharacterImageBases } from "@/lib/media";
import { createTranslator } from "@/lib/i18n";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { CharacterSidebarPanel } from "@/components/codex/details/character/CharacterSidebarPanel";
import { CharacterStatsPanel } from "@/components/codex/details/character/CharacterStatsPanel";
import { CharacterSkillTrainingSection } from "@/components/codex/details/character/CharacterSkillTrainingSection";
import { CharacterIntronSection } from "@/components/codex/details/character/CharacterIntronSection";
import { CharacterConsonanceSection } from "@/components/codex/details/character/CharacterConsonanceSection";
import { usePersistedCharacterSkin } from "@/components/codex/hooks/usePersistedCharacterSkin";
import { ReleaseNoticeBanner, ReleaseNoticeToggleBadge } from "@/components/codex/ReleaseStatusIndicators";
import { getNormalizedReleaseStatus } from "@/lib/release";
import { getCharacterActiveBoostTotals } from "@/components/codex/details/character/skillTrainingBoosts";
import {
  getCharacterSkinChipLabel,
  getCharacterSkinImages,
  getLocalizedCharacterSkinDescription,
  getLocalizedCharacterSkinName,
} from "@/lib/characters";

const ELEMENT_ATK_MAP: Record<string, string> = {
  Pyro: "ATK_Fire.name",
  Hydro: "ATK_Water.name",
  Anemo: "ATK_Wind.name",
  Electro: "ATK_Thunder.name",
  Lumino: "ATK_Light.name",
  Umbro: "ATK_Dark.name",
};

const CHARACTER_SECTION_STORAGE_KEY = "dnacodex.character-sections:v1";
const PROFILE_TABS = ["Skills", "Introns", "Profile", "Ascension"];
const TAB_LABEL_KEYS: Record<string, string> = {
  Profile: "ui.characterDetail.tabs.Profile",
  Skills: "ui.characterDetail.tabs.Skills",
  Consonance: "ui.characterDetail.tabs.Consonance",
  Introns: "ui.characterDetail.tabs.Introns",
  Ascension: "ui.characterDetail.tabs.Ascension",
};
const TAB_TO_SECTION_PARAM: Record<string, string> = {
  Skills: "skills",
  Consonance: "consonance",
  Introns: "introns",
  Profile: "profile",
  Ascension: "ascension",
};
const SECTION_PARAM_TO_TAB: Record<string, string> = Object.fromEntries(
  Object.entries(TAB_TO_SECTION_PARAM).map(([tab, section]) => [section, tab]),
);

function getStoredCharacterSections(): Record<string, string> {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.localStorage.getItem(CHARACTER_SECTION_STORAGE_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed as Record<string, string> : {};
  } catch {
    return {};
  }
}

function persistCharacterSection(internalName: string, section: string) {
  if (typeof window === "undefined") return;

  try {
    const current = getStoredCharacterSections();
    current[internalName.toLowerCase()] = section;
    window.localStorage.setItem(CHARACTER_SECTION_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage write failures such as private mode quota errors.
  }
}

export function CharacterDetailClient({
  character,
  consonanceWeapon,
  dictionary,
  initialSkinId,
}: {
  character: Character;
  consonanceWeapon?: Weapon | null;
  dictionary: Record<string, unknown>;
  initialSkinId?: string | null;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = createTranslator(dictionary);
  const { skillAttributeDecimals } = useCodexSettings();
  const [activeTab, setActiveTab] = useState("Skills");
  const [level, setLevel] = useState(80);
  const [now, setNow] = useState<Date | null>(null);
  const { selectedSkinId, setSelectedSkinId } = usePersistedCharacterSkin(
    character.internalName.toLowerCase(),
    character.skins,
    initialSkinId
  );
  const [skillLevels, setSkillLevels] = useState<Record<number, number>>({
    [character.characterSkillTree.combatLine.combatSkill.id]: 10,
    [character.characterSkillTree.ultimateLine.ultimateSkill.id]: 10,
    [character.characterSkillTree.passiveLine.corePassive.id]: 10,
  });
  const [activeBoostIds, setActiveBoostIds] = useState<Record<number, boolean>>({});

  const levelData = getLevelData(level, "char") ?? { mult: 1, vol: 20, expMax: 0 };

  const totalExp = useMemo(() => {
    let sum = 0;
    for (let i = 1; i <= level; i++) sum += CHAR_EXP_TABLE[i] || 0;
    return sum;
  }, [level]);

  const selectedImages = useMemo(
    () => getCharacterSkinImages(character, selectedSkinId),
    [character, selectedSkinId]
  );

  const miniSplashBases = useMemo(
    () => getCharacterImageBases(character.internalName, character.images.miniSplash),
    [character.images.miniSplash, character.internalName]
  );
  const splashBases = useMemo(
    () => getCharacterImageBases(character.internalName, selectedImages.splash),
    [character.internalName, selectedImages.splash]
  );
  const profileTabs = useMemo(
    () => (character.consonanceWeapon && consonanceWeapon
      ? ["Skills", "Consonance", "Introns", "Profile", "Ascension"]
      : PROFILE_TABS),
    [character.consonanceWeapon, consonanceWeapon]
  );

  const activeBoostTotals = useMemo(
    () => getCharacterActiveBoostTotals(character, activeBoostIds),
    [character, activeBoostIds]
  );

  const currentStats = useMemo(
    () => {
      const hpBoostMultiplier = 1 + (activeBoostTotals.HP ?? 0) / 100;
      const atkBoostMultiplier = 1 + (activeBoostTotals.ATK ?? 0) / 100;
      const defBoostMultiplier = 1 + (activeBoostTotals.DEF ?? 0) / 100;
      const shieldBoostMultiplier = 1 + (activeBoostTotals.Shield ?? 0) / 100;
      const sanityBoostMultiplier = 1 + (activeBoostTotals.Sanity ?? 0) / 100;

      return {
        hp: Math.round(character.baseStats.hp * levelData.mult * hpBoostMultiplier),
        atk: character.baseStats.atk * levelData.mult * atkBoostMultiplier,
        def: character.baseStats.def * defBoostMultiplier,
        shield: Math.round(character.baseStats.shield * levelData.mult * shieldBoostMultiplier),
        sanity: Math.round(character.baseStats.sanity * sanityBoostMultiplier),
      };
    },
    [activeBoostTotals, character.baseStats, levelData.mult]
  );

  const releaseStatus = useMemo(
    () => getNormalizedReleaseStatus(character, now),
    [character, now]
  );
  const activeSkin = useMemo(
    () => character.skins?.find((skin) => skin.id === selectedSkinId) ?? null,
    [character.skins, selectedSkinId]
  );
  const activeSkinName = useMemo(
    () => (activeSkin ? getLocalizedCharacterSkinName(dictionary, activeSkin) : null),
    [activeSkin, dictionary]
  );
  const activeSkinDescription = useMemo(
    () => (activeSkin ? getLocalizedCharacterSkinDescription(dictionary, activeSkin) : null),
    [activeSkin, dictionary]
  );
  const skinOptions = useMemo(
    () => [
      {
        id: null,
        label: t("ui.labels.base") || "Base",
        title: t("ui.labels.base") || "Base",
      },
      ...((character.skins ?? []).map((skin) => ({
        id: skin.id,
        label: getCharacterSkinChipLabel(skin.id),
        title: getLocalizedCharacterSkinName(dictionary, skin) || getCharacterSkinChipLabel(skin.id),
      }))),
    ],
    [character.skins, dictionary, t]
  );

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setNow(new Date());
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  const handleSkillLevelChange = (id: number, val: number) => {
    setSkillLevels((prev) => ({ ...prev, [id]: val }));
  };
  const handleBoostToggle = (id: number) => {
    setActiveBoostIds((current) => ({
      ...current,
      [id]: !current[id],
    }));
  };
  const updateDetailQuery = useCallback((updates: { skinId?: string | null; sectionTab?: string | null }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (updates.skinId !== undefined) {
      if (updates.skinId) {
        params.set("skin", updates.skinId);
      } else {
        params.delete("skin");
      }
    }

    if (updates.sectionTab !== undefined) {
      const section = updates.sectionTab ? TAB_TO_SECTION_PARAM[updates.sectionTab] : null;
      if (section) {
        params.set("section", section);
      } else {
        params.delete("section");
      }
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  const handleSkinSelect = useCallback((skinId: string | null) => {
    setSelectedSkinId(skinId);
    updateDetailQuery({ skinId });
  }, [setSelectedSkinId, updateDetailQuery]);

  const handleTabSelect = useCallback((tab: string) => {
    setActiveTab(tab);
    const section = TAB_TO_SECTION_PARAM[tab];
    if (section) {
      persistCharacterSection(character.internalName, section);
    }
    updateDetailQuery({ sectionTab: tab });
  }, [character.internalName, updateDetailQuery]);

  useEffect(() => {
    const requestedSection = searchParams.get("section")?.toLowerCase() ?? null;
    const tabFromQuery = requestedSection ? SECTION_PARAM_TO_TAB[requestedSection] : null;
    const storedSections = getStoredCharacterSections();
    const storedSection = storedSections[character.internalName.toLowerCase()];
    const tabFromStorage = storedSection ? SECTION_PARAM_TO_TAB[storedSection] : null;
    const preferredTab = tabFromQuery ?? tabFromStorage ?? "Skills";
    const nextTab = profileTabs.includes(preferredTab) ? preferredTab : (profileTabs[0] ?? "Skills");

    const frameId = window.requestAnimationFrame(() => {
      setActiveTab((current) => (current === nextTab ? current : nextTab));
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [character.internalName, profileTabs, searchParams]);

  return (
    <>
      <ReleaseNoticeBanner
        badgeKind={releaseStatus.badgeKind}
        releaseDate={releaseStatus.releaseDate}
        noticeKey={`character:${character.internalName.toLowerCase()}`}
      />
      <section className="relative min-h-[calc(100vh-70px)] overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[var(--panel-bg)] px-1.5 pb-1.5 pt-0 sm:p-4">
      {/* Splash art — locked to a fixed viewport-height window so it never moves when panels below expand */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden overflow-hidden xl:flex" style={{ height: "calc(100vh - 70px)" }}>
        <div className="relative h-full w-full">
          <SmartImage
            bases={splashBases}
            alt={`${character.internalName} splash`}
            className="h-full w-full object-contain object-center scale-110"
            fallback={null}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,var(--panel-bg)_70%)]" />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 items-start gap-2 sm:gap-4 xl:grid-cols-[300px_1fr_400px]">
          <CharacterSidebarPanel
            character={character}
            t={t}
            miniSplashBases={miniSplashBases}
            iconBases={getCharacterImageBases(character.internalName, character.images.icon)}
            profileTabs={profileTabs}
            tabLabelKeys={TAB_LABEL_KEYS}
            activeTab={activeTab}
            setActiveTab={handleTabSelect}
            skinOptions={skinOptions}
            selectedSkinId={selectedSkinId}
            onSkinSelect={handleSkinSelect}
            activeSkinName={activeSkinName}
            activeSkinDescription={activeSkinDescription}
            releaseNoticeBadge={
              <ReleaseNoticeToggleBadge
                badgeKind={releaseStatus.badgeKind}
                releaseDate={releaseStatus.releaseDate}
                noticeKey={`character:${character.internalName.toLowerCase()}`}
              />
            }
        />

        <div className="hidden xl:block" />

        <CharacterStatsPanel
          character={character}
          t={t}
          level={level}
          onLevelChange={setLevel}
          currentStats={currentStats}
          stepExp={levelData.expMax}
          totalExp={totalExp}
          elementAtkLabel={t(ELEMENT_ATK_MAP[character.element]) || "ATK"}
          atkFractionDigits={skillAttributeDecimals}
        />
      </div>

      {activeTab === "Skills" && (
        <CharacterSkillTrainingSection
          character={character}
          t={t}
          skillLevels={skillLevels}
          onSkillLevelChange={handleSkillLevelChange}
          activeBoostIds={activeBoostIds}
          activeBoostTotals={activeBoostTotals}
          onToggleBoost={handleBoostToggle}
        />
      )}

      {activeTab === "Introns" && (
        <CharacterIntronSection character={character} t={t} />
      )}

      {activeTab === "Consonance" && consonanceWeapon && (
        <CharacterConsonanceSection
          character={character}
          weapon={consonanceWeapon}
          dictionary={dictionary}
          t={t}
          level={level}
          atkFractionDigits={skillAttributeDecimals}
        />
      )}

      {activeTab === "Profile" && (
        <div className="mt-6 w-full rounded-xl border border-dashed border-[rgba(255,255,255,0.05)] bg-[rgba(25,18,45,0.75)] p-6 text-center backdrop-blur-md sm:mt-8 sm:p-12">
          <p className="text-sm uppercase tracking-wider text-[var(--text-muted)] opacity-60">
            {t("ui.characterDetail.sync.profile") || "Profile Database Synchronizing..."}
          </p>
        </div>
      )}

      {activeTab === "Ascension" && (
        <div className="mt-6 w-full rounded-xl border border-dashed border-[rgba(255,255,255,0.05)] bg-[rgba(25,18,45,0.75)] p-6 text-center backdrop-blur-md sm:mt-8 sm:p-12">
          <p className="text-sm uppercase tracking-wider text-[var(--text-muted)] opacity-60">
            {t("ui.characterDetail.sync.ascension") || "Ascension Materials Synchronizing..."}
          </p>
        </div>
      )}
      </section>
    </>
  );
}
