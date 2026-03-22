"use client";

import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { getNestedTranslation, LOCALES, LOCALE_STORAGE_KEY, Locale, localizePath, stripLocaleFromPath } from "@/lib/i18n";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type PanelPosition = {
  top: number;
  left: number;
  width: number;
};

type LanguageSelectorProps = {
  variant?: "sidebar" | "compact";
};

export function LanguageSelector({ variant = "sidebar" }: LanguageSelectorProps) {
  const currentLocale = useCurrentLocale();
  const uiDictionary = useUiDictionary();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [isPositioned, setIsPositioned] = useState(false);
  const [panelPosition, setPanelPosition] = useState<PanelPosition>({
    top: 0,
    left: 0,
    width: 260,
  });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeLocale = LOCALES.find((locale) => locale.code === currentLocale) || LOCALES[0];

  const handleLanguageChange = (code: Locale) => {
    const basePath = stripLocaleFromPath(pathname);
    const queryString = searchParams.toString();
    const nextPath = `${basePath}${queryString ? `?${queryString}` : ""}`;

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, code);
    } catch {
      // Ignore persistence errors and keep navigating with the chosen locale.
    }

    router.push(localizePath(code, nextPath));
    setIsOpen(false);
    setIsPositioned(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      setIsOpen(false);
      setIsPositioned(false);
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsPositioned(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      if (!triggerRef.current || !panelRef.current) return;

      const triggerRect = triggerRef.current.getBoundingClientRect();
      const panelRect = panelRef.current.getBoundingClientRect();
      const viewportPadding = 8;
      const gap = 8;
      const minWidth = Math.max(triggerRect.width, 260);
      const width = Math.min(Math.max(panelRect.width, minWidth), 360);

      const left = Math.min(
        Math.max(triggerRect.left, viewportPadding),
        window.innerWidth - width - viewportPadding
      );

      const topAbove = triggerRect.top - panelRect.height - gap;
      const topBelow = triggerRect.bottom + gap;
      const canFitAbove = topAbove >= viewportPadding;
      const canFitBelow = topBelow + panelRect.height <= window.innerHeight - viewportPadding;
      const top = canFitAbove || !canFitBelow
        ? Math.max(viewportPadding, topAbove)
        : Math.min(topBelow, window.innerHeight - panelRect.height - viewportPadding);

      setPanelPosition({ top, left, width });
      setIsPositioned(true);
    };

    const frameId = window.requestAnimationFrame(updatePosition);
    const handleViewportChange = () => updatePosition();

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [isOpen]);

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        onClick={() => {
          setIsOpen((prev) => {
            if (prev) setIsPositioned(false);
            return !prev;
          });
        }}
        className={
          variant === "compact"
            ? `group/lang relative flex h-11 w-full items-center rounded-xl border px-3 transition-all duration-300 ${
                isOpen
                  ? "bg-[rgba(154,143,208,0.2)] border-[var(--accent-gold)]"
                  : "bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.08)]"
              } hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]`
            : `group/lang relative flex h-12 w-full items-center rounded-xl border transition-all duration-300 ${
                isOpen
                  ? "bg-[rgba(154,143,208,0.2)] border-[var(--accent-gold)]"
                  : "bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.08)]"
              } hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]`
        }
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <div className={`${variant === "compact" ? "" : "ml-2 "}flex h-8 w-8 min-w-[32px] items-center justify-center rounded-md border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.06)] text-[10px] font-bold tracking-widest text-white`}>
          {activeLocale.flag}
        </div>

        <span className={`ml-3 flex-1 whitespace-nowrap text-left text-xs font-bold tracking-wider text-white ${
          variant === "compact" ? "" : "opacity-0 transition-opacity duration-300 group-hover/sidebar:opacity-100"
        }`}>
          {activeLocale.name}
        </span>

        <svg
          className={`${variant === "compact" ? "" : "mr-3 "}h-4 w-4 text-[var(--text-muted)] ${
            variant === "compact" ? "opacity-100" : "opacity-0 transition-all duration-300 group-hover/sidebar:opacity-100"
          } ${
            isOpen ? "rotate-180" : ""
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>

        {variant !== "compact" && !isOpen && (
          <div className="pointer-events-none absolute left-[65px] z-[100] whitespace-nowrap rounded-md bg-[rgba(0,0,0,0.85)] px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-2xl backdrop-blur-md outline outline-1 outline-[rgba(255,255,255,0.1)] transition-all group-hover/lang:translate-x-1 group-hover/lang:opacity-100 group-hover/sidebar:hidden">
            {activeLocale.name}
          </div>
        )}
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={panelRef}
            role="menu"
            className={`fixed z-[9999] rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(20,15,35,0.98)] p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.7)] backdrop-blur-2xl transition-opacity duration-150 ${
              isPositioned ? "opacity-100" : "opacity-0"
            }`}
            style={{
              top: panelPosition.top,
              left: panelPosition.left,
              width: panelPosition.width,
            }}
          >
            <div className="mb-1 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {getNestedTranslation(uiDictionary, "ui.languageSelector.title", "Select Language")}
            </div>
            <div className="max-h-[55vh] overflow-y-auto pr-1">
              {LOCALES.map((locale) => (
                <button
                  key={locale.code}
                  onClick={() => handleLanguageChange(locale.code)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                    currentLocale === locale.code
                      ? "bg-[rgba(154,143,208,0.2)] text-[var(--accent-gold)]"
                      : "text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.05)] hover:text-white"
                  }`}
                >
                  <span className="flex h-6 w-8 shrink-0 items-center justify-center rounded border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.06)] text-[10px] font-bold tracking-widest">
                    {locale.flag}
                  </span>
                  <span className="truncate text-left">{locale.name}</span>
                  {currentLocale === locale.code && (
                    <svg
                      className="ml-auto h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
