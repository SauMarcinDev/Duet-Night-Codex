"use client";

export type CharacterSkinSelectorOption = {
  id: string | null;
  label: string;
  title?: string | null;
};

type CharacterSkinSelectorProps = {
  options: CharacterSkinSelectorOption[];
  selectedId: string | null;
  onSelect: (skinId: string | null) => void;
  className?: string;
  compact?: boolean;
  size?: "default" | "compact" | "micro";
};

export function CharacterSkinSelector({
  options,
  selectedId,
  onSelect,
  className,
  compact = false,
  size,
}: CharacterSkinSelectorProps) {
  if (options.length <= 1) return null;

  const resolvedSize = size ?? (compact ? "compact" : "default");
  const isMicro = resolvedSize === "micro";
  const isCompact = resolvedSize === "compact";

	return (
		    <div
		      className={`inline-flex max-w-full flex-wrap items-center rounded-full border ${
		        isMicro
		          ? "gap-0.5 border-[rgba(229,180,92,0.14)] bg-[linear-gradient(180deg,rgba(32,23,12,0.72)_0%,rgba(19,13,8,0.82)_100%)] px-0.75 py-[3px] shadow-[0_6px_18px_rgba(0,0,0,0.24)] backdrop-blur-sm"
		          : isCompact
		            ? "gap-1 border-[rgba(229,180,92,0.18)] bg-[linear-gradient(180deg,rgba(49,35,18,0.8)_0%,rgba(24,17,10,0.86)_100%)] px-1 py-0.75"
		            : "gap-0.75 border-[rgba(229,180,92,0.24)] bg-[linear-gradient(180deg,rgba(49,35,18,0.92)_0%,rgba(24,17,10,0.96)_100%)] p-0.75 backdrop-blur-md"
		      } ${className ?? ""}`.trim()}
		    >
	      {options.map((option) => {
	        const isSelected = option.id === selectedId;

        return (
          <button
            key={option.id ?? "__base__"}
            type="button"
            title={option.title ?? option.label}
            aria-pressed={isSelected}
		            onClick={(event) => {
		              event.preventDefault();
		              event.stopPropagation();
		              onSelect(option.id);
		            }}
		            className={`rounded-full border font-bold uppercase tracking-[0.18em] leading-none transition-colors ${
		              isMicro
		                ? "min-w-0 px-2 py-[4px] text-[9px]"
		                : isCompact
		                  ? "min-w-0 px-2.5 py-1 text-[11px]"
		                  : "min-w-0 px-2.5 py-1 text-[10px] sm:px-3 sm:py-1.5 sm:text-[11px]"
		            }`}
		            style={{
		              borderColor: isSelected
                    ? isMicro
                      ? "rgba(244,204,118,0.42)"
                      : "rgba(244,204,118,0.52)"
                    : isCompact || isMicro
                      ? "rgba(229,180,92,0.08)"
                      : "rgba(229,180,92,0.16)",
	              background: isSelected
	                ? isMicro
                    ? "linear-gradient(180deg, rgba(255,220,143,0.18) 0%, rgba(184,129,44,0.18) 100%)"
                    : "linear-gradient(180deg, rgba(255,220,143,0.26) 0%, rgba(184,129,44,0.22) 100%)"
	                : isCompact || isMicro
	                  ? "rgba(255,255,255,0.01)"
	                  : "rgba(255,255,255,0.02)",
		              color: isSelected
                    ? "#fff2c3"
                    : isMicro
                      ? "rgba(243,214,150,0.62)"
                      : isCompact
                        ? "rgba(243,214,150,0.68)"
                        : "rgba(243,214,150,0.78)",
		            }}
		          >
	            {option.label}
          </button>
        );
      })}
    </div>
  );
}
