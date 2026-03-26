"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { getAssetPath } from "@/lib/assets";
import { getImageFormats } from "@/lib/media";

type SmartImageProps = {
  bases: string[];
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fallback?: React.ReactNode;
  loading?: "lazy" | "eager";
  formats?: string[];
};

type ResolvedSource = {
  baseIndex: number;
  formatIndex: number;
};

const resolvedSourceCache = new Map<string, ResolvedSource>();

export function SmartImage({
  bases,
  alt,
  className,
  width,
  height,
  fallback,
  formats: customFormats,
  loading = "lazy",
}: SmartImageProps) {
	const formats = useMemo(() => {
		if (customFormats && customFormats.length > 0) {
			return customFormats;
		}
		return getImageFormats();
	}, [customFormats]);
	const safeBases = useMemo(
		() => bases.filter(Boolean).map((base) => getAssetPath(base)),
		[bases]
	);
	const cacheKey = `${safeBases.join("|")}::${formats.join("|")}`;
  const cachedSource = resolvedSourceCache.get(cacheKey);
  const [baseIndex, setBaseIndex] = useState(() => cachedSource?.baseIndex ?? 0);
  const [formatIndex, setFormatIndex] = useState(() => cachedSource?.formatIndex ?? 0);
  const [failed, setFailed] = useState(false);

  if (safeBases.length === 0) {
    return <>{fallback ?? null}</>;
  }

  if (failed) {
    return <>{fallback ?? null}</>;
  }

  const currentBase = safeBases[Math.min(baseIndex, safeBases.length - 1)];
  const currentFormat = formats[Math.min(formatIndex, formats.length - 1)];
  const src = `${currentBase}.${currentFormat}`;

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      width={width ?? 512}
      height={height ?? 512}
      loading={loading}
      unoptimized
      onError={() => {
        if (formatIndex < formats.length - 1) {
          setFormatIndex((current) => current + 1);
          return;
        }
        if (baseIndex < safeBases.length - 1) {
          setBaseIndex((current) => current + 1);
          setFormatIndex(0);
          return;
        }
        setFailed(true);
      }}
      onLoad={() => {
        resolvedSourceCache.set(cacheKey, { baseIndex, formatIndex });
      }}
    />
  );
}
