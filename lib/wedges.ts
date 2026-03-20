import { getNestedTranslation } from "@/lib/i18n";
import {
	DemonWedge,
	WedgeModType,
	WedgeSuitability,
	WedgeTrack,
	WEDGE_TRACK_ALT_TRANSLATION_KEY,
	WEDGE_MOD_TYPE_LABEL_KEY,
	WEDGE_TRACK_TRANSLATION_KEY,
} from "@/types";

type Dictionary = Record<string, unknown>;

type WedgeLocaleEntry = {
	name?: string;
};

type WedgeLocaleMeta = {
	nameOrder?: "prefix-first" | "suffix-last";
	separator?: string;
};

const WEDGE_SUITABILITY_LABEL_KEY: Record<WedgeSuitability["type"], string> = {
	Character: "ui.suitabilityTypes.character",
	Melee: "ui.suitabilityTypes.melee",
	Ranged: "ui.suitabilityTypes.ranged",
	MeleeConsonance: "ui.suitabilityTypes.meleeConsonance",
	RangedConsonance: "ui.suitabilityTypes.rangedConsonance",
};

function getWedgeLocaleEntry(
	dictionary: Dictionary | undefined,
	key: string | number | undefined,
): WedgeLocaleEntry | null {
	if (key === undefined || key === null) return null;
	const entry = dictionary?.[String(key)];
	return entry && typeof entry === "object" ? entry as WedgeLocaleEntry : null;
}

function getWedgeLocaleMeta(dictionary: Dictionary | undefined): WedgeLocaleMeta | null {
	const meta = dictionary?._meta;
	return meta && typeof meta === "object" ? meta as WedgeLocaleMeta : null;
}

function getWedgeTypePrefix(
	dictionary: Dictionary | undefined,
	typeKey: string | undefined,
): string {
	if (!typeKey) return "";
	const types = dictionary?._types;
	if (!types || typeof types !== "object") return "";
	const typeEntry = (types as Record<string, unknown>)[typeKey];
	if (!typeEntry || typeof typeEntry !== "object") return "";
	const prefix = (typeEntry as Record<string, unknown>).prefix;
	return typeof prefix === "string" ? prefix : "";
}

function resolveWedgeText(
	dictionary: Dictionary | undefined,
	value: string | undefined,
	fallback = "",
): string {
	if (!value) return fallback;

	const shouldTryTranslation = value.includes(".") && /^[A-Za-z0-9_.-]+$/.test(value);
	if (shouldTryTranslation) {
		return getNestedTranslation(dictionary ?? {}, value, fallback || value) || fallback || value;
	}

	return value;
}

function resolveLocalizedWedgeNameValue(
	dictionary: Dictionary | undefined,
	name: DemonWedge["name"],
): string {
	if (typeof name !== "string") {
		return String(name);
	}

	const localeEntry = getWedgeLocaleEntry(dictionary, name);
	if (localeEntry?.name) {
		return localeEntry.name;
	}

	const nestedName = getNestedTranslation(dictionary ?? {}, `${name}.name`);
	if (nestedName) {
		return nestedName;
	}

	return resolveWedgeText(dictionary, name, name);
}

export function buildWedgeDisplayName(
	prefix: string | undefined,
	name: string,
	options?: WedgeLocaleMeta | null,
): string {
	const trimmedPrefix = (prefix || "").trim();
	const trimmedName = name.trim();
	if (!trimmedPrefix) return trimmedName;
	if (!trimmedName) return trimmedPrefix;
	const nameOrder = options?.nameOrder ?? "prefix-first";
	const separator = options?.separator ?? " ";
	if (nameOrder === "suffix-last") {
		return `${trimmedName}${separator}${trimmedPrefix}`.trim();
	}
	return `${trimmedPrefix}${separator}${trimmedName}`.trim();
}

export function getLocalizedWedgeName(
	dictionary: Dictionary | undefined,
	wedge: {
		id: string | number;
		typeKey?: string;
		name: DemonWedge["name"];
	},
): string {
	const localeMeta = getWedgeLocaleMeta(dictionary);
	const localizedName = resolveLocalizedWedgeNameValue(dictionary, wedge.name);
	const localizedPrefix = getWedgeTypePrefix(dictionary, wedge.typeKey);

	return buildWedgeDisplayName(localizedPrefix, localizedName, localeMeta);
}

export function getLocalizedWedgeSimpleName(
	dictionary: Dictionary | undefined,
	wedge: {
		id: string | number;
		name: DemonWedge["name"];
	},
): string {
	return resolveLocalizedWedgeNameValue(dictionary, wedge.name).trim();
}

export function getLocalizedWedgeAttributeLabel(
	dictionary: Dictionary | undefined,
	label: DemonWedge["attributes"][number]["label"],
): string {
	if (typeof label === "string" && label.includes(".")) {
		return getNestedTranslation(dictionary ?? {}, label, label) || label;
	}

	return typeof label === "string" ? label : String(label);
}

export function getLocalizedWedgeAttributeDescription(
	dictionary: Dictionary | undefined,
	label: DemonWedge["attributes"][number]["label"],
): string | null {
	if (typeof label === "string" && label.includes(".")) {
		const descriptionKey = `${label}.description`;
		return getNestedTranslation(dictionary ?? {}, descriptionKey) || null;
	}

	return null;
}

export function getLocalizedWedgeSource(
	dictionary: Dictionary | undefined,
	source: DemonWedge["source"],
): string {
	return getLocalizedWedgeSources(dictionary, source).join(" / ");
}

function getLocalizedWedgeSourceText(
	dictionary: Dictionary | undefined,
	text: DemonWedge["source"][number]["text"],
): string {
	if (typeof text === "string" && text.includes(".")) {
		return getNestedTranslation(dictionary ?? {}, text, text) || text;
	}

	return typeof text === "string" ? text : String(text);
}

export function getLocalizedWedgeSources(
	dictionary: Dictionary | undefined,
	source: DemonWedge["source"] | undefined,
): string[] {
	if (!Array.isArray(source)) {
		return [];
	}

	return source
		.map((entry) => getLocalizedWedgeSourceText(dictionary, entry.text))
			.filter((entry) => entry.length > 0);
}

export function getLocalizedWedgeTrackName(
	dictionary: Dictionary | undefined,
	track: WedgeTrack | undefined,
	useAltName = false,
): string | null {
	if (!track) return null;
	const translationKey = useAltName
		? WEDGE_TRACK_ALT_TRANSLATION_KEY[track]
		: WEDGE_TRACK_TRANSLATION_KEY[track];
	return getNestedTranslation(dictionary ?? {}, translationKey, track) || track;
}

export function getWedgeTrackAssetKey(track: WedgeTrack | undefined): string {
	if (!track) return "";
	return track.toLowerCase();
}

export function getWedgeTrackByTranslationKey(key: string | undefined): WedgeTrack | null {
	if (!key) return null;
	const match = Object.entries(WEDGE_TRACK_TRANSLATION_KEY).find(([, translationKey]) => translationKey === key);
	return (match?.[0] as WedgeTrack | undefined) || null;
}

function humanizeWedgeModType(modType: WedgeModType): string {
	switch (modType) {
		case "DualBlades":
			return "Dual Blades";
		case "Greatsword":
			return "Greatsword";
		case "Polearm":
			return "Polearm";
		case "Katana":
			return "Katana";
		case "Sword":
			return "Sword";
	}
}

export function getLocalizedWedgeModType(
	dictionary: Dictionary | undefined,
	modType: WedgeModType | undefined,
): string | null {
	if (!modType) return null;
	const translationKey = WEDGE_MOD_TYPE_LABEL_KEY[modType];
	return getNestedTranslation(dictionary ?? {}, translationKey, humanizeWedgeModType(modType))
		|| humanizeWedgeModType(modType);
}

function humanizeWedgeSuitabilityType(type: WedgeSuitability["type"]): string {
	switch (type) {
		case "Character":
			return "Character";
		case "Melee":
			return "Melee Weapon";
		case "Ranged":
			return "Ranged Weapon";
		case "MeleeConsonance":
			return "Melee Consonance Weapon";
		case "RangedConsonance":
			return "Ranged Consonance Weapon";
	}
}

export function getLocalizedWedgeSuitabilityType(
	dictionary: Dictionary | undefined,
	type: WedgeSuitability["type"],
): string {
	const translationKey = WEDGE_SUITABILITY_LABEL_KEY[type];
	return getNestedTranslation(dictionary ?? {}, translationKey, humanizeWedgeSuitabilityType(type))
		|| humanizeWedgeSuitabilityType(type);
}

export function formatWedgeValue(value: number): string {
	if (!Number.isFinite(value)) return "0";
	if (Number.isInteger(value)) return String(value);
	return value.toFixed(2).replace(/\.?0+$/, "");
}

export function formatSignedWedgeValue(value: number): string {
	if (!Number.isFinite(value)) return "0";
	const formatted = formatWedgeValue(value);
	return value > 0 ? `+${formatted}` : formatted;
}
