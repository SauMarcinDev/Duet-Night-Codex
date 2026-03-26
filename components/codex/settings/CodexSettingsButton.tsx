"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { CodexSettingsDialog } from "@/components/codex/settings/CodexSettingsDialog";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import { IconSettings } from "@/components/codex/settings/codexSettingsUi";
import { createTranslator } from "@/lib/i18n";

type CodexSettingsButtonProps = {
  variant?: "sidebar" | "compact";
};

export function CodexSettingsButton({
  variant = "sidebar",
}: CodexSettingsButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const uiDictionary = useUiDictionary();
  const t = createTranslator(uiDictionary);
  const { skillAttributeDecimals } = useCodexSettings();

  const tt = (
    key: string,
    fallback: string,
    params?: Record<string, string | number>
  ) => t(key, params) ?? fallback;
  const settingsLabel = tt("ui.menus.settings", "Settings");
  const precisionSummary = tt(
    "ui.codexSettings.button.precisionSummary",
    `Precision: ${skillAttributeDecimals}`,
    { value: skillAttributeDecimals }
  );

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

  return (
    <>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          variant === "compact"
            ? `group/settings relative flex h-11 w-full items-center rounded-xl border px-3 transition-all duration-300 ${
                isOpen
                  ? "border-[var(--accent-gold)] bg-[rgba(154,143,208,0.2)]"
                  : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]"
              } hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)]`
            : `group/settings relative flex h-12 w-full items-center rounded-xl border transition-all duration-300 ${
                isOpen
                  ? "border-[var(--accent-gold)] bg-[rgba(154,143,208,0.2)]"
                  : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]"
              } hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)]`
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

        <div
          className={`ml-3 flex min-w-0 flex-1 flex-col overflow-hidden text-left ${
            variant === "compact"
              ? ""
              : "opacity-0 transition-opacity duration-300 group-hover/sidebar:opacity-100"
          }`}
        >
          <span
            className={`truncate text-xs font-bold ${
              variant === "compact" ? "" : "uppercase tracking-wider"
            } text-white`}
          >
            {settingsLabel}
          </span>
          <span className="truncate text-[10px] text-[var(--text-faint)]">
            {precisionSummary}
          </span>
        </div>

        {variant !== "compact" && !isOpen ? (
          <div className="pointer-events-none absolute left-[65px] z-[100] whitespace-nowrap rounded-md bg-[rgba(0,0,0,0.85)] px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-2xl backdrop-blur-md outline outline-1 outline-[rgba(255,255,255,0.1)] transition-all group-hover/settings:translate-x-1 group-hover/settings:opacity-100 group-hover/sidebar:hidden">
            {settingsLabel}
          </div>
        ) : null}
      </button>

      {isOpen
        ? createPortal(
            <div
              className="fixed inset-0 flex items-center justify-center p-4"
              style={{ zIndex: 2147483647 }}
            >
              <button
                className="absolute inset-0 z-0"
                style={{
                  backgroundColor: "rgba(5, 4, 18, 0.82)",
                  backdropFilter: "blur(4px)",
                }}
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
                aria-label={tt(
                  "ui.codexSettings.dialog.closeAriaLabel",
                  "Close settings"
                )}
              />

              <div ref={panelRef}>
                <CodexSettingsDialog onClose={() => setIsOpen(false)} />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
