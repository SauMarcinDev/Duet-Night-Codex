"use client";

import { FormattedText } from "@/components/codex/details/common/FormattedText";
import { SmartImage } from "@/components/codex/media/SmartImage";

export type DetailDictionary = Record<string, unknown>;

type SkillBlockProps = {
  title: string;
  description: string | number;
  iconBases?: string[];
  iconFormats?: string[];
};

type GeniemonSkillBlockProps = SkillBlockProps & {
  accentColor: string;
  cooldown?: number | string;
};

export function GeniemonSkillBlock({
  title,
  description,
  accentColor,
  cooldown,
  iconBases,
  iconFormats,
}: GeniemonSkillBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(25,18,45,0.60)] shadow-lg backdrop-blur-md">
      <div
        className="flex items-center gap-3 border-b border-[rgba(255,255,255,0.06)] px-4 py-3"
        style={{ borderLeft: `3px solid ${accentColor}` }}
      >
        {iconBases && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.30)]">
            <SmartImage
              bases={iconBases}
              alt={title}
              width={32}
              height={32}
              formats={iconFormats}
              className="h-8 w-8 object-contain"
            />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
          {cooldown != null && (
            <p className="mt-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
              CD:&nbsp;
              <span style={{ color: accentColor }}>
                {typeof cooldown === "number" ? `${cooldown}s` : cooldown}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="px-4 py-3">
        <FormattedText text={description} className="text-sm leading-relaxed text-[var(--text-muted)]" />
      </div>
    </div>
  );
}

export function SkillBlock({
  title,
  description,
  iconBases,
  iconFormats,
}: SkillBlockProps) {
  return (
    <div className="rounded-md bg-[rgba(255,255,255,0.06)] p-3">
      <div className="flex items-center gap-2">
        {iconBases && (
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)]">
            <SmartImage
              bases={iconBases}
              alt={title}
              width={36}
              height={36}
              formats={iconFormats}
              className="h-9 w-9 object-contain"
            />
          </div>
        )}
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="text-sm text-[var(--text-muted)]">
        <FormattedText text={description} className="text-[var(--text-muted)]" />
      </div>
    </div>
  );
}
