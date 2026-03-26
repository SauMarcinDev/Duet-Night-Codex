const LOCAL_MODE = "local";
const CDN_MODE = "cdn";
const DEFAULT_CDN_OWNER = "SauMarcinDev";
const DEFAULT_CDN_REPO = "Duet-Night-Codex";
const DEFAULT_CDN_REF = "main";
const ABSOLUTE_ASSET_URL_REGEX = /^(?:[a-z][a-z\d+\-.]*:)?\/\//i;

function normalizePath(path: string): string {
  return path.replace(/^\/+/, "");
}

function isAbsoluteAssetUrl(path: string): boolean {
  return (
    ABSOLUTE_ASSET_URL_REGEX.test(path)
    || path.startsWith("data:")
    || path.startsWith("blob:")
  );
}

function getDefaultAssetMode(): string {
  return process.env.NODE_ENV === "production" ? CDN_MODE : LOCAL_MODE;
}

function getDefaultCdnBaseUrl(): string {
  const owner = (process.env.NEXT_PUBLIC_CDN_GITHUB_OWNER ?? DEFAULT_CDN_OWNER).trim();
  const repo = (process.env.NEXT_PUBLIC_CDN_GITHUB_REPO ?? DEFAULT_CDN_REPO).trim();
  const ref = (process.env.NEXT_PUBLIC_CDN_GITHUB_REF ?? DEFAULT_CDN_REF).trim();
  return `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${ref}/public`;
}

/**
 * Build asset URLs with a simple local/CDN switch.
 * - local mode: `/images/foo.png`
 * - cdn mode: `https://cdn.jsdelivr.net/gh/<owner>/<repo>@<ref>/public/images/foo.png`
 */
export function getAssetPath(path: string): string {
  if (isAbsoluteAssetUrl(path)) {
    return path;
  }

  const safePath = normalizePath(path);
  const mode = (process.env.NEXT_PUBLIC_ASSET_MODE ?? getDefaultAssetMode()).toLowerCase();
  const cdnBase = (process.env.NEXT_PUBLIC_CDN_BASE_URL ?? getDefaultCdnBaseUrl()).replace(/\/+$/, "");

  if (mode === CDN_MODE && cdnBase) {
    return `${cdnBase}/${safePath}`;
  }

  return `/${safePath}`;
}

