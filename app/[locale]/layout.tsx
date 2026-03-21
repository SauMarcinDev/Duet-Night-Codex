import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AppShell } from "@/components/codex/AppShell";
import { getLocaleParams, isLocale } from "@/lib/i18n";
import { getCodexBrandName, getGameFullName } from "@/lib/gameBrand";

export function generateStaticParams() {
  return getLocaleParams();
}

export async function generateMetadata({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const codexBrandName = getCodexBrandName(locale);
  const gameFullName = getGameFullName(locale);

  return {
    title: {
      default: codexBrandName,
      template: `%s · ${codexBrandName}`,
    },
    description: `Community-driven, open-source ${gameFullName} database and wiki - characters, weapons, timelines, and more.`,
    openGraph: {
      title: codexBrandName,
      description: `Community-driven ${gameFullName} database and codex.`,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <AppShell locale={locale}>{children}</AppShell>;
}
