import Link from "next/link";
import { notFound } from "next/navigation";
import { ServerReset } from "@/components/codex/home/ServerReset";
import { HomeNotices } from "@/components/codex/home/HomeNotices";
import { CurrentTime } from "@/components/codex/home/CurrentTime";
import { UpcomingBirthdays, type UpcomingBirthdayItem } from "@/components/codex/home/UpcomingBirthdays";
import { CHARACTERS } from "@/data";
import { getLocalizedTimelineEvents } from "@/data/timeline";
import {
  getCharacterLocaleEntry,
  getLocaleParams,
  getNestedTranslation,
  isLocale,
  localizePath,
  Locale,
} from "@/lib/i18n";

import { UIIcon } from "@/components/codex/media/UIIcon";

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

const QUICK_LINKS = [
  {
    href: "/timeline",
    label: "Timeline",
    description: "Game events & banner history",
    icon: <UIIcon src="/ui/timeline.svg" />,
    color: "from-[var(--accent-purple)] to-[var(--accent-blue)]",
    glow: "rgba(184,85,224,0.3)",
  },
  {
    href: "/archive/characters",
    label: "Characters",
    description: "Stats, skills & constellations",
    icon: <UIIcon src="/ui/characters.svg" scale={1.2} />,
    color: "from-[var(--accent-gold)] to-[#ff9060]",
    glow: "rgba(240,192,96,0.3)",
  },
  {
    href: "/archive/weapons",
    label: "Weapons",
    description: "All weapons & refinements",
    icon: <UIIcon src="/ui/weapons.svg" scale={1.2} />,
    color: "from-[var(--accent-teal)] to-[var(--accent-blue)]",
    glow: "rgba(64,212,192,0.3)",
  },
];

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

function getUpcomingBirthdays(locale: Locale, limit = UPCOMING_BIRTHDAY_LIMIT): UpcomingBirthday[] {
  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const dateFormatter = new Intl.DateTimeFormat("en-US", {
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
        daysUntil === 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `In ${daysUntil}d`;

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

export default async function HomePage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const upcomingBirthdays = getUpcomingBirthdays(locale);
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
                Community Codex
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight">
              Duet Night <span className="gradient-text-gold">Codex</span>
            </h1>
            <p className="mt-2 text-lg text-[var(--text-muted)] leading-relaxed">
              Your open-source guide to Duet Night Abyss - characters, weapons,
              timelines, and everything in between.
            </p>

            <CurrentTime />
          </div>

          <div className="stagger-2 fade-up">
            <HomeNotices events={timelineEvents} />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {QUICK_LINKS.map((link, i) => (
          <Link
            key={link.href}
            href={localizePath(locale, link.href)}
            className={`group relative overflow-hidden rounded-2xl border border-[var(--panel-border)]
                glass-panel p-5 card-hover fade-up stagger-${i + 1}`}
          >
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: `radial-gradient(circle at 30% 50%, ${link.glow}, transparent 70%)` }}
            />

            <div className="relative z-10 flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl
                    bg-gradient-to-br ${link.color} shadow-lg
                    transition-transform duration-300 group-hover:scale-110`}
                style={{ boxShadow: `0 4px 20px ${link.glow}` }}
              >
                <span className="text-white">{link.icon}</span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] group-hover:text-white transition-colors">
                  {link.label}
                </p>
                <p className="text-[var(--text-faint)] text-xs mt-0.5 leading-snug">
                  {link.description}
                </p>
              </div>
            </div>

            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-faint)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-2xl border border-[var(--panel-border)] glass-panel p-5 fade-up stagger-3">
          <ServerReset />
        </section>

        <UpcomingBirthdays items={localizedBirthdays} />
      </div>
    </div>
  );
}
