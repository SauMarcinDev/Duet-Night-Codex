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
        <p className="text-xl text-[var(--text-muted)] max-w-2xl">
          Stay ahead of the game. Track ongoing events, upcoming banners, and important progression resets.
        </p>
      </div>

      <div className="rounded-2xl bg-gradient-to-b from-[rgba(154,143,208,0.05)] to-transparent p-[1px] shadow-2xl">
        <div className="rounded-2xl bg-[var(--panel-bg)] p-4 border border-[rgba(255,255,255,0.05)]">
          <Timeline events={timelineEvents} daysToShow={31} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] p-4">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
            Dynamic Scaling
          </h3>
          <p className="text-sm text-[var(--text-muted)]">
            The timeline automatically adjusts rows to prevent overlaps within the same category.
          </p>
        </div>
        <div className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] p-4">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#72d8d0]" />
            Local Time Sync
          </h3>
          <p className="text-sm text-[var(--text-muted)]">
            All events are displayed relative to your current browser time zone for maximum accuracy.
          </p>
        </div>
        <div className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] p-4">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#a855f7]" />
            Visual Clarity
          </h3>
          <p className="text-sm text-[var(--text-muted)]">
            Gradient indicators and background artwork help distinguish between different event types.
          </p>
        </div>
      </div>
    </section>
  );
}
