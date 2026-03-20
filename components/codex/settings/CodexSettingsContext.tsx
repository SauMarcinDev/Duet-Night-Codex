"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const SETTINGS_STORAGE_KEY = "dnacodex.settings.v1";
const MIN_DECIMALS = 0;
const MAX_DECIMALS = 4;
const DEFAULT_DECIMALS = 2;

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
};

const CodexSettingsContext = createContext<CodexSettingsContextValue | null>(null);

function clampDecimals(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_DECIMALS;
  return Math.min(MAX_DECIMALS, Math.max(MIN_DECIMALS, Math.round(value)));
}

export function CodexSettingsProvider({ children }: { children: React.ReactNode }) {
  const [skillAttributeDecimals, setSkillAttributeDecimalsState] = useState(DEFAULT_DECIMALS);
  const [applyWeaponSkillEffectsByDefault, setApplyWeaponSkillEffectsByDefault] = useState(true);
  const [showUnreleasedContent, setShowUnreleasedContent] = useState(false);
  const [showInternalIds, setShowInternalIds] = useState(false);
  const [showInternalNames, setShowInternalNames] = useState(false);
  const [showWedgesSimpleName, setShowWedgesSimpleName] = useState(false);
  const [useTrackShapeAsName, setUseTrackShapeAsName] = useState(false);
  const [useVividRarityTheme, setUseVividRarityTheme] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [compactCards, setCompactCards] = useState(false);
  const [hasLoadedSettings, setHasLoadedSettings] = useState(false);

  const setSkillAttributeDecimals = (value: number) => {
    const nextValue = clampDecimals(value);
    setSkillAttributeDecimalsState(nextValue);
  };

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) {
        setHasLoadedSettings(true);
        return;
      }

      const parsedSettings = JSON.parse(raw) as {
        skillAttributeDecimals?: number;
        applyWeaponSkillEffectsByDefault?: boolean;
        showUnreleasedContent?: boolean;
        showInternalIds?: boolean;
        showInternalNames?: boolean;
        showWedgesSimpleName?: boolean;
        useTrackShapeAsName?: boolean;
        useVividRarityTheme?: boolean;
        highContrast?: boolean;
        compactCards?: boolean;
      };

      if (parsedSettings.skillAttributeDecimals !== undefined) {
        setSkillAttributeDecimalsState(clampDecimals(parsedSettings.skillAttributeDecimals));
      }
      if (typeof parsedSettings.applyWeaponSkillEffectsByDefault === "boolean") {
        setApplyWeaponSkillEffectsByDefault(parsedSettings.applyWeaponSkillEffectsByDefault);
      }
      if (typeof parsedSettings.showUnreleasedContent === "boolean") {
        setShowUnreleasedContent(parsedSettings.showUnreleasedContent);
      }
      if (typeof parsedSettings.showInternalIds === "boolean") {
        setShowInternalIds(parsedSettings.showInternalIds);
      }
      if (typeof parsedSettings.showInternalNames === "boolean") {
        setShowInternalNames(parsedSettings.showInternalNames);
      }
      if (typeof parsedSettings.showWedgesSimpleName === "boolean") {
        setShowWedgesSimpleName(parsedSettings.showWedgesSimpleName);
      }
      if (typeof parsedSettings.useTrackShapeAsName === "boolean") {
        setUseTrackShapeAsName(parsedSettings.useTrackShapeAsName);
      }
      if (typeof parsedSettings.useVividRarityTheme === "boolean") {
        setUseVividRarityTheme(parsedSettings.useVividRarityTheme);
      }
      if (typeof parsedSettings.highContrast === "boolean") {
        setHighContrast(parsedSettings.highContrast);
      }
      if (typeof parsedSettings.compactCards === "boolean") {
        setCompactCards(parsedSettings.compactCards);
      }
    } catch {
      // Ignore malformed persisted settings and keep defaults.
    } finally {
      setHasLoadedSettings(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedSettings) return;

    try {
      window.localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({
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
        })
      );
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
    }),
    [applyWeaponSkillEffectsByDefault, compactCards, highContrast, showInternalIds, showInternalNames, showUnreleasedContent, showWedgesSimpleName, skillAttributeDecimals, useTrackShapeAsName, useVividRarityTheme]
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
