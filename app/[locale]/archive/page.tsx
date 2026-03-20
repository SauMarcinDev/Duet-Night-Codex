import { notFound } from "next/navigation";
import { LocaleRedirect } from "@/components/codex/locale/LocaleRedirect";
import { getLocaleParams, isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return getLocaleParams();
}

export default async function ArchiveIndexPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <LocaleRedirect forcedLocale={locale} targetPath="/archive/characters" />;
}
