"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { createTranslator } from "@/lib/i18n";

// ── Inline SVG icons ────────────────────────────────────────────────────────

function IconSettings() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function IconWarning() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function IconDisplay() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

function IconAccessibility() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="1" />
      <path d="m9 20 3-6 3 6" />
      <path d="m6 8 6 2 6-2" />
      <path d="M12 10v4" />
    </svg>
  );
}

function IconDev() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

// ── Section header ──────────────────────────────────────────────────────────

function SectionHeader({ icon, label, accent = false }: { icon: React.ReactNode; label: string; accent?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}>
      <span style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "22px",
        height: "22px",
        borderRadius: "6px",
        background: accent
          ? "rgba(240,80,80,0.18)"
          : "rgba(168,100,220,0.18)",
        color: accent ? "rgba(255,120,120,1)" : "var(--accent-purple)",
        flexShrink: 0,
      }}>
        {icon}
      </span>
      <span style={{
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: accent ? "rgba(255,150,150,0.9)" : "rgba(180,140,255,0.85)",
      }}>
        {label}
      </span>
      <div style={{ flex: 1, height: "1px", background: accent ? "rgba(240,80,80,0.18)" : "rgba(168,100,220,0.12)" }} />
    </div>
  );
}

// ── Toggle row (for placeholder settings) ───────────────────────────────────

function ToggleRow({
  label,
  description,
  value,
  onChange,
  disabled = false,
  badge,
}: {
  label: string;
  description?: string;
  value: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
  badge?: string;
}) {
  return (
    <div
      onClick={() => { if (!disabled && onChange) onChange(!value); }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        padding: "10px 12px",
        borderRadius: "10px",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        cursor: disabled ? "default" : "pointer",
        transition: "background 0.2s, border-color 0.2s",
        opacity: disabled ? 0.55 : 1,
      }}
      onMouseEnter={(e) => {
        if (!disabled) (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.06)";
      }}
      onMouseLeave={(e) => {
        if (!disabled) (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "12px", fontWeight: 600, color: "white" }}>{label}</span>
          {badge && (
            <span style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "1px 5px",
              borderRadius: "4px",
              background: "rgba(168,100,220,0.2)",
              border: "1px solid rgba(168,100,220,0.35)",
              color: "rgba(200,150,255,0.9)",
            }}>
              {badge}
            </span>
          )}
        </div>
        {description && (
          <p style={{ margin: "2px 0 0", fontSize: "10px", color: "rgba(180,165,210,0.75)", lineHeight: 1.4 }}>
            {description}
          </p>
        )}
      </div>

      {/* Pill toggle */}
      <div style={{
        position: "relative",
        width: "36px",
        height: "20px",
        borderRadius: "10px",
        background: value ? "rgba(168,100,220,0.7)" : "rgba(255,255,255,0.12)",
        border: `1px solid ${value ? "rgba(200,130,255,0.6)" : "rgba(255,255,255,0.15)"}`,
        transition: "background 0.2s, border-color 0.2s",
        flexShrink: 0,
        boxShadow: value ? "0 0 10px rgba(168,100,220,0.4)" : "none",
      }}>
        <div style={{
          position: "absolute",
          top: "2px",
          left: value ? "18px" : "2px",
          width: "14px",
          height: "14px",
          borderRadius: "50%",
          background: "white",
          transition: "left 0.2s cubic-bezier(0.34,1.56,0.64,1)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
        }} />
      </div>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────

type CodexSettingsButtonProps = {
  variant?: "sidebar" | "compact";
};

export function CodexSettingsButton({ variant = "sidebar" }: CodexSettingsButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const uiDictionary = useUiDictionary();
  const t = createTranslator(uiDictionary);
  const {
    skillAttributeDecimals,
    setSkillAttributeDecimals,
    minSkillAttributeDecimals,
    maxSkillAttributeDecimals,
    applyWeaponSkillEffectsByDefault,
    setApplyWeaponSkillEffectsByDefault,
    showUnreleasedContent,
    setShowUnreleasedContent,
    showInternalIds,
    setShowInternalIds,
    showInternalNames,
    setShowInternalNames,
    showWedgesSimpleName,
    setShowWedgesSimpleName,
    useTrackShapeAsName,
    setUseTrackShapeAsName,
    useVividRarityTheme,
    setUseVividRarityTheme,
    highContrast,
    setHighContrast,
    compactCards,
    setCompactCards,
  } = useCodexSettings();

  const tt = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t(key, params) ?? fallback;
  const settingsLabel = tt("ui.menus.settings", "Settings");
  const precisionSummary = tt("ui.codexSettings.button.precisionSummary", `Precision: ${skillAttributeDecimals}`, {
    value: skillAttributeDecimals,
  });
  const soonBadge = tt("ui.codexSettings.badges.soon", "Soon");

  // Placeholder-only states (not persisted — intentionally local)
  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      setIsOpen(false);
    };

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [isOpen]);

  // Track slider as percentage for the gradient fill
  const precisionOptions = Array.from(
    { length: maxSkillAttributeDecimals - minSkillAttributeDecimals + 1 },
    (_, index) => minSkillAttributeDecimals + index
  );

  return (
    <>
      {/* ── Sidebar trigger button ── */}
      <button
        ref={triggerRef}
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          variant === "compact"
            ? `group/settings relative flex h-11 w-full items-center rounded-xl border px-3 transition-all duration-300 ${
                isOpen
                  ? "bg-[rgba(154,143,208,0.2)] border-[var(--accent-gold)]"
                  : "bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.08)]"
              } hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]`
            : `group/settings relative flex h-12 w-full items-center rounded-xl border transition-all duration-300 ${
                isOpen
                  ? "bg-[rgba(154,143,208,0.2)] border-[var(--accent-gold)]"
                  : "bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.08)]"
              } hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]`
        }
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <div
          className={`${variant === "compact" ? "" : "ml-2 "}flex h-8 w-8 min-w-[32px] items-center justify-center rounded-md border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.06)] text-white`}
          aria-hidden
        >
          <IconSettings />
        </div>

        <div className={`ml-3 flex min-w-0 flex-1 flex-col overflow-hidden text-left ${
          variant === "compact" ? "" : "opacity-0 transition-opacity duration-300 group-hover/sidebar:opacity-100"
        }`}>
          <span className={`truncate text-xs font-bold ${variant === "compact" ? "" : "uppercase tracking-wider"} text-white`}>
            {settingsLabel}
          </span>
          <span className={`truncate text-[10px] text-[var(--text-faint)] ${variant === "compact" ? "" : ""}`}>
            {precisionSummary}
          </span>
        </div>

        {variant !== "compact" && !isOpen && (
          <div className="pointer-events-none absolute left-[65px] z-[100] whitespace-nowrap rounded-md bg-[rgba(0,0,0,0.85)] px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-2xl backdrop-blur-md outline outline-1 outline-[rgba(255,255,255,0.1)] transition-all group-hover/settings:translate-x-1 group-hover/settings:opacity-100 group-hover/sidebar:hidden">
            {settingsLabel}
          </div>
        )}
      </button>

      {/* ── Modal panel ── */}
      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 flex items-center justify-center p-4"
            style={{ zIndex: 2147483647 }}
          >
	            {/* Backdrop */}
	            <button
	              className="absolute inset-0 z-0"
	              style={{ backgroundColor: "rgba(5, 4, 18, 0.82)", backdropFilter: "blur(4px)" }}
	              onPointerDown={(event) => {
	                event.preventDefault();
	                event.stopPropagation();
	              }}
	              onPointerUp={(event) => {
	                event.preventDefault();
	                event.stopPropagation();
	              }}
	              onClick={(event) => {
	                event.preventDefault();
	                event.stopPropagation();
	                setIsOpen(false);
	              }}
	              aria-label={tt("ui.codexSettings.dialog.closeAriaLabel", "Close settings")}
	            />

            {/* Panel */}
            <div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={tt("ui.codexSettings.dialog.ariaLabel", "Settings")}
              style={{
                position: "relative",
                zIndex: 2147483647,
                width: "min(92vw, 560px)",
                maxHeight: "90vh",
                overflowY: "auto",
                borderRadius: "20px",
                background: "linear-gradient(160deg, #211838 0%, #1a1230 60%, #1e1530 100%)",
                border: "1px solid rgba(168,100,220,0.3)",
                boxShadow: "0 32px 96px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.05) inset, 0 1px 0 rgba(255,255,255,0.1) inset",
                padding: "0",
                animation: "fade-up 0.22s cubic-bezier(0.34,1.56,0.64,1) both",
              }}
            >
	              <div className="codex-settings-sticky-header" style={{ position: "relative", zIndex: 2 }}>
	                {/* Header gradient bar */}
	                <div style={{
	                  height: "3px",
	                  borderRadius: "20px 20px 0 0",
	                  background: "linear-gradient(90deg, var(--accent-purple) 0%, var(--accent-gold) 50%, var(--accent-teal) 100%)",
	                }} />
	
	                {/* Header */}
	                <div style={{ padding: "20px 22px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
	                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
	                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
	                      <div style={{
	                        display: "flex",
	                        alignItems: "center",
	                        justifyContent: "center",
	                        width: "36px",
	                        height: "36px",
	                        borderRadius: "10px",
	                        background: "rgba(168,100,220,0.2)",
	                        border: "1px solid rgba(168,100,220,0.35)",
	                        color: "var(--accent-purple)",
	                        flexShrink: 0,
	                      }}>
	                        <IconSettings />
	                      </div>
	                      <div>
	                        <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "white", lineHeight: 1.2 }}>
	                          {tt("ui.codexSettings.dialog.title", "Codex Settings")}
	                        </h3>
	                        <p style={{ margin: "3px 0 0", fontSize: "11px", color: "rgba(180,165,210,0.75)", lineHeight: 1.3 }}>
	                          {tt("ui.codexSettings.dialog.subtitle", "Customize how data is displayed and explored.")}
	                        </p>
	                      </div>
	                    </div>
	
	                    <button
	                      onClick={() => setIsOpen(false)}
	                      style={{
	                        display: "flex",
	                        alignItems: "center",
	                        justifyContent: "center",
	                        width: "30px",
	                        height: "30px",
	                        borderRadius: "8px",
	                        border: "1px solid rgba(255,255,255,0.15)",
	                        background: "rgba(255,255,255,0.06)",
	                        color: "rgba(200,190,230,0.8)",
	                        cursor: "pointer",
	                        transition: "background 0.15s, color 0.15s",
	                        flexShrink: 0,
	                      }}
	                      onMouseEnter={(e) => {
	                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)";
	                        (e.currentTarget as HTMLButtonElement).style.color = "white";
	                      }}
	                      onMouseLeave={(e) => {
	                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
	                        (e.currentTarget as HTMLButtonElement).style.color = "rgba(200,190,230,0.8)";
	                      }}
	                    >
	                      <IconClose />
	                    </button>
	                  </div>
	                </div>
	              </div>

              {/* Body */}
              <div style={{ padding: "18px 22px 22px", display: "flex", flexDirection: "column", gap: "20px" }}>

                {/* ── DISPLAY section ── */}
                <div>
                  <SectionHeader icon={<IconDisplay />} label={tt("ui.codexSettings.sections.display", "Display")} />

                  {/* Number precision */}
                  <div style={{
                    padding: "14px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    marginBottom: "8px",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                      <div>
                        <p style={{ margin: 0, fontSize: "12px", fontWeight: 600, color: "white" }}>
                          {tt("ui.codexSettings.precision.label", "Number precision")}
                        </p>
                        <p style={{ margin: "2px 0 0", fontSize: "10px", color: "rgba(180,165,210,0.7)", lineHeight: 1.4 }}>
                          {tt("ui.codexSettings.precision.description", "Max decimal places for skill values and base ATK.")}
                        </p>
                      </div>
                      <span style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: "28px",
                        height: "28px",
                        borderRadius: "7px",
                        background: "rgba(240,192,96,0.15)",
                        border: "1px solid rgba(240,192,96,0.35)",
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "var(--accent-gold)",
                        fontFamily: "monospace",
                      }}>
                        {skillAttributeDecimals}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <button
                        onClick={() => setSkillAttributeDecimals(skillAttributeDecimals - 1)}
                        disabled={skillAttributeDecimals <= minSkillAttributeDecimals}
                        aria-label={tt("ui.codexSettings.actions.decreasePrecision", "Decrease precision")}
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "7px",
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: "rgba(255,255,255,0.08)",
                          color: "white",
                          fontSize: "16px",
                          lineHeight: 1,
                          cursor: skillAttributeDecimals <= minSkillAttributeDecimals ? "not-allowed" : "pointer",
                          opacity: skillAttributeDecimals <= minSkillAttributeDecimals ? 0.35 : 1,
                          transition: "background 0.15s",
                          flexShrink: 0,
                        }}
                      >
                        -
                      </button>

	                      <div
	                        style={{
	                          flex: 1,
	                          display: "grid",
	                          gridTemplateColumns: `repeat(${precisionOptions.length}, minmax(0, 1fr))`,
	                          gap: "6px",
	                        }}
	                      >
	                        {precisionOptions.map((option) => {
	                          const isActive = option === skillAttributeDecimals;
	                          return (
	                            <button
	                              key={option}
	                              type="button"
	                              onClick={() => setSkillAttributeDecimals(option)}
	                              style={{
	                                height: "24px",
	                                borderRadius: "7px",
	                                border: `1px solid ${isActive ? "rgba(240,192,96,0.45)" : "rgba(255,255,255,0.14)"}`,
	                                background: isActive
	                                  ? "linear-gradient(135deg, rgba(180,96,214,0.38) 0%, rgba(240,192,96,0.20) 100%)"
	                                  : "rgba(255,255,255,0.05)",
	                                color: isActive ? "white" : "rgba(220,214,236,0.82)",
	                                fontSize: "11px",
	                                fontWeight: 700,
	                                fontFamily: "monospace",
	                                cursor: "pointer",
	                                transition: "background 0.15s, border-color 0.15s, color 0.15s",
	                                boxShadow: isActive ? "0 0 14px rgba(240,192,96,0.12)" : "none",
	                              }}
	                            >
	                              {option}
	                            </button>
	                          );
	                        })}
	                      </div>

                      <button
                        onClick={() => setSkillAttributeDecimals(skillAttributeDecimals + 1)}
                        disabled={skillAttributeDecimals >= maxSkillAttributeDecimals}
                        aria-label={tt("ui.codexSettings.actions.increasePrecision", "Increase precision")}
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "7px",
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: "rgba(255,255,255,0.08)",
                          color: "white",
                          fontSize: "16px",
                          lineHeight: 1,
                          cursor: skillAttributeDecimals >= maxSkillAttributeDecimals ? "not-allowed" : "pointer",
                          opacity: skillAttributeDecimals >= maxSkillAttributeDecimals ? 0.35 : 1,
                          transition: "background 0.15s",
                          flexShrink: 0,
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>

		                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
		                    <ToggleRow
		                      label={tt("ui.codexSettings.toggles.applyWeaponSkillEffects.label", "Apply weapon skill effects")}
		                      description={tt("ui.codexSettings.toggles.applyWeaponSkillEffects.description", "Use skill-based stat modifiers by default on weapon detail pages.")}
		                      value={applyWeaponSkillEffectsByDefault}
		                      onChange={setApplyWeaponSkillEffectsByDefault}
		                    />
		                    <ToggleRow
		                      label={tt("ui.codexSettings.toggles.compactDetailCards.label", "Compact detail cards")}
		                      description={tt("ui.codexSettings.toggles.compactDetailCards.description", "Condense character and weapon info cards.")}
		                      value={compactCards}
		                      onChange={setCompactCards}
		                      badge={soonBadge}
		                    />
		                  </div>
                </div>

                {/* ── ACCESSIBILITY section ── */}
                <div>
	                  <SectionHeader icon={<IconAccessibility />} label={tt("ui.codexSettings.sections.accessibility", "Accessibility")} />
	                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
	                    <ToggleRow
	                      label={tt("ui.codexSettings.toggles.showWedgesSimpleName.label", "Show wedges simple name")}
	                      description={tt("ui.codexSettings.toggles.showWedgesSimpleName.description", "Hide wedge family or group prefixes in archive grid titles.")}
	                      value={showWedgesSimpleName}
	                      onChange={setShowWedgesSimpleName}
	                    />
	                    <ToggleRow
	                      label={tt("ui.codexSettings.toggles.useTrackShapeAsName.label", "Use track shape as name")}
	                      description={tt("ui.codexSettings.toggles.useTrackShapeAsName.description", "Display Flame, Moon, Diamond, and Circle instead of Assault, Sustain, Ability, and Specialisation.")}
	                      value={useTrackShapeAsName}
	                      onChange={setUseTrackShapeAsName}
	                    />
	                    <ToggleRow
	                      label={tt("ui.codexSettings.toggles.useVividRarityTheme.label", "Use vivid rarity theme")}
	                      description={tt("ui.codexSettings.toggles.useVividRarityTheme.description", "Apply the colorful geniemons rarity palette to all rarity-based archive cards.")}
	                      value={useVividRarityTheme}
	                      onChange={setUseVividRarityTheme}
	                    />
		                    <ToggleRow
		                      label={tt("ui.codexSettings.toggles.highContrastMode.label", "High contrast mode")}
		                      description={tt("ui.codexSettings.toggles.highContrastMode.description", "Increase text and border contrast for readability.")}
		                      value={highContrast}
		                      onChange={setHighContrast}
		                    />
	                  </div>
                </div>

                {/* ── DEVELOPER section ── */}
                <div>
	                  <SectionHeader icon={<IconDev />} label={tt("ui.codexSettings.sections.developer", "Developer")} />
	                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
	                    <ToggleRow
	                      label={tt("ui.codexSettings.toggles.showInternalIds.label", "Show internal IDs")}
	                      description={tt("ui.codexSettings.toggles.showInternalIds.description", "Display raw data IDs used in the source files.")}
	                      value={showInternalIds}
	                      onChange={setShowInternalIds}
	                    />
	                    <ToggleRow
	                      label={tt("ui.codexSettings.toggles.showInternalNames.label", "Show internal names")}
	                      description={tt("ui.codexSettings.toggles.showInternalNames.description", "Use file-based internal names as the primary title where available.")}
	                      value={showInternalNames}
	                      onChange={setShowInternalNames}
                    />
                  </div>
                </div>

                {/* ── UNRELEASED CONTENT — danger zone ── */}
                <div style={{
                  borderRadius: "14px",
                  border: "1px solid rgba(220,60,60,0.45)",
                  background: "linear-gradient(135deg, rgba(80,15,15,0.9) 0%, rgba(60,10,20,0.85) 100%)",
                  overflow: "hidden",
                  boxShadow: "0 0 30px rgba(200,40,40,0.1) inset",
                }}>
                  {/* Danger header bar */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 14px",
                    borderBottom: "1px solid rgba(220,60,60,0.25)",
                    background: "rgba(200,40,40,0.12)",
                  }}>
                    <span style={{ color: "rgba(255,100,100,1)", display: "flex", alignItems: "center" }}>
                      <IconWarning />
                    </span>
                    <span style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(255,120,120,0.92)",
                    }}>
                      {tt("ui.codexSettings.unreleased.header", "Warning - Unreleased content")}
                    </span>
                  </div>

                  <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
                    <div>
                      <p style={{ margin: 0, fontSize: "12px", fontWeight: 600, color: "rgba(255,210,210,0.95)" }}>
                        {tt("ui.codexSettings.toggles.showUnreleasedContent.label", "Show unreleased content")}
                      </p>
                      <p style={{ margin: "4px 0 0", fontSize: "10px", color: "rgba(255,185,185,0.7)", lineHeight: 1.45 }}>
                        {tt("ui.codexSettings.toggles.showUnreleasedContent.description", "Data may be incomplete, inaccurate, or subject to change at any time without notice.")}
                      </p>
                    </div>

                    {/* Danger toggle */}
                    <div
                      onClick={() => setShowUnreleasedContent(!showUnreleasedContent)}
                      style={{
                        position: "relative",
                        width: "44px",
                        height: "24px",
                        borderRadius: "12px",
                        background: showUnreleasedContent
                          ? "rgba(220,50,50,0.75)"
                          : "rgba(255,255,255,0.1)",
                        border: `1px solid ${showUnreleasedContent ? "rgba(255,100,100,0.7)" : "rgba(255,255,255,0.18)"}`,
                        transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s",
                        cursor: "pointer",
                        flexShrink: 0,
                        boxShadow: showUnreleasedContent ? "0 0 14px rgba(220,50,50,0.45)" : "none",
                      }}
                    >
                      <div style={{
                        position: "absolute",
                        top: "3px",
                        left: showUnreleasedContent ? "22px" : "3px",
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        background: showUnreleasedContent ? "rgba(255,200,200,1)" : "rgba(255,255,255,0.8)",
                        transition: "left 0.2s cubic-bezier(0.34,1.56,0.64,1)",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
                      }} />
                    </div>
                  </div>

                  {showUnreleasedContent && (
                    <div style={{
                      margin: "0 14px 12px",
                      padding: "8px 10px",
                      borderRadius: "8px",
                      background: "rgba(220,50,50,0.15)",
                      border: "1px solid rgba(220,60,60,0.3)",
                    }}>
                      <p style={{ margin: 0, fontSize: "10px", color: "rgba(255,170,170,0.9)", lineHeight: 1.5 }}>
                        {tt("ui.codexSettings.unreleased.activeNotice", "Unreleased content is now visible. Some entries may display placeholder values or be missing entirely.")}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer note */}
                <p style={{
                  margin: 0,
                  fontSize: "10px",
                  color: "rgba(160,145,190,0.5)",
                  textAlign: "center",
                  lineHeight: 1.5,
                }}>
                  {tt("ui.codexSettings.footer.placeholderNote", "Settings marked \"Soon\" are placeholders and may change in future updates.", { badge: soonBadge })}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
