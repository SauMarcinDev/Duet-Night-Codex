"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { LanguageSelector } from "./LanguageSelector";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { CodexSettingsButton } from "@/components/codex/settings/CodexSettingsButton";
import { getNestedTranslation, localizePath, stripLocaleFromPath } from "@/lib/i18n";
import { UIIcon } from "./media/UIIcon";
import { CODEX_NAV_LINKS } from "@/components/codex/codexNavLinks";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

function LanguageSelectorFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-full items-center rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]"
    >
      <div className="ml-2 flex h-8 w-8 min-w-[32px] items-center justify-center rounded-md border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.06)] text-[10px] font-bold tracking-widest text-white/65">
        ..
      </div>
    </div>
  );
}

const GITHUB_REPO_URL = "https://github.com/SauMarcinDev/Duet-Night-Codex";

type GitHubLinkButtonProps = {
  variant?: "sidebar" | "compact";
};

function GitHubLinkButton({ variant = "sidebar" }: GitHubLinkButtonProps) {
  const uiDictionary = useUiDictionary();
  const githubLabel = getNestedTranslation(uiDictionary, "ui.sidebar.github", "GitHub") ?? "GitHub";
  const githubSubtitle =
    getNestedTranslation(uiDictionary, "ui.sidebar.githubSubtitle", "Open repository") ??
    "Open repository";

  return (
    <a
      href={GITHUB_REPO_URL}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={githubLabel}
      className={
        variant === "compact"
          ? `group/github relative flex h-11 w-full items-center rounded-xl border px-3 transition-all duration-300
             border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]
             hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)]`
          : `group/github relative flex h-12 w-full items-center rounded-xl border transition-all duration-300
             border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]
             hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)]`
      }
    >
      <div
        className={`${variant === "compact" ? "" : "ml-2 "}flex h-8 w-8 min-w-[32px] items-center justify-center rounded-md border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.06)] text-white`}
        aria-hidden="true"
      >
        <UIIcon src="/ui/github.svg" className="h-[18px] w-[18px]" />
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
          {githubLabel}
        </span>
        <span className="truncate text-[10px] text-[var(--text-faint)]">
          {githubSubtitle}
        </span>
      </div>

      <div
        className={`mr-3 text-[var(--text-muted)] ${
          variant === "compact"
            ? ""
            : "opacity-0 transition-all duration-300 group-hover/sidebar:opacity-100"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path
            d="M7 17L17 7M9 7H17V15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {variant !== "compact" ? (
        <div className="pointer-events-none absolute left-[65px] z-[100] whitespace-nowrap rounded-md bg-[rgba(0,0,0,0.85)] px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-2xl backdrop-blur-md outline outline-1 outline-[rgba(255,255,255,0.1)] transition-all group-hover/github:translate-x-1 group-hover/github:opacity-100 group-hover/sidebar:hidden">
          {githubLabel}
        </div>
      ) : null}
    </a>
  );
}

// ─── Desktop Sidebar ───────────────────────────────────────────────────────────
function DesktopSidebar({ pathname }: { pathname: string }) {
  const currentLocale = useCurrentLocale();
  const uiDictionary = useUiDictionary();
  const normalizedPathname = stripLocaleFromPath(pathname);

  return (
    <aside
      className="group/sidebar hidden md:flex sticky top-0 left-0 z-50 h-dvh flex-col
        border-r border-[rgba(255,255,255,0.07)]
        bg-[rgba(12,8,22,0.65)] backdrop-blur-2xl
        py-5 transition-all duration-500 ease-[var(--ease-smooth)]
        w-[var(--sidebar-w-collapsed)] hover:w-[var(--sidebar-w-expanded)]
        overflow-hidden"
      style={{ minWidth: "var(--sidebar-w-collapsed)" }}
    >
      {/* Brand */}
      <div className="mb-8 flex h-14 items-center px-[13px] overflow-hidden">
        <Link href={localizePath(currentLocale, "/")} className="flex items-center gap-3 active:scale-95 transition-transform">
          <div className="relative h-10 w-10 min-w-[40px] shrink-0">
            <Image
              src="/ui/codex_logo_small.webp"
              alt="Duet Night Codex logo"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col overflow-hidden opacity-0 transition-all duration-300 group-hover/sidebar:opacity-100">
            <span className="whitespace-nowrap font-display text-[0.94rem] font-bold tracking-[-0.015em] text-white leading-tight">
              <span>DUET NIGHT </span>
              <span className="text-[var(--accent-gold)]">CODEX</span>
            </span>
            <span className="whitespace-nowrap text-[10px] text-[var(--text-faint)] tracking-widest uppercase">
              {getNestedTranslation(uiDictionary, "ui.sidebar.communityWiki", "Community Wiki")}
            </span>
          </div>
        </Link>
      </div>

      {/* Divider */}
      <div className="mx-3 mb-4 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />

      {/* Nav links */}
      <nav className="flex flex-1 flex-col gap-1 px-2.5 overflow-hidden">
        {CODEX_NAV_LINKS.map((item) => {
          const active = isActive(normalizedPathname, item.href);
          return (
            <Link
              key={item.href}
              href={localizePath(currentLocale, item.href)}
              className={`group/item relative flex h-11 items-center rounded-xl
                transition-all duration-200 overflow-hidden select-none
                ${active
                  ? "bg-[rgba(168,100,220,0.18)] text-[var(--accent-gold)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.06)] hover:text-white"
                }`}
            >
              {/* Active pill */}
              <div
                className={`absolute left-0 h-5 w-[3px] rounded-r-full bg-gradient-to-b from-[var(--accent-gold)] to-[var(--accent-purple)]
                  transition-all duration-300 ${active ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"}`}
              />

              {/* Icon */}
              <div className="flex h-11 w-[45px] min-w-[45px] items-center justify-center">
                <div className={`transition-transform duration-200 group-hover/item:scale-110
                  ${active ? "drop-shadow-[0_0_6px_rgba(240,192,96,0.6)]" : ""}`}>
                  <UIIcon src={item.iconSrc} className="w-5 h-5" scale={item.iconScale ?? 1} />
                </div>
              </div>

              {/* Label */}
              <span className="whitespace-nowrap text-sm font-semibold tracking-wide
                opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
                {getNestedTranslation(uiDictionary, item.labelKey, item.label)}
              </span>

              {/* Tooltip (collapsed only) */}
              <div className="pointer-events-none absolute left-[60px] z-[200] whitespace-nowrap
                rounded-lg bg-[rgba(6,4,14,0.95)] px-3 py-1.5 text-xs font-bold text-white
                opacity-0 shadow-2xl backdrop-blur-xl
                outline outline-1 outline-[rgba(255,255,255,0.1)]
                transition-all duration-150
                group-hover/item:opacity-100 group-hover/item:translate-x-1
                group-hover/sidebar:hidden">
                {getNestedTranslation(uiDictionary, item.labelKey, item.label)}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto shrink-0">
        <div className="px-2.5 mb-2">
          <GitHubLinkButton />
        </div>
        <div className="px-2.5 mb-2">
          <Suspense fallback={<LanguageSelectorFallback />}>
            <LanguageSelector />
          </Suspense>
        </div>
        <div className="px-2.5 mb-2">
          <CodexSettingsButton />
        </div>
        <div className="mx-2.5 border-t border-[rgba(255,255,255,0.05)] pt-3 pb-3">
          <div className="h-4 overflow-hidden pl-2">
            <span className="block whitespace-nowrap text-[10px] uppercase tracking-widest text-[var(--text-faint)] opacity-0 transition-opacity duration-300 group-hover/sidebar:opacity-100">
              {getNestedTranslation(uiDictionary, "ui.sidebar.version", "Version")} 0.1.0
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Mobile Bottom Nav ─────────────────────────────────────────────────────────
// Shows only first 5 links + a "More" placeholder on tiny screens
const MOBILE_PRIMARY_NAV_LINKS = CODEX_NAV_LINKS.slice(0, 4);
const MOBILE_OVERFLOW_NAV_LINKS = CODEX_NAV_LINKS.slice(4);

function MobileBottomNav({ pathname }: { pathname: string }) {
  const currentLocale = useCurrentLocale();
  const uiDictionary = useUiDictionary();
  const normalizedPathname = stripLocaleFromPath(pathname);
  const [isExpanded, setIsExpanded] = useState(false);
  const hasOverflow = MOBILE_OVERFLOW_NAV_LINKS.length > 0;
  const activeOverflowItem = MOBILE_OVERFLOW_NAV_LINKS.find((item) =>
    isActive(normalizedPathname, item.href)
  );
  const hasActiveOverflowLink = MOBILE_OVERFLOW_NAV_LINKS.some((item) =>
    isActive(normalizedPathname, item.href)
  );

  return (
    <div
      className="md:hidden fixed inset-0 z-50 pointer-events-none"
    >
      {isExpanded && (
        <button
          type="button"
          aria-label="Close mobile navigation"
          onClick={() => setIsExpanded(false)}
          className="absolute inset-0 z-0 pointer-events-auto bg-[rgba(6,4,14,0.22)] backdrop-blur-[2px]"
        />
      )}

      {hasOverflow && (
        <div
          className={`absolute bottom-[calc(max(8px,env(safe-area-inset-bottom))+62px)] inset-x-0 z-10 mx-2 overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.09)] bg-[rgba(14,10,26,0.94)] shadow-[0_-10px_35px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition-all duration-250 ${isExpanded
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
            }`}
        >
          <div className="grid grid-cols-3 gap-2 p-2">
            {MOBILE_OVERFLOW_NAV_LINKS.map((item) => {
              const active = isActive(normalizedPathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={localizePath(currentLocale, item.href)}
                  onClick={() => setIsExpanded(false)}
                  className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center transition-all duration-200 active:scale-95 ${active
                      ? "border border-[rgba(240,192,96,0.28)] bg-[rgba(240,192,96,0.12)] text-[var(--accent-gold)]"
                      : "border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.06)] hover:text-white"
                    }`}
                >
                  <div className={`transition-transform duration-200 ${active ? "scale-110 drop-shadow-[0_0_6px_rgba(240,192,96,0.45)]" : ""}`}>
                    <UIIcon src={item.iconSrc} className="h-5 w-5" scale={item.iconScale ?? 1} />
                  </div>
                  <span className="text-[10px] font-semibold leading-tight">
                    {getNestedTranslation(uiDictionary, item.labelKey, item.label)}
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="border-t border-[rgba(255,255,255,0.06)] p-2 pt-2">
            <div className="mb-2 px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--text-faint)]">
              {getNestedTranslation(uiDictionary, "ui.labels.tools", "Tools")}
            </div>
            <div className="mb-2">
              <GitHubLinkButton variant="compact" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Suspense fallback={<LanguageSelectorFallback />}>
                <LanguageSelector variant="compact" />
              </Suspense>
              <CodexSettingsButton variant="compact" />
            </div>
          </div>
        </div>
      )}

      <nav
        className="pointer-events-auto absolute bottom-0 inset-x-0 z-10 flex items-center justify-between rounded-t-2xl border-x border-t border-[rgba(255,255,255,0.07)]
          bg-[rgba(10,6,20,0.90)] backdrop-blur-2xl px-1.5 pt-2 shadow-[0_-8px_24px_rgba(0,0,0,0.25)]"
        style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom))" }}
      >
        {MOBILE_PRIMARY_NAV_LINKS.map((item) => {
          const active = isActive(normalizedPathname, item.href);
          return (
            <Link
              key={item.href}
              href={localizePath(currentLocale, item.href)}
              onClick={() => setIsExpanded(false)}
              className={`relative flex min-w-[52px] flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-1.5
                transition-all duration-200 active:scale-90
                ${active
                  ? "text-[var(--accent-gold)]"
                  : "text-[var(--text-faint)] hover:text-[var(--text-muted)]"
                }`}
            >
              <div className={`transition-transform duration-200 ${active ? "scale-110 drop-shadow-[0_0_6px_rgba(240,192,96,0.5)]" : ""}`}>
                <UIIcon src={item.iconSrc} className="w-5 h-5" scale={item.iconScale ?? 1} />
              </div>
              <span className="text-[9px] font-semibold tracking-wide leading-none">
                {getNestedTranslation(uiDictionary, item.labelKey, item.label)}
              </span>
            </Link>
          );
        })}

        {hasOverflow && (
          <button
            type="button"
            onClick={() => setIsExpanded((current) => !current)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? "Close navigation" : "More navigation"}
            className={`relative flex min-w-[52px] flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 transition-all duration-200 active:scale-90 ${isExpanded || hasActiveOverflowLink
                ? "text-[var(--accent-gold)]"
                : "text-[var(--text-faint)] hover:text-[var(--text-muted)]"
              }`}
          >
            <div className={`transition-all duration-200 ${isExpanded || hasActiveOverflowLink
                ? "scale-110 drop-shadow-[0_0_6px_rgba(240,192,96,0.5)]"
                : ""
              }`}>
              <div className="relative flex h-6 w-6 items-start justify-center">
                <svg viewBox="0 0 24 24" fill="none" className={`h-5 w-5 transition-transform duration-200 ${isExpanded ? "" : "rotate-180"}`}>
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {!isExpanded && activeOverflowItem ? (
                  <div className="absolute bottom-[-2px] flex h-3.5 w-3.5 items-center justify-center">
                    <UIIcon
                      src={activeOverflowItem.iconSrc}
                      className="h-2.5 w-2.5"
                      scale={activeOverflowItem.iconScale ?? 1}
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <span className="text-[9px] font-semibold tracking-wide leading-none">
              {getNestedTranslation(uiDictionary, "ui.labels.more", "More")}
            </span>
          </button>
        )}
      </nav>
    </div>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────
export function SidebarNav() {
  const pathname = usePathname();
  return (
    <>
      <DesktopSidebar pathname={pathname} />
      <MobileBottomNav pathname={pathname} />
    </>
  );
}
