"use client";

import { CSSProperties, useSyncExternalStore } from "react";
import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { getNestedTranslation } from "@/lib/i18n";
import { ReleaseBadgeKind } from "@/lib/release";

type ReleaseVisuals = {
  label: string;
  badgeStyle: CSSProperties;
  bannerStyle: CSSProperties;
  bannerAccentStyle: CSSProperties;
  bannerTitleStyle: CSSProperties;
  bannerBodyStyle: CSSProperties;
  icon: string;
};

const RELEASE_NOTICE_STORAGE_KEY = "dnacodex.release-notice-dismissed:v1";
const releaseNoticeListeners = new Set<() => void>();

function readDismissedReleaseNotices(): Record<string, true> {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.localStorage.getItem(RELEASE_NOTICE_STORAGE_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, true>) : {};
  } catch {
    return {};
  }
}

function persistDismissedReleaseNotice(key: string) {
  if (typeof window === "undefined") return;

  try {
    const current = readDismissedReleaseNotices();
    current[key] = true;
    window.localStorage.setItem(RELEASE_NOTICE_STORAGE_KEY, JSON.stringify(current));
    releaseNoticeListeners.forEach((listener) => listener());
  } catch {
    // Ignore storage errors and keep the banner dismissible for the current session.
  }
}

function clearDismissedReleaseNotice(key: string) {
  if (typeof window === "undefined") return;

  try {
    const current = readDismissedReleaseNotices();
    if (key in current) {
      delete current[key];
      window.localStorage.setItem(RELEASE_NOTICE_STORAGE_KEY, JSON.stringify(current));
    }
    releaseNoticeListeners.forEach((listener) => listener());
  } catch {
    // Ignore storage errors and keep the banner recoverable for the current session.
  }
}

function subscribeReleaseNoticeStore(listener: () => void) {
  releaseNoticeListeners.add(listener);
  return () => {
    releaseNoticeListeners.delete(listener);
  };
}

function getReleaseNoticeDismissalKey(
  badgeKind: ReleaseBadgeKind,
  releaseDate: string,
  noticeKey?: string
) {
  return `${noticeKey ?? "global"}::${badgeKind}::${releaseDate}`;
}

function getIsReleaseNoticeDismissed(dismissalKey: string) {
  if (typeof window === "undefined") return false;
  return Boolean(readDismissedReleaseNotices()[dismissalKey]);
}

function useReleaseNoticeDismissed(dismissalKey: string) {
  return useSyncExternalStore(
    subscribeReleaseNoticeStore,
    () => getIsReleaseNoticeDismissed(dismissalKey),
    () => false
  );
}

function getReleaseVisuals(badgeKind: ReleaseBadgeKind): ReleaseVisuals | null {
  if (badgeKind === "unreleased") {
    return {
      label: "Unreleased",
      icon: "!",
      badgeStyle: {
        borderColor: "rgba(255,100,100,0.72)",
        background: "linear-gradient(135deg, rgba(120,24,24,0.96) 0%, rgba(92,16,30,0.92) 100%)",
        color: "rgba(255,210,210,0.98)",
        boxShadow: "0 0 14px rgba(220,50,50,0.28)",
      },
      bannerStyle: {
        borderColor: "rgba(220,60,60,0.45)",
        background: "linear-gradient(135deg, rgba(80,15,15,0.94) 0%, rgba(60,10,20,0.88) 100%)",
        boxShadow: "0 0 30px rgba(200,40,40,0.1) inset",
      },
      bannerAccentStyle: {
        color: "rgba(255,100,100,1)",
        background: "rgba(200,40,40,0.12)",
        borderColor: "rgba(220,60,60,0.25)",
      },
      bannerTitleStyle: {
        color: "rgba(255,120,120,0.92)",
      },
      bannerBodyStyle: {
        color: "rgba(255,210,210,0.95)",
      },
    };
  }

  if (badgeKind === "soon") {
    return {
      label: "Soon",
      icon: "S",
      badgeStyle: {
        borderColor: "rgba(255,170,92,0.72)",
        background: "linear-gradient(135deg, rgba(144,78,18,0.96) 0%, rgba(110,52,14,0.92) 100%)",
        color: "rgba(255,225,190,0.98)",
        boxShadow: "0 0 14px rgba(255,145,60,0.24)",
      },
      bannerStyle: {
        borderColor: "rgba(255,145,60,0.4)",
        background: "linear-gradient(135deg, rgba(92,48,10,0.94) 0%, rgba(72,34,8,0.88) 100%)",
        boxShadow: "0 0 30px rgba(255,145,60,0.08) inset",
      },
      bannerAccentStyle: {
        color: "rgba(255,176,92,0.98)",
        background: "rgba(255,145,60,0.12)",
        borderColor: "rgba(255,145,60,0.22)",
      },
      bannerTitleStyle: {
        color: "rgba(255,192,126,0.92)",
      },
      bannerBodyStyle: {
        color: "rgba(255,228,194,0.95)",
      },
    };
  }

  if (badgeKind === "new") {
    return {
      label: "New",
      icon: "N",
      badgeStyle: {
        borderColor: "rgba(240,192,96,0.72)",
        background: "linear-gradient(135deg, rgba(136,96,18,0.96) 0%, rgba(94,64,14,0.92) 100%)",
        color: "rgba(255,235,176,0.98)",
        boxShadow: "0 0 14px rgba(240,192,96,0.24)",
      },
      bannerStyle: {
        borderColor: "rgba(240,192,96,0.4)",
        background: "linear-gradient(135deg, rgba(94,67,14,0.94) 0%, rgba(67,46,12,0.88) 100%)",
        boxShadow: "0 0 30px rgba(240,192,96,0.08) inset",
      },
      bannerAccentStyle: {
        color: "rgba(255,214,112,0.98)",
        background: "rgba(240,192,96,0.12)",
        borderColor: "rgba(240,192,96,0.22)",
      },
      bannerTitleStyle: {
        color: "rgba(255,220,140,0.92)",
      },
      bannerBodyStyle: {
        color: "rgba(255,234,182,0.95)",
      },
    };
  }

  return null;
}

export function ReleaseCornerBadge({ badgeKind }: { badgeKind: ReleaseBadgeKind }) {
  const visuals = getReleaseVisuals(badgeKind);
  const uiDictionary = useUiDictionary();
  if (!visuals) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-1.5 z-30 flex justify-end px-1.5">
      <span
        className="inline-flex items-center whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[8px] font-black uppercase tracking-[0.14em] backdrop-blur-sm"
        style={visuals.badgeStyle}
      >
        {getNestedTranslation(uiDictionary, `ui.release.badges.${badgeKind}`, visuals.label)}
      </span>
    </div>
  );
}

export function ReleaseNoticeToggleBadge({
  badgeKind,
  releaseDate,
  noticeKey,
  className = "",
}: {
  badgeKind: ReleaseBadgeKind;
  releaseDate: string;
  noticeKey?: string;
  className?: string;
}) {
  const visuals = getReleaseVisuals(badgeKind);
  const uiDictionary = useUiDictionary();
  const dismissalKey = getReleaseNoticeDismissalKey(badgeKind, releaseDate, noticeKey);
  const isDismissed = useReleaseNoticeDismissed(dismissalKey);
  const restoreLabel =
    getNestedTranslation(uiDictionary, "ui.release.banner.restore", "Show release notice again")
    || "Show release notice again";

  if (!visuals || !isDismissed) return null;

  return (
    <button
      type="button"
      aria-label={restoreLabel}
      title={restoreLabel}
      onClick={() => clearDismissedReleaseNotice(dismissalKey)}
      className={`inline-flex cursor-pointer items-center whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[8px] font-black uppercase tracking-[0.14em] backdrop-blur-sm transition-transform hover:-translate-y-px ${className}`.trim()}
      style={visuals.badgeStyle}
    >
      {getNestedTranslation(uiDictionary, `ui.release.badges.${badgeKind}`, visuals.label)}
    </button>
  );
}

export function ReleaseNoticeBanner({
  badgeKind,
  releaseDate,
  noticeKey,
}: {
  badgeKind: ReleaseBadgeKind;
  releaseDate: string;
  noticeKey?: string;
}) {
  const visuals = getReleaseVisuals(badgeKind);
  const uiDictionary = useUiDictionary();
  const dismissalKey = getReleaseNoticeDismissalKey(badgeKind, releaseDate, noticeKey);
  const isDismissed = useReleaseNoticeDismissed(dismissalKey);

  if (!visuals || isDismissed) return null;

  const title =
    badgeKind === "unreleased"
      ? (
        getNestedTranslation(uiDictionary, "ui.release.banner.title.unreleased", "Warning - Unreleased content")
        || "Warning - Unreleased content"
      )
      : badgeKind === "soon"
        ? (
          getNestedTranslation(uiDictionary, "ui.release.banner.title.soon", "Notice - Coming soon")
          || "Notice - Coming soon"
        )
        : (
          getNestedTranslation(uiDictionary, "ui.release.banner.title.new", "Notice - Recently released")
          || "Notice - Recently released"
        );
  const description =
    badgeKind === "unreleased"
      ? (
        getNestedTranslation(
          uiDictionary,
          "ui.release.banner.description.unreleased",
          "This entry is not live yet. Data may still change before release. Planned date: {date}."
        ) || "This entry is not live yet. Data may still change before release. Planned date: {date}."
      ).replace("{date}", releaseDate)
      : badgeKind === "soon"
        ? (
          getNestedTranslation(
            uiDictionary,
            "ui.release.banner.description.soon",
            "This entry is not playable yet, but its release is close. Planned date: {date}."
          ) || "This entry is not playable yet, but its release is close. Planned date: {date}."
        ).replace("{date}", releaseDate)
        : (
          getNestedTranslation(
            uiDictionary,
            "ui.release.banner.description.new",
            "This entry was released within the last 40 days. Release date: {date}."
          ) || "This entry was released within the last 40 days. Release date: {date}."
        ).replace("{date}", releaseDate);
  const dismissLabel =
    getNestedTranslation(uiDictionary, "ui.release.banner.dismiss", "Dismiss release notice")
    || "Dismiss release notice";

  return (
    <div className="mb-4 overflow-hidden rounded-[14px] border" style={visuals.bannerStyle}>
      <div
        className="flex items-center gap-2 border-b px-4 py-2.5"
        style={{
          ...visuals.bannerAccentStyle,
          borderBottomColor: visuals.bannerAccentStyle.borderColor,
        }}
      >
        <span
          className="inline-flex h-5 w-5 items-center justify-center rounded-full border text-[11px] font-black"
          style={{
            color: visuals.bannerAccentStyle.color,
            borderColor: visuals.bannerAccentStyle.borderColor,
            background: "rgba(0,0,0,0.12)",
          }}
        >
          {visuals.icon}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.12em]" style={visuals.bannerTitleStyle}>
          {title}
        </span>
        <button
          type="button"
          aria-label={dismissLabel}
          title={dismissLabel}
          onClick={() => persistDismissedReleaseNotice(dismissalKey)}
          className="ml-auto inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border text-[12px] font-black leading-none transition-colors hover:bg-[rgba(255,255,255,0.08)]"
          style={{
            color: visuals.bannerAccentStyle.color,
            borderColor: visuals.bannerAccentStyle.borderColor,
            background: "rgba(0,0,0,0.08)",
          }}
        >
          <span aria-hidden="true">X</span>
        </button>
      </div>

      <div className="px-4 py-3">
        <p className="text-sm leading-relaxed" style={visuals.bannerBodyStyle}>
          {description}
        </p>
      </div>
    </div>
  );
}
