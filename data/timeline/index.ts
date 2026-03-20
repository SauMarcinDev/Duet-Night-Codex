import { DEFAULT_LOCALE, Locale } from "@/lib/i18n";
import { TimelineEvent } from "@/types/timeline";
import { TIMELINE_BANNERS } from "./banners";
import { TIMELINE_EVENT_ENTRIES } from "./events";
import { getTimelineLocaleKey } from "./localeKey";
import { TIMELINE_OTHER } from "./other";
import { TIMELINE_PATCHES } from "./patches";
import { TIMELINE_PROGRESSION } from "./progression";

type TimelineLocaleEntry = {
  title?: string;
  subtitle?: string;
  description?: string;
};

type TimelineLocaleData = {
  events?: Record<string, TimelineLocaleEntry>;
};

const TIMELINE_EVENTS: TimelineEvent[] = [
  ...TIMELINE_BANNERS,
  ...TIMELINE_EVENT_ENTRIES,
  ...TIMELINE_PROGRESSION,
  ...TIMELINE_PATCHES,
  ...TIMELINE_OTHER,
];

const timelineLocaleLoaders: Record<Locale, () => Promise<TimelineLocaleData>> = {
  cn: () => import("@/data/locales/cn/timeline.json").then((module) => module.default as TimelineLocaleData),
  de: () => import("@/data/locales/de/timeline.json").then((module) => module.default as TimelineLocaleData),
  en: () => import("@/data/locales/en/timeline.json").then((module) => module.default as TimelineLocaleData),
  es: () => import("@/data/locales/es/timeline.json").then((module) => module.default as TimelineLocaleData),
  fr: () => import("@/data/locales/fr/timeline.json").then((module) => module.default as TimelineLocaleData),
  jp: () => import("@/data/locales/jp/timeline.json").then((module) => module.default as TimelineLocaleData),
  kr: () => import("@/data/locales/kr/timeline.json").then((module) => module.default as TimelineLocaleData),
  tc: () => import("@/data/locales/tc/timeline.json").then((module) => module.default as TimelineLocaleData),
};

async function loadTimelineLocale(locale: Locale): Promise<TimelineLocaleData> {
  const loader = timelineLocaleLoaders[locale] ?? timelineLocaleLoaders[DEFAULT_LOCALE];

  try {
    return await loader();
  } catch {
    if (locale === DEFAULT_LOCALE) {
      return {};
    }
  }

  try {
    return await timelineLocaleLoaders[DEFAULT_LOCALE]();
  } catch {
    return {};
  }
}

export async function getLocalizedTimelineEvents(locale: Locale): Promise<TimelineEvent[]> {
  const localizedData = await loadTimelineLocale(locale);
  const localizedEntries = localizedData.events ?? {};

  return TIMELINE_EVENTS.map((event) => {
    const localized = localizedEntries[getTimelineLocaleKey(event)];
    if (!localized) {
      return event;
    }

    return {
      ...event,
      title: localized.title ?? event.title,
      subtitle: localized.subtitle ?? event.subtitle,
      description: localized.description ?? event.description,
    };
  });
}

export { TIMELINE_EVENTS };
