"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { SmartImage } from "@/components/codex/media/SmartImage";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { getCharacterImageBases } from "@/lib/media";
import { getNestedTranslation } from "@/lib/i18n";

export type UpcomingBirthdayItem = {
  id: number;
  localizedName: string;
  internalName: string;
  image: string;
  href: string;
  dateLabel: string;
  relativeLabel: string;
  daysUntil: number;
};

type UpcomingBirthdaysProps = {
  items: UpcomingBirthdayItem[];
};

const useHydratingLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function UpcomingBirthdays({ items }: UpcomingBirthdaysProps) {
  const { showInternalIds, showInternalNames } = useCodexSettings();
  const uiDictionary = useUiDictionary();
  const [hasHydrated, setHasHydrated] = useState(false);

  useHydratingLayoutEffect(() => {
    setHasHydrated(true);
  }, []);

  return (
    <section className="rounded-2xl border border-[var(--panel-border)] glass-panel p-5 fade-up stagger-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="heading-bar text-lg">
          {getNestedTranslation(uiDictionary, "ui.home.birthdays.heading", "Upcoming Birthdays")}
        </h2>
        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--text-faint)]">
          {getNestedTranslation(uiDictionary, "ui.home.birthdays.liveData", "Live data")}
        </span>
      </div>

      <div className="space-y-2.5">
        {items.map((birthday) => {
          const shouldShowInternalNames = hasHydrated && showInternalNames;
          const shouldShowInternalIds = hasHydrated && showInternalIds;
          const titleName = shouldShowInternalNames ? birthday.internalName : birthday.localizedName;

          return (
            <Link
              href={birthday.href}
              key={`${birthday.internalName}-${birthday.dateLabel}`}
              className="group flex items-center gap-3 rounded-xl border border-[rgba(255,255,255,0.08)]
                bg-[rgba(255,255,255,0.03)] p-2.5 transition-all duration-200
                hover:border-[rgba(184,85,224,0.4)] hover:bg-[rgba(184,85,224,0.08)]
                hover:shadow-[0_8px_24px_rgba(184,85,224,0.14)]"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)]">
                <SmartImage
                  bases={getCharacterImageBases(birthday.internalName, birthday.image)}
                  alt={`${titleName} ${getNestedTranslation(uiDictionary, "ui.home.birthdays.portraitSuffix", "portrait")}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallback={
                    <span className="px-2 text-center text-[10px] text-[var(--text-muted)]">
                      {birthday.internalName}
                    </span>
                  }
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold text-white transition-colors group-hover:text-[var(--accent-gold)]">
                        {titleName}
                      </p>
                      {shouldShowInternalIds && (
                        <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                          {birthday.id}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">
                      {birthday.dateLabel}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
                      birthday.daysUntil === 0
                        ? "bg-[rgba(240,192,96,0.16)] text-[var(--accent-gold)]"
                        : "bg-[rgba(255,255,255,0.06)] text-[var(--text-faint)]"
                    }`}
                  >
                    {birthday.relativeLabel}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}

        {items.length === 0 && (
          <p className="rounded-xl border border-dashed border-[rgba(255,255,255,0.1)] px-4 py-5 text-sm text-[var(--text-muted)]">
            {getNestedTranslation(uiDictionary, "ui.home.birthdays.empty", "No birthday data is available yet.")}
          </p>
        )}
      </div>
    </section>
  );
}
