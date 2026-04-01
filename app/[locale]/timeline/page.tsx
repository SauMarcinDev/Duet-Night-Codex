import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Timeline } from "@/components/codex/timeline/Timeline";
import { getLocalizedTimelineEvents } from "@/data/timeline";
import { getDictionary, getLocaleParams, getNestedTranslation, isLocale } from "@/lib/i18n";
import { createCodexPageMetadata } from "@/lib/metadata";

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
    title: getNestedTranslation(uiDictionary, "ui.timeline.page.title", "Timeline") || "Timeline",
    description: getNestedTranslation(
      uiDictionary,
      "ui.timeline.page.description",
      "Track ongoing events, upcoming banners, and important progression resets."
    ),
    path: "/timeline",
  });
}

export default async function TimelinePage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
	}

	const timelineEvents = await getLocalizedTimelineEvents(locale);
	const uiDictionary = { ui: await getDictionary(locale, "ui") as Record<string, unknown> };
  const initialNowIso = new Date().toISOString();

		return (
			<section className="space-y-6">
			<div className="flex flex-col gap-2">
				<h1 className="font-display text-6xl tracking-tight text-white">
          {getNestedTranslation(uiDictionary, "ui.timeline.page.title", "Timeline")}
        </h1>
				<p className="max-w-none text-xl text-[var(--text-muted)] sm:whitespace-nowrap">
					{getNestedTranslation(
            uiDictionary,
            "ui.timeline.page.description",
            "Track ongoing events, upcoming banners, and important progression resets."
          )}
				</p>
			</div>

			<div className="p-0 shadow-none sm:rounded-2xl sm:bg-gradient-to-b sm:from-[rgba(154,143,208,0.05)] sm:to-transparent sm:p-[1px] sm:shadow-2xl">
				<div className="border-0 bg-transparent p-0 sm:rounded-2xl sm:border sm:border-[rgba(255,255,255,0.05)] sm:bg-[var(--panel-bg)] sm:p-4">
						<Timeline
              events={timelineEvents}
              daysToShow={41}
              centerOnToday
              pageStepDays={20}
              initialNowIso={initialNowIso}
            />
					</div>
				</div>
			</section>
		);
}
