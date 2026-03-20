"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import {
  DEFAULT_CODEX_SETTINGS,
  parsePersistedCodexSettings,
  PersistedCodexSettings,
  SETTINGS_STORAGE_KEY,
} from "@/lib/codex-persistence";

const MIN_DECIMALS = 0;
const MAX_DECIMALS = 4;
const DEFAULT_DECIMALS = DEFAULT_CODEX_SETTINGS.skillAttributeDecimals;

type CodexSettingsContextValue = {
  skillAttributeDecimals: number;
  setSkillAttributeDecimals: (value: number) => void;
  minSkillAttributeDecimals: number;
  maxSkillAttributeDecimals: number;
  applyWeaponSkillEffectsByDefault: boolean;
  setApplyWeaponSkillEffectsByDefault: (value: boolean) => void;
  showUnreleasedContent: boolean;
  setShowUnreleasedContent: (value: boolean) => void;
  showInternalIds: boolean;
  setShowInternalIds: (value: boolean) => void;
  showInternalNames: boolean;
  setShowInternalNames: (value: boolean) => void;
  showWedgesSimpleName: boolean;
  setShowWedgesSimpleName: (value: boolean) => void;
  useTrackShapeAsName: boolean;
  setUseTrackShapeAsName: (value: boolean) => void;
  useVividRarityTheme: boolean;
  setUseVividRarityTheme: (value: boolean) => void;
  highContrast: boolean;
  setHighContrast: (value: boolean) => void;
  compactCards: boolean;
  setCompactCards: (value: boolean) => void;
  hasLoadedSettings: boolean;
};

const CodexSettingsContext = createContext<CodexSettingsContextValue | null>(null);
const useHydratingLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function clampDecimals(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_DECIMALS;
  return Math.min(MAX_DECIMALS, Math.max(MIN_DECIMALS, Math.round(value)));
}

function getInitialCodexSettings(initialSettings?: PersistedCodexSettings): PersistedCodexSettings {
  const fallbackSettings = initialSettings ?? DEFAULT_CODEX_SETTINGS;
  if (typeof window === "undefined") return fallbackSettings;

  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    return raw ? parsePersistedCodexSettings(JSON.parse(raw)) : fallbackSettings;
  } catch {
    return fallbackSettings;
  }
}

export function CodexSettingsProvider({
  children,
  initialSettings,
}: {
  children: React.ReactNode;
  initialSettings?: PersistedCodexSettings;
}) {
  const resolvedInitialSettings = getInitialCodexSettings(initialSettings);
  const [skillAttributeDecimals, setSkillAttributeDecimalsState] = useState(resolvedInitialSettings.skillAttributeDecimals);
  const [applyWeaponSkillEffectsByDefault, setApplyWeaponSkillEffectsByDefault] = useState(resolvedInitialSettings.applyWeaponSkillEffectsByDefault);
  const [showUnreleasedContent, setShowUnreleasedContent] = useState(resolvedInitialSettings.showUnreleasedContent);
  const [showInternalIds, setShowInternalIds] = useState(resolvedInitialSettings.showInternalIds);
  const [showInternalNames, setShowInternalNames] = useState(resolvedInitialSettings.showInternalNames);
  const [showWedgesSimpleName, setShowWedgesSimpleName] = useState(resolvedInitialSettings.showWedgesSimpleName);
  const [useTrackShapeAsName, setUseTrackShapeAsName] = useState(resolvedInitialSettings.useTrackShapeAsName);
  const [useVividRarityTheme, setUseVividRarityTheme] = useState(resolvedInitialSettings.useVividRarityTheme);
  const [highContrast, setHighContrast] = useState(resolvedInitialSettings.highContrast);
  const [compactCards, setCompactCards] = useState(resolvedInitialSettings.compactCards);
  const [hasLoadedSettings, setHasLoadedSettings] = useState(typeof window !== "undefined");

  const setSkillAttributeDecimals = (value: number) => {
    const nextValue = clampDecimals(value);
    setSkillAttributeDecimalsState(nextValue);
  };

  useHydratingLayoutEffect(() => {
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) {
        setHasLoadedSettings(true);
        return;
      }

      const parsedSettings = parsePersistedCodexSettings(JSON.parse(raw));

      setSkillAttributeDecimalsState(clampDecimals(parsedSettings.skillAttributeDecimals));
      setApplyWeaponSkillEffectsByDefault(parsedSettings.applyWeaponSkillEffectsByDefault);
      setShowUnreleasedContent(parsedSettings.showUnreleasedContent);
      setShowInternalIds(parsedSettings.showInternalIds);
      setShowInternalNames(parsedSettings.showInternalNames);
      setShowWedgesSimpleName(parsedSettings.showWedgesSimpleName);
      setUseTrackShapeAsName(parsedSettings.useTrackShapeAsName);
      setUseVividRarityTheme(parsedSettings.useVividRarityTheme);
      setHighContrast(parsedSettings.highContrast);
      setCompactCards(parsedSettings.compactCards);
    } catch {
      // Ignore malformed persisted settings and keep defaults.
    } finally {
      setHasLoadedSettings(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedSettings) return;

    try {
      const persistedSettings: PersistedCodexSettings = {
        skillAttributeDecimals,
        applyWeaponSkillEffectsByDefault,
        showUnreleasedContent,
        showInternalIds,
        showInternalNames,
        showWedgesSimpleName,
        useTrackShapeAsName,
        useVividRarityTheme,
        highContrast,
        compactCards,
      };

      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(persistedSettings));
    } catch {
      // Ignore persistence errors (e.g. private mode or storage quota).
    }
  }, [applyWeaponSkillEffectsByDefault, compactCards, hasLoadedSettings, highContrast, showInternalIds, showInternalNames, showUnreleasedContent, showWedgesSimpleName, skillAttributeDecimals, useTrackShapeAsName, useVividRarityTheme]);

  const value = useMemo<CodexSettingsContextValue>(
    () => ({
      skillAttributeDecimals,
      setSkillAttributeDecimals,
      minSkillAttributeDecimals: MIN_DECIMALS,
      maxSkillAttributeDecimals: MAX_DECIMALS,
      applyWeaponSkillEffectsByDefault,
      setApplyWeaponSkillEffectsByDefault,
      showUnreleasedContent,
      setShowUnreleasedContent,
      showInternalIds,
      setShowInternalIds,
      showInternalNames,
      setShowInternalNames,
      showWedgesSimpleName,
      setShowWedgesSimpleName,
      useTrackShapeAsName,
      setUseTrackShapeAsName,
      useVividRarityTheme,
      setUseVividRarityTheme,
      highContrast,
      setHighContrast,
      compactCards,
      setCompactCards,
      hasLoadedSettings,
    }),
    [applyWeaponSkillEffectsByDefault, compactCards, hasLoadedSettings, highContrast, showInternalIds, showInternalNames, showUnreleasedContent, showWedgesSimpleName, skillAttributeDecimals, useTrackShapeAsName, useVividRarityTheme]
  );

  return <CodexSettingsContext.Provider value={value}>{children}</CodexSettingsContext.Provider>;
}

export function useCodexSettings() {
  const context = useContext(CodexSettingsContext);
  if (!context) {
    throw new Error("useCodexSettings must be used within a CodexSettingsProvider.");
  }
  return context;
}
