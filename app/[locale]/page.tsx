import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServerReset } from "@/components/codex/home/ServerReset";
import { HomeNotices } from "@/components/codex/home/HomeNotices";
import { CurrentTime } from "@/components/codex/home/CurrentTime";
import { UpcomingBirthdays, type UpcomingBirthdayItem } from "@/components/codex/home/UpcomingBirthdays";
import { UIIcon } from "@/components/codex/media/UIIcon";
import { CHARACTERS } from "@/data";
import { getLocalizedTimelineEvents } from "@/data/timeline";
import {
  getCharacterLocaleEntry,
  getDictionary,
  getIntlLocale,
  getLocaleParams,
  getNestedTranslation,
  isLocale,
  localizePath,
  Locale,
} from "@/lib/i18n";
import { HOME_NAV_LINKS } from "@/components/codex/codexNavLinks";
import { getGameBrandName, getGameFullName } from "@/lib/gameBrand";
import { createCodexPageMetadata } from "@/lib/metadata";

export const revalidate = 3600;

type NormalizedBirthday = {
  day: number;
  month: number;
};

type UpcomingBirthday = {
  id: number;
  internalName: string;
  image: string;
  href: string;
  dateLabel: string;
  relativeLabel: string;
  daysUntil: number;
};

const UPCOMING_BIRTHDAY_LIMIT = 4;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const QUICK_LINK_DESCRIPTION_KEYS: Record<string, string> = {
  "/timeline": "ui.home.quickLinks.descriptions.timeline",
  "/archive/characters": "ui.home.quickLinks.descriptions.characters",
  "/archive/weapons": "ui.home.quickLinks.descriptions.weapons",
  "/archive/geniemons": "ui.home.quickLinks.descriptions.geniemons",
  "/archive/wedges": "ui.home.quickLinks.descriptions.wedges",
  "/archive/items": "ui.home.quickLinks.descriptions.items",
};

function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function parseBirthday(rawBirthday: string): NormalizedBirthday | null {
  const [first, second] = rawBirthday.split("-").map((value) => Number.parseInt(value, 10));
  if (!Number.isFinite(first) || !Number.isFinite(second)) return null;

  if (first > 12 && second <= 12) {
    return { day: first, month: second };
  }

  if (second > 12 && first <= 12) {
    return { day: second, month: first };
  }

  return { day: first, month: second };
}

function createBirthdayDate(year: number, birthday: NormalizedBirthday): Date {
  if (birthday.day === 29 && birthday.month === 2 && !isLeapYear(year)) {
    return new Date(Date.UTC(year, 1, 28));
  }

  return new Date(Date.UTC(year, birthday.month - 1, birthday.day));
}

function getUpcomingBirthdays(
  locale: Locale,
  uiDictionary: Record<string, unknown>,
  limit = UPCOMING_BIRTHDAY_LIMIT
): UpcomingBirthday[] {
  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const dateFormatter = new Intl.DateTimeFormat(getIntlLocale(locale), {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return CHARACTERS
    .map((character) => {
      const birthday = parseBirthday(character.profileStats.birthday);
      if (!birthday) return null;

      let nextBirthday = createBirthdayDate(todayUtc.getUTCFullYear(), birthday);
      if (nextBirthday.getTime() < todayUtc.getTime()) {
        nextBirthday = createBirthdayDate(todayUtc.getUTCFullYear() + 1, birthday);
      }

      const daysUntil = Math.round((nextBirthday.getTime() - todayUtc.getTime()) / MS_PER_DAY);
      const relativeLabel =
        daysUntil === 0
          ? getNestedTranslation(uiDictionary, "ui.home.birthdays.relative.today", "Today") || "Today"
          : daysUntil === 1
            ? getNestedTranslation(uiDictionary, "ui.home.birthdays.relative.tomorrow", "Tomorrow") || "Tomorrow"
            : (
              getNestedTranslation(uiDictionary, "ui.home.birthdays.relative.inDays", "In {days}d")
              || "In {days}d"
            ).replace("{days}", String(daysUntil));

      return {
        id: character.id,
        internalName: character.internalName,
        image: character.images.head,
        href: localizePath(locale, `/archive/characters/${character.internalName.toLowerCase()}`),
        dateLabel: dateFormatter.format(nextBirthday),
        relativeLabel,
        daysUntil,
      };
    })
    .filter((birthday): birthday is UpcomingBirthday => Boolean(birthday))
    .sort((a, b) => a.daysUntil - b.daysUntil || a.internalName.localeCompare(b.internalName))
    .slice(0, limit);
}

export function generateStaticParams() {
  return getLocaleParams();
}

export async function generateMetadata({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const uiDictionary = { ui: await getDictionary(locale, "ui") as Record<string, unknown> };
  return createCodexPageMetadata({
    locale,
    title: getNestedTranslation(uiDictionary, "ui.home.page.title", "Home") || "Home",
    path: "/",
    description: getNestedTranslation(
      uiDictionary,
      "ui.home.page.description",
      `Your source-available guide to ${getGameFullName(locale)} - characters, weapons, timelines, and everything in between.`
    ),
  });
}

export default async function HomePage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const gameBrandName = getGameBrandName(locale);
  const gameFullName = getGameFullName(locale);
  const uiDictionary = { ui: await getDictionary(locale, "ui") as Record<string, unknown> };
  const upcomingBirthdays = getUpcomingBirthdays(locale, uiDictionary);
  const localizedBirthdays: UpcomingBirthdayItem[] = await Promise.all(
    upcomingBirthdays.map(async (birthday) => {
      const dictionary = await getCharacterLocaleEntry(locale, birthday.id);
      return {
        ...birthday,
        localizedName: getNestedTranslation(dictionary, "name", birthday.internalName) || birthday.internalName,
      };
    })
  );
  const timelineEvents = await getLocalizedTimelineEvents(locale);

  return (
    <div className="space-y-6 fade-up">
      <section
        className="relative overflow-hidden rounded-2xl border border-[var(--panel-border)]
          glass-panel p-6 md:p-8"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(184,85,224,0.18)_0%,transparent_70%)] blur-2xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(60,120,220,0.12)_0%,transparent_70%)] blur-2xl" />

        <div className="relative z-10 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_0.9fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(184,85,224,0.3)] bg-[rgba(184,85,224,0.12)] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-purple)] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-purple)]">
                {getNestedTranslation(uiDictionary, "ui.home.hero.badge", "Community Codex")}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight">
              {gameBrandName} <span className="gradient-text-gold">Codex</span>
            </h1>
            <p className="mt-2 text-lg text-[var(--text-muted)] leading-relaxed">
              {getNestedTranslation(
                uiDictionary,
                "ui.home.hero.subtitle",
                `Your open-source guide to ${gameFullName} - characters, weapons, timelines, and everything in between.`
              )}
            </p>

            <CurrentTime />
            <ServerReset compact />
          </div>

          <div className="stagger-2 fade-up">
            <HomeNotices events={timelineEvents} />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={localizePath(locale, link.href)}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--panel-border)]
                glass-panel p-4 card-hover fade-up stagger-${(i % 3) + 1} min-h-[104px]`}
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `radial-gradient(circle at 30% 50%, ${link.homeGlow}, transparent 70%)` }}
              />

              <div className="relative z-10 flex h-full items-start gap-3.5 pr-7">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl
                    bg-gradient-to-br ${link.homeColor} shadow-lg
                    transition-transform duration-300 group-hover:scale-110`}
                  style={{ boxShadow: `0 4px 20px ${link.homeGlow}` }}
                >
                  <span className="text-white">
                    <UIIcon src={link.iconSrc} scale={link.iconScale ?? 1} className="h-5 w-5" />
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)] transition-colors group-hover:text-white">
                    {getNestedTranslation(uiDictionary, link.labelKey, link.label)}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[var(--text-faint)]">
                    {getNestedTranslation(uiDictionary, QUICK_LINK_DESCRIPTION_KEYS[link.href], "")}
                  </p>
                </div>
              </div>

              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-faint)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <div className="xl:sticky xl:top-8">
          <UpcomingBirthdays items={localizedBirthdays} />
        </div>
      </div>
    </div>
  );
}
