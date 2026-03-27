"use client";

import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import { getCanonicalCharacterSkinId } from "@/lib/characters";
import { CharacterSkin } from "@/types";

const CHARACTER_SKIN_STORAGE_PREFIX = "dnacodex.character-skin:v1:";
const BASE_SKIN_MARKER = "__base__";
const skinSelectionListeners = new Map<string, Set<() => void>>();

function getCharacterSkinStorageKey(characterKey: string): string {
  return `${CHARACTER_SKIN_STORAGE_PREFIX}${characterKey}`;
}

function readPersistedCharacterSkin(storageKey: string): string | null {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(storageKey);
    return typeof value === "string" && value.trim() ? value : null;
  } catch {
    return null;
  }
}

function notifyCharacterSkinListeners(storageKey: string) {
  skinSelectionListeners.get(storageKey)?.forEach((listener) => listener());
}

function writePersistedCharacterSkin(storageKey: string, skinId: string | null) {
  if (typeof window === "undefined") return;

  try {
    if (skinId) {
      window.localStorage.setItem(storageKey, skinId);
    } else {
      window.localStorage.removeItem(storageKey);
    }
  } catch {
    // Ignore storage errors so the selector still works for the current render tree.
  }

  notifyCharacterSkinListeners(storageKey);
}

function subscribeToPersistedCharacterSkin(storageKey: string, listener: () => void) {
  const listeners = skinSelectionListeners.get(storageKey) ?? new Set<() => void>();
  listeners.add(listener);
  skinSelectionListeners.set(storageKey, listeners);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey) {
      listener();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    const currentListeners = skinSelectionListeners.get(storageKey);
    currentListeners?.delete(listener);
    if (currentListeners && currentListeners.size === 0) {
      skinSelectionListeners.delete(storageKey);
    }

    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function usePersistedCharacterSkin(
  characterKey: string,
  skins: CharacterSkin[] | undefined,
  preferredSkinId?: string | null
) {
  const storageKey = useMemo(() => getCharacterSkinStorageKey(characterKey), [characterKey]);
  const canonicalPreferredSkinId = useMemo(
    () => getCanonicalCharacterSkinId({ skins }, preferredSkinId),
    [preferredSkinId, skins]
  );
  const persistedSkinId = useSyncExternalStore<string | null>(
    (listener) => subscribeToPersistedCharacterSkin(storageKey, listener),
    () => readPersistedCharacterSkin(storageKey),
    () => null
  );
  const selectedSkinId = useMemo(
    () => {
      if (persistedSkinId === BASE_SKIN_MARKER) return null;
      if (persistedSkinId !== null) {
        return getCanonicalCharacterSkinId({ skins }, persistedSkinId);
      }
      return canonicalPreferredSkinId;
    },
    [canonicalPreferredSkinId, persistedSkinId, skins]
  );

  const setSelectedSkinId = useCallback((nextSkinId: string | null) => {
    const canonicalNextSkinId = getCanonicalCharacterSkinId({ skins }, nextSkinId);
    writePersistedCharacterSkin(storageKey, canonicalNextSkinId ?? BASE_SKIN_MARKER);
  }, [skins, storageKey]);

  useEffect(() => {
    if (canonicalPreferredSkinId === null) return;
    if (persistedSkinId !== null) return;
    writePersistedCharacterSkin(storageKey, canonicalPreferredSkinId);
  }, [canonicalPreferredSkinId, persistedSkinId, storageKey]);

  return {
    selectedSkinId,
    setSelectedSkinId,
  };
}
