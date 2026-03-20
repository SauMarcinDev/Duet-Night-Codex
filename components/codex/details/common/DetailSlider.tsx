type DetailSliderProps = {
  min: number;
  max: number;
  value: number;
  onChange: (val: number) => void;
  small?: boolean;
};

export function DetailSlider({
  min,
  max,
  value,
  onChange,
  small = false,
}: DetailSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="relative flex items-center">
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full z-10 ${small ? "small h-4" : "h-6"}`}
        style={{ touchAction: 'none' }}
        onPointerDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      />
      <div
        className={`absolute left-0 right-0 rounded-full bg-[rgba(255,255,255,0.10)] overflow-hidden pointer-events-none ${small ? "h-[3px]" : "h-[6px]"}`}
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--accent-gold)] to-[#f8e0a0] shadow-[0_0_10px_rgba(240,192,96,0.45)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
