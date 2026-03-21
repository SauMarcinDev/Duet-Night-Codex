"use client";

import { createContext, useContext } from "react";

type UiDictionary = Record<string, unknown>;

const UiDictionaryContext = createContext<UiDictionary>({});

export function UiDictionaryProvider({
  dictionary,
  children,
}: {
  dictionary: UiDictionary;
  children: React.ReactNode;
}) {
  return (
    <UiDictionaryContext.Provider value={dictionary}>
      {children}
    </UiDictionaryContext.Provider>
  );
}

export function useUiDictionary(): UiDictionary {
  return useContext(UiDictionaryContext);
}
