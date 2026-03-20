"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  getPreferredLocaleFromLanguages,
  LOCALE_STORAGE_KEY,
  Locale,
  localizePath,
  normalizeLocale,
} from "@/lib/i18n";

function resolvePreferredLocale(): Locale {
  try {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (storedLocale) {
      return normalizeLocale(storedLocale);
    }
  } catch {
    // Ignore local storage errors and fall back to navigator languages.
  }

  if (typeof navigator !== "undefined") {
    return getPreferredLocaleFromLanguages(navigator.languages);
  }

  return DEFAULT_LOCALE;
}

export function LocaleRedirect({
  targetPath,
  forcedLocale,
}: {
  targetPath: string;
  forcedLocale?: Locale;
}) {
  const router = useRouter();
  const fallbackLocale = forcedLocale ?? DEFAULT_LOCALE;
  const fallbackHref = useMemo(
    () => localizePath(fallbackLocale, targetPath),
    [fallbackLocale, targetPath]
  );

  useEffect(() => {
    const locale = forcedLocale ?? resolvePreferredLocale();
    router.replace(localizePath(locale, targetPath));
  }, [forcedLocale, router, targetPath]);

  return (
    <main className="min-h-dvh bg-[var(--app-bg)] px-6 py-10 text-[var(--text-main)]">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl border border-[var(--panel-border)] glass-panel p-8 text-center">
        <h1 className="font-display text-3xl text-white">Redirecting...</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Taking you to your preferred language version of the codex.
        </p>
        <Link
          href={fallbackHref}
          className="rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[rgba(255,255,255,0.08)]"
        >
          Continue manually
        </Link>
      </div>
    </main>
  );
}
