import type { Locale } from "@/lib/i18n";

export function isChineseLocale(locale: Locale): boolean {
  return locale === "cn" || locale === "tc";
}

export function getGameBrandName(locale: Locale): string {
  return isChineseLocale(locale) ? "二重螺旋" : "Duet Night";
}

export function getGameFullName(locale: Locale): string {
  return isChineseLocale(locale) ? "二重螺旋" : "Duet Night Abyss";
}

export function getCodexBrandName(locale: Locale): string {
  return `${getGameBrandName(locale)} Codex`;
}
