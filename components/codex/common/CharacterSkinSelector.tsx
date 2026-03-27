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
      className={`flex items-center rounded-full border shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-md ${
        compact
          ? "gap-0.5 border-[rgba(229,180,92,0.18)] bg-[linear-gradient(180deg,rgba(49,35,18,0.72)_0%,rgba(24,17,10,0.78)_100%)] p-0.5"
          : "gap-1 border-[rgba(229,180,92,0.24)] bg-[linear-gradient(180deg,rgba(49,35,18,0.92)_0%,rgba(24,17,10,0.96)_100%)] p-1"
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
            className={`rounded-full border font-bold uppercase tracking-[0.18em] transition-all ${
              compact ? "min-w-6 px-2 py-0.5 text-[9px]" : "min-w-9 px-3 py-1.5 text-[11px]"
            }`}
            style={{
              borderColor: isSelected ? "rgba(244,204,118,0.52)" : compact ? "rgba(229,180,92,0.08)" : "rgba(229,180,92,0.16)",
              background: isSelected
                ? "linear-gradient(180deg, rgba(255,220,143,0.26) 0%, rgba(184,129,44,0.22) 100%)"
                : compact
                  ? "rgba(255,255,255,0.01)"
                  : "rgba(255,255,255,0.02)",
              color: isSelected ? "#fff2c3" : compact ? "rgba(243,214,150,0.68)" : "rgba(243,214,150,0.78)",
              boxShadow: isSelected ? "0 0 12px rgba(229,180,92,0.16)" : "none",
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
