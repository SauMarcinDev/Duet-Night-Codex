"use client";

import { createContext, useContext, useEffect } from "react";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useEffect(() => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors and keep the active route locale.
    }

    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useCurrentLocale(): Locale {
  return useContext(LocaleContext);
}
