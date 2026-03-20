import { SmartImage } from "@/components/codex/media/SmartImage";
import { getWedgeTrackAssetKey } from "@/lib/wedges";

type FormattedTextProps = {
  text: string | number | null | undefined;
  className?: string;
  highlightClassName?: string;
  polarityMap?: Record<string, string>;
};

export function FormattedText({
  text,
  className,
  highlightClassName,
  polarityMap,
}: FormattedTextProps) {
  if (!text) return null;

  const str = String(text);
  const tokens = str.split(/(<H>|<\/H>|<Polarity>|<\/>)/);
  const segments: Array<{ text: string; tag: "normal" | "highlight" | "polarity" }> = [];
  let activeTag: "normal" | "highlight" | "polarity" = "normal";

  for (const token of tokens) {
    if (token === "<H>") {
      activeTag = "highlight";
      continue;
    }
    if (token === "<Polarity>") {
      activeTag = "polarity";
      continue;
    }
    if (token === "</H>" || token === "</>") {
      activeTag = "normal";
      continue;
    }
    if (!token) continue;
    segments.push({ text: token, tag: activeTag });
  }

  return (
    <>
      {segments.map((segment, i) =>
        segment.tag === "highlight" ? (
          <span
            key={`h-${i}`}
            className={`whitespace-pre-line text-[var(--accent-gold)] font-bold not-italic ${highlightClassName ?? ""}`.trim()}
          >
            {segment.text}
          </span>
        ) : segment.tag === "polarity" ? (
          <span
            key={`p-${i}`}
            className={`inline-flex items-center gap-1 whitespace-pre-line font-semibold not-italic text-[#f5c56a] ${highlightClassName ?? ""}`.trim()}
          >
            {polarityMap?.[segment.text] ? (
              <SmartImage
                bases={[`/common/polarity/${getWedgeTrackAssetKey(polarityMap[segment.text] as Parameters<typeof getWedgeTrackAssetKey>[0])}`]}
                alt={segment.text}
                width={16}
                height={16}
                formats={["svg"]}
                className="inline-block h-4 w-4 shrink-0 drop-shadow-[0_0_6px_rgba(245,197,106,0.4)]"
              />
            ) : null}
            <span>{segment.text}</span>
          </span>
        ) : (
          <span key={`n-${i}`} className={`whitespace-pre-line ${className ?? ""}`.trim()}>
            {segment.text}
          </span>
        )
      )}
    </>
  );
}
