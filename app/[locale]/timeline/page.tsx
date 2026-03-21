import { notFound } from "next/navigation";
import { Timeline } from "@/components/codex/timeline/Timeline";
import { getLocalizedTimelineEvents } from "@/data/timeline";
import { getLocaleParams, isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return getLocaleParams();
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

	return (
		<section className="space-y-6">
			<div className="flex flex-col gap-2">
				<h1 className="font-display text-6xl text-white tracking-tight">Timeline</h1>
				<p className="max-w-none text-xl text-[var(--text-muted)] sm:whitespace-nowrap">
					Track ongoing events, upcoming banners, and important progression resets.
				</p>
			</div>

			<div className="p-0 shadow-none sm:rounded-2xl sm:bg-gradient-to-b sm:from-[rgba(154,143,208,0.05)] sm:to-transparent sm:p-[1px] sm:shadow-2xl">
				<div className="border-0 bg-transparent p-0 sm:rounded-2xl sm:border sm:border-[rgba(255,255,255,0.05)] sm:bg-[var(--panel-bg)] sm:p-4">
					<Timeline events={timelineEvents} daysToShow={31} />
				</div>
			</div>
		</section>
	);
}
