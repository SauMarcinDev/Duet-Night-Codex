import { SidebarNav } from "@/components/codex/SidebarNav";
import { AuroraBg } from "@/components/codex/AuroraBg";
import { LocaleProvider } from "@/components/codex/locale/LocaleContext";
import { UiDictionaryProvider } from "@/components/codex/locale/UiDictionaryContext";
import { CodexSettingsProvider } from "@/components/codex/settings/CodexSettingsContext";
import { getDictionary, Locale } from "@/lib/i18n";

export async function AppShell({
  locale,
  children,
}: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  const uiDictionary = await getDictionary(locale, "ui");
  const scopedUiDictionary = { ui: uiDictionary as Record<string, unknown> };

  return (
    <LocaleProvider locale={locale}>
      <UiDictionaryProvider dictionary={scopedUiDictionary}>
        <CodexSettingsProvider>
          <div className="flex min-h-dvh bg-[var(--app-bg)] text-[var(--text-main)] overflow-hidden">
            {/* Ambient animated aurora fixed behind everything */}
            <AuroraBg />

            {/* Sidebar hidden on mobile, shown on md+ */}
            <SidebarNav />

            {/* Main scroll area */}
            <main data-codex-scroll-root="true" className="relative z-10 h-dvh flex-1 overflow-y-auto overflow-x-hidden">
              <div className="mx-auto w-full max-w-[1700px] p-4 md:p-8 mobile-nav-spacer">
                {children}
              </div>
            </main>
          </div>
        </CodexSettingsProvider>
      </UiDictionaryProvider>
    </LocaleProvider>
  );
}
