import { notFound } from "next/navigation";
import { AppShell } from "@/components/codex/AppShell";
import { getLocaleParams, isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return getLocaleParams();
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
