import { getNestedTranslation } from "@/lib/i18n";
import {
  formatWedgeValue,
  getLocalizedWedgeTrackName,
  getWedgeTrackByTranslationKey,
} from "@/lib/wedges";
import { DemonWedge, WedgeTrack } from "@/types";
import type { DetailDictionary } from "@/components/codex/details/simple-entity/common";

export type WedgeTrackAccent = {
  color: string;
  glow: string;
  bg: string;
  border: string;
};

export type WedgeRarityAccent = {
  color: string;
  border: string;
  shadow: string;
  sparkle: string;
  panelBg: string;
  panelBorder: string;
  badgeBg: string;
  textGlow: string;
  sheen: string;
};

const CURRENT_TRACKS: readonly WedgeTrack[] = ["Assault", "Sustain", "Ability", "Specialisation"];
const LEGACY_TRACK_ALIASES: Record<WedgeTrack, string> = {
  Assault: "Flame",
  Sustain: "Moon",
  Ability: "Diamond",
  Specialisation: "Circle",
};

export function buildWedgePolarityMap(dictionary: DetailDictionary | undefined): Record<string, string> {
  return CURRENT_TRACKS.reduce<Record<string, string>>((acc, track) => {
    const localized = getLocalizedWedgeTrackName(dictionary, track, false) || track;
    const localizedAlt = getLocalizedWedgeTrackName(dictionary, track, true) || track;
    acc[localized] = track;
    acc[localizedAlt] = track;
    acc[track] = track;
    acc[LEGACY_TRACK_ALIASES[track]] = track;
    return acc;
  }, {});
}

export function getWedgeTrackAccent(trackType?: DemonWedge["trackType"]): WedgeTrackAccent {
  switch (trackType) {
    case "Assault":
      return {
        color: "rgba(255,110,50,0.95)",
        glow: "rgba(255,100,40,0.22)",
        bg: "rgba(255,90,30,0.12)",
        border: "rgba(255,110,50,0.40)",
      };
    case "Sustain":
      return {
        color: "rgba(80,160,255,1.00)",
        glow: "rgba(60,140,255,0.20)",
        bg: "rgba(60,120,255,0.10)",
        border: "rgba(80,160,255,0.38)",
      };
    case "Ability":
      return {
        color: "rgba(80,230,220,1.00)",
        glow: "rgba(60,210,200,0.18)",
        bg: "rgba(50,200,190,0.10)",
        border: "rgba(80,230,220,0.38)",
      };
    case "Specialisation":
      return {
        color: "rgba(200,120,255,1.00)",
        glow: "rgba(160,80,255,0.20)",
        bg: "rgba(140,70,240,0.10)",
        border: "rgba(200,120,255,0.38)",
      };
    default:
      return {
        color: "rgba(240,192,96,1.00)",
        glow: "rgba(203,132,46,0.16)",
        bg: "rgba(203,132,46,0.08)",
        border: "rgba(240,192,96,0.32)",
      };
  }
}

export function getWedgeRarityAccent(rarity: number): WedgeRarityAccent {
  switch (rarity) {
    case 5:
      return {
        color: "#f6c85d",
        border: "rgba(246,200,93,0.52)",
        shadow: "rgba(246,200,93,0.30)",
        sparkle: "rgba(246,200,93,0.14)",
        panelBg: "rgba(246,200,93,0.10)",
        panelBorder: "rgba(246,200,93,0.22)",
        badgeBg: "rgba(246,200,93,0.16)",
        textGlow: "rgba(246,200,93,0.26)",
        sheen: "rgba(255,244,205,0.22)",
      };
    case 4:
      return {
        color: "#b68cff",
        border: "rgba(182,140,255,0.46)",
        shadow: "rgba(182,140,255,0.28)",
        sparkle: "rgba(182,140,255,0.12)",
        panelBg: "rgba(182,140,255,0.09)",
        panelBorder: "rgba(182,140,255,0.20)",
        badgeBg: "rgba(182,140,255,0.14)",
        textGlow: "rgba(182,140,255,0.24)",
        sheen: "rgba(226,210,255,0.16)",
      };
    case 3:
      return {
        color: "#79b4ff",
        border: "rgba(121,180,255,0.52)",
        shadow: "rgba(121,180,255,0.30)",
        sparkle: "rgba(121,180,255,0.15)",
        panelBg: "rgba(121,180,255,0.13)",
        panelBorder: "rgba(121,180,255,0.24)",
        badgeBg: "rgba(121,180,255,0.18)",
        textGlow: "rgba(121,180,255,0.28)",
        sheen: "rgba(214,231,255,0.16)",
      };
    case 2:
      return {
        color: "#57dcc8",
        border: "rgba(87,220,200,0.50)",
        shadow: "rgba(87,220,200,0.28)",
        sparkle: "rgba(87,220,200,0.14)",
        panelBg: "rgba(87,220,200,0.12)",
        panelBorder: "rgba(87,220,200,0.22)",
        badgeBg: "rgba(87,220,200,0.17)",
        textGlow: "rgba(87,220,200,0.26)",
        sheen: "rgba(198,246,238,0.14)",
      };
    case 1:
    default:
      return {
        color: "#d4d7de",
        border: "rgba(212,215,222,0.48)",
        shadow: "rgba(212,215,222,0.24)",
        sparkle: "rgba(212,215,222,0.13)",
        panelBg: "rgba(212,215,222,0.11)",
        panelBorder: "rgba(212,215,222,0.22)",
        badgeBg: "rgba(212,215,222,0.16)",
        textGlow: "rgba(212,215,222,0.24)",
        sheen: "rgba(245,247,250,0.14)",
      };
  }
}

export function resolveWedgeEffectDescription({
  dictionary,
  entity,
  normalizedLevel,
  useTrackShapeAsName,
}: {
  dictionary?: DetailDictionary;
  entity: DemonWedge;
  normalizedLevel: number;
  useTrackShapeAsName: boolean;
}): string | null {
  const effectKey = typeof entity.effect?.description === "string"
    && entity.effect.description.includes(".")
    && /^[A-Za-z0-9_.-]+$/.test(entity.effect.description)
    ? entity.effect.description
    : null;

  const effectTemplate = entity.effect
    ? (effectKey
      ? getNestedTranslation(dictionary ?? {}, effectKey)
      : String(entity.effect.description))
    : null;

  if (!effectTemplate) return null;

  return entity.effect?.params?.reduce((text, param, index) => {
    const formattedValue = param.text
      ? (
        (typeof param.text === "string" && param.text.includes("."))
          ? (() => {
            const track = getWedgeTrackByTranslationKey(param.text);
            if (track) {
              return getLocalizedWedgeTrackName(dictionary, track, useTrackShapeAsName) || param.text;
            }
            return getNestedTranslation(dictionary ?? {}, param.text, param.text) || param.text;
          })()
          : String(param.text)
      )
      : (() => {
        const rawValue = param.values?.[normalizedLevel] ?? param.values?.[0];
        if (rawValue === undefined) return "";
        return `<H>${formatWedgeValue(rawValue)}${param.isPercentage ? "%" : ""}</H>`;
      })();

    return text.replace(new RegExp(`\\{${index}\\}`, "g"), formattedValue);
  }, effectTemplate) ?? effectTemplate;
}
