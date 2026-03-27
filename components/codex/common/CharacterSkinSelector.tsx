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
};

export function CharacterSkinSelector({
  options,
  selectedId,
  onSelect,
  className,
  compact = false,
}: CharacterSkinSelectorProps) {
  if (options.length <= 1) return null;

	return (
	    <div
	      className={`inline-flex max-w-full flex-wrap items-center rounded-full border ${
	        compact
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
	              compact ? "min-w-0 px-2.5 py-1 text-[11px]" : "min-w-0 px-2.5 py-1 text-[10px] sm:px-3 sm:py-1.5 sm:text-[11px]"
	            }`}
	            style={{
	              borderColor: isSelected ? "rgba(244,204,118,0.52)" : compact ? "rgba(229,180,92,0.08)" : "rgba(229,180,92,0.16)",
              background: isSelected
                ? "linear-gradient(180deg, rgba(255,220,143,0.26) 0%, rgba(184,129,44,0.22) 100%)"
                : compact
                  ? "rgba(255,255,255,0.01)"
                  : "rgba(255,255,255,0.02)",
	              color: isSelected ? "#fff2c3" : compact ? "rgba(243,214,150,0.68)" : "rgba(243,214,150,0.78)",
	            }}
	          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
