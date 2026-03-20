import { getKindLabel, ArchiveKind } from "@/lib/archive";

const SKELETON_CARDS = Array.from({ length: 12 }, (_, index) => index);

export function ArchiveGridSkeleton({ kind = "items" }: { kind?: ArchiveKind }) {
  return (
    <section className="relative isolate overflow-visible rounded-2xl border border-[var(--panel-border)]
      glass-panel-solid p-5 md:p-6 shadow-2xl fade-up">
      <div className="relative z-10 flex flex-col gap-5 animate-pulse">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              <span className="opacity-35">Archive / </span>
              <span className="gradient-text-gold">{getKindLabel(kind)}</span>
            </h1>
            <div className="mt-2 h-4 w-36 rounded bg-white/8" />
          </div>

          <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
            <div className="h-11 flex-grow rounded-xl border border-white/8 bg-white/5 md:w-80" />
            <div className="h-11 w-28 rounded-xl border border-[rgba(203,132,46,0.55)] bg-[rgba(203,132,46,0.08)]" />
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.25)] p-4 shadow-inner">
          <div className="h-8 rounded-lg bg-white/4" />
          <div className="h-8 rounded-lg bg-white/4" />
          <div className="h-8 rounded-lg bg-white/4" />
          <div className="h-8 rounded-lg bg-white/4" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8">
          {SKELETON_CARDS.map((cardIndex) => (
            <div
              key={cardIndex}
              className="overflow-hidden rounded-xl border border-white/10 bg-[rgba(255,255,255,0.04)]"
            >
              <div className="aspect-[3/4] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]" />
              <div className="space-y-2 bg-[rgba(234,230,218,0.85)] p-2">
                <div className="h-3.5 w-4/5 rounded bg-[rgba(44,41,64,0.14)]" />
                <div className="h-2.5 w-2/5 rounded bg-[rgba(44,41,64,0.09)]" />
                <div className="flex gap-1 pt-1">
                  <div className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[rgba(44,41,64,0.18)]" />
                  <div className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[rgba(44,41,64,0.18)]" />
                  <div className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[rgba(44,41,64,0.18)]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
