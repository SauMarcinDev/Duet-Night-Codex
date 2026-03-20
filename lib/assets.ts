const LOCAL_MODE = "local";
const CDN_MODE = "cdn";

function normalizePath(path: string): string {
  return path.replace(/^\/+/, "");
}

/**
 * Build asset URLs with a simple local/CDN switch.
 * - local mode: `/images/foo.png`
 * - cdn mode: `${NEXT_PUBLIC_CDN_BASE_URL}/images/foo.png`
 */
export function getAssetPath(path: string): string {
  const safePath = normalizePath(path);
  const mode = (process.env.NEXT_PUBLIC_ASSET_MODE ?? LOCAL_MODE).toLowerCase();
  const cdnBase = (process.env.NEXT_PUBLIC_CDN_BASE_URL ?? "").replace(/\/+$/, "");

  if (mode === CDN_MODE && cdnBase) {
    return `${cdnBase}/${safePath}`;
  }

  return `/${safePath}`;
}

