import type { Metadata } from "next";
import { getCodexBrandName, getGameFullName, isChineseLocale } from "@/lib/gameBrand";
import { type Locale, localizePath } from "@/lib/i18n";

type CodexPageMetadataOptions = {
  locale: Locale;
  title?: string | null;
  description?: string | null;
  path?: string;
  image?: string | null;
  imageAlt?: string | null;
  type?: "website" | "article";
};

const ABSOLUTE_URL_REGEX = /^(?:https?:)?\/\//i;

function normalizeSiteUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed.replace(/\/+$/, "");
  }
  return `https://${trimmed.replace(/\/+$/, "")}`;
}

export function getSiteUrl(): string | null {
  return (
    normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL)
    ?? normalizeSiteUrl(process.env.SITE_URL)
    ?? normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL)
    ?? normalizeSiteUrl(process.env.VERCEL_URL)
    ?? (process.env.NODE_ENV !== "production" ? "http://localhost:3000" : null)
  );
}

export function getMetadataBase(): URL | undefined {
  const siteUrl = getSiteUrl();
  return siteUrl ? new URL(siteUrl) : undefined;
}

export function toMetadataImageUrl(pathOrBase: string, preferredFormat = "webp"): string {
  if (!pathOrBase) return pathOrBase;
  if (/[?#]/.test(pathOrBase)) return pathOrBase;
  if (/\.[a-z0-9]+$/i.test(pathOrBase)) return pathOrBase;
  return `${pathOrBase}.${preferredFormat}`;
}

function buildLocalizedPath(locale: Locale, path: string): string {
  return localizePath(locale, path.startsWith("/") ? path : `/${path}`);
}

function resolveAbsoluteUrl(siteUrl: string | null, value: string): string {
  if (!value) return value;
  if (ABSOLUTE_URL_REGEX.test(value)) return value;
  if (!siteUrl) return value;
  return new URL(value, `${siteUrl}/`).toString();
}

export function formatEntityMetadataTitle(
  locale: Locale,
  primaryName: string,
  secondaryName?: string | null
): string {
  const trimmedPrimary = primaryName.trim();
  const trimmedSecondary = secondaryName?.trim();

  if (
    isChineseLocale(locale)
    && trimmedSecondary
    && trimmedSecondary.toLowerCase() !== trimmedPrimary.toLowerCase()
  ) {
    return `${trimmedPrimary} / ${trimmedSecondary}`;
  }

  return trimmedPrimary;
}

export function createCodexPageMetadata({
  locale,
  title,
  description,
  path = "/",
  image,
  imageAlt,
  type = "website",
}: CodexPageMetadataOptions): Metadata {
  const codexBrandName = getCodexBrandName(locale);
  const gameFullName = getGameFullName(locale);
  const normalizedTitle = title?.trim() || null;
  const pageTitle = normalizedTitle || codexBrandName;
  const pageDescription =
    description?.trim()
    || `Community-driven ${gameFullName} database and codex.`;
  const canonicalPath = buildLocalizedPath(locale, path);
  const siteUrl = getSiteUrl();
  const resolvedImage = image?.trim() ? resolveAbsoluteUrl(siteUrl, image.trim()) : null;

  return {
    ...(normalizedTitle ? { title: normalizedTitle } : {}),
    description: pageDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalPath,
      siteName: codexBrandName,
      type,
      images: resolvedImage
        ? [
            {
              url: resolvedImage,
              alt: imageAlt?.trim() || pageTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: resolvedImage ? "summary_large_image" : "summary",
      title: pageTitle,
      description: pageDescription,
      images: resolvedImage ? [resolvedImage] : undefined,
    },
  };
}
