"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { LanguageSelector } from "./LanguageSelector";
import { useCurrentLocale } from "@/components/codex/locale/LocaleContext";
import { CodexSettingsButton } from "@/components/codex/settings/CodexSettingsButton";
import { localizePath, stripLocaleFromPath } from "@/lib/i18n";
import { UIIcon } from "./media/UIIcon";

interface NavLink {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_LINKS: NavLink[] = [
  {
    href: "/",
    label: "Home",
    icon: <UIIcon src="/ui/home.svg" className="w-5 h-5" scale={1.1} />,
  },
  {
    href: "/timeline",
    label: "Timeline",
    icon: <UIIcon src="/ui/timeline.svg" className="w-5 h-5" />,
  },
  {
    href: "/archive/characters",
    label: "Characters",
    icon: <UIIcon src="/ui/characters.svg" className="w-5 h-5" scale={1.2} />,
  },
  {
    href: "/archive/weapons",
    label: "Weapons",
    icon: <UIIcon src="/ui/weapons.svg" className="w-5 h-5" scale={1.2} />,
  },
  {
    href: "/archive/geniemons",
    label: "Geniemon",
    icon: <UIIcon src="/ui/geniemons.svg" className="w-5 h-5" />,
  },
  {
    href: "/archive/wedges",
    label: "Wedges",
    icon: <UIIcon src="/ui/wedges.svg" className="w-5 h-5" />,
  },
  {
    href: "/archive/items",
    label: "Items",
    icon: <UIIcon src="/ui/items.svg" className="w-5 h-5" />,
  },
];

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

// ─── Desktop Sidebar ───────────────────────────────────────────────────────────
function DesktopSidebar({ pathname }: { pathname: string }) {
  const currentLocale = useCurrentLocale();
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
          <div className="flex h-10 w-10 min-w-[40px] items-center justify-center rounded-xl
              bg-gradient-to-br from-[var(--accent-purple)] to-[var(--accent-blue)]
              shadow-[0_4px_20px_rgba(184,85,224,0.45)]
              transition-shadow group-hover/sidebar:shadow-[0_4px_28px_rgba(184,85,224,0.65)]">
            <span className="font-display text-lg font-bold text-white select-none">D</span>
          </div>
          <div className="flex flex-col overflow-hidden opacity-0 transition-all duration-300 group-hover/sidebar:opacity-100">
            <span className="whitespace-nowrap font-display text-base font-bold tracking-tight text-white leading-tight">
              DUET CODEX
            </span>
            <span className="whitespace-nowrap text-[10px] text-[var(--text-faint)] tracking-widest uppercase">
              Community Wiki
            </span>
          </div>
        </Link>
      </div>

      {/* Divider */}
      <div className="mx-3 mb-4 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />

      {/* Nav links */}
      <nav className="flex flex-1 flex-col gap-1 px-2.5 overflow-hidden">
        {NAV_LINKS.map((item) => {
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
                  {item.icon}
                </div>
              </div>

              {/* Label */}
              <span className="whitespace-nowrap text-sm font-semibold tracking-wide
                opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
                {item.label}
              </span>

              {/* Tooltip (collapsed only) */}
              <div className="pointer-events-none absolute left-[60px] z-[200] whitespace-nowrap
                rounded-lg bg-[rgba(6,4,14,0.95)] px-3 py-1.5 text-xs font-bold text-white
                opacity-0 shadow-2xl backdrop-blur-xl
                outline outline-1 outline-[rgba(255,255,255,0.1)]
                transition-all duration-150
                group-hover/item:opacity-100 group-hover/item:translate-x-1
                group-hover/sidebar:hidden">
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto shrink-0">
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
              Version Alpha 0.1.0
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Mobile Bottom Nav ─────────────────────────────────────────────────────────
// Shows only first 5 links + a "More" placeholder on tiny screens
const MOBILE_NAV_LINKS = NAV_LINKS.slice(0, 5);

function MobileBottomNav({ pathname }: { pathname: string }) {
  const currentLocale = useCurrentLocale();
  const normalizedPathname = stripLocaleFromPath(pathname);

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-center justify-around
        border-t border-[rgba(255,255,255,0.07)]
        bg-[rgba(10,6,20,0.90)] backdrop-blur-2xl
        safe-area-inset-bottom px-2 pt-2 pb-safe"
      style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom))" }}
    >
      {MOBILE_NAV_LINKS.map((item) => {
        const active = isActive(normalizedPathname, item.href);
        return (
          <Link
            key={item.href}
            href={localizePath(currentLocale, item.href)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl
              transition-all duration-200 active:scale-90 min-w-[44px]
              ${active
                ? "text-[var(--accent-gold)]"
                : "text-[var(--text-faint)] hover:text-[var(--text-muted)]"
              }`}
          >
            <div className={`transition-transform duration-200 ${active ? "scale-110 drop-shadow-[0_0_6px_rgba(240,192,96,0.5)]" : ""}`}>
              {item.icon}
            </div>
            <span className="text-[9px] font-semibold tracking-wide leading-none">
              {item.label}
            </span>
            {active && (
              <div className="absolute bottom-1.5 h-1 w-1 rounded-full bg-[var(--accent-gold)]" />
            )}
          </Link>
        );
      })}
    </nav>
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
