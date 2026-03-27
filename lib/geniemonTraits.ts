import {
	INACTIVE_GENIEMON_TRAIT_BY_ID,
	type InactiveGeniemonTraitId,
} from "@/data/geniemons/_traits";
import { getNestedTranslation } from "@/lib/i18n";
import type {
	InactiveGeniemonTraitDefinition,
	InactiveGeniemonTraitIconKey,
	InactiveGeniemonTraitRarity,
} from "@/types";

export type { InactiveGeniemonTraitRarity } from "@/types";

type InactiveGeniemonTraitRarityTheme = {
	accentColor: string;
	glowColor: string;
	borderColor: string;
	backgroundColor: string;
	labelColor: string;
};

const INACTIVE_GENIEMON_TRAIT_RARITY_THEMES: Record<InactiveGeniemonTraitRarity, InactiveGeniemonTraitRarityTheme> = {
	5: {
		accentColor: "#F2D58B",
		glowColor: "rgba(242, 213, 139, 0.22)",
		borderColor: "rgba(242, 213, 139, 0.24)",
		backgroundColor: "rgba(242, 213, 139, 0.06)",
		labelColor: "rgba(255, 238, 191, 0.78)",
	},
	4: {
		accentColor: "#E38BFF",
		glowColor: "rgba(227, 139, 255, 0.24)",
		borderColor: "rgba(227, 139, 255, 0.26)",
		backgroundColor: "rgba(227, 139, 255, 0.08)",
		labelColor: "rgba(255, 214, 248, 0.86)",
	},
	3: {
		accentColor: "#79C7FF",
		glowColor: "rgba(121, 199, 255, 0.22)",
		borderColor: "rgba(121, 199, 255, 0.22)",
		backgroundColor: "rgba(121, 199, 255, 0.06)",
		labelColor: "rgba(205, 236, 255, 0.8)",
	},
};

export type InactiveGeniemonTraitMeta = InactiveGeniemonTraitDefinition & {
	iconPath: string;
	fallbackDescription: string;
};

function getInactiveGeniemonTraitIconPath(iconKey: InactiveGeniemonTraitIconKey): string {
	return `/common/geniemon/${iconKey}.svg`;
}

function formatInactiveGeniemonTraitFallbackDescription(
	meta: Pick<InactiveGeniemonTraitMeta, "description" | "values" | "valueKind">,
	rarity: InactiveGeniemonTraitRarity
): string {
	if (meta.description === "description") {
		return "";
	}
	const value = meta.values?.[rarity];
	if (value === undefined || value === null || value === "") {
		return meta.description;
	}

	return formatInactiveGeniemonTraitDescriptionTemplate(meta.description, formatInactiveGeniemonTraitValue(meta, value));
}

function formatInactiveGeniemonTraitDescriptionTemplate(
	description: string,
	value: string | number
): string {
	const resolvedValue = String(value);
	return description.split("{0}").join(resolvedValue);
}

function formatInactiveGeniemonTraitValue(
	meta: Pick<InactiveGeniemonTraitMeta, "valueKind">,
	value: string | number
): string {
	if (meta.valueKind === "percent") {
		return `${value}%`;
	}

	return String(value);
}

export function getInactiveGeniemonTraitMeta(
	trait: InactiveGeniemonTraitId | string | number
): InactiveGeniemonTraitMeta | null {
	const normalizedId = typeof trait === "number"
		? trait
		: Number.parseInt(String(trait), 10);
	const definition = Number.isFinite(normalizedId)
		? INACTIVE_GENIEMON_TRAIT_BY_ID[normalizedId as InactiveGeniemonTraitId]
		: undefined;
	if (!definition) return null;

	return {
		...definition,
		iconPath: getInactiveGeniemonTraitIconPath(definition.iconKey),
		fallbackDescription: definition.description,
	};
}

export function getLocalizedInactiveGeniemonTraitName(
	dictionary: Record<string, unknown> | undefined,
	trait: InactiveGeniemonTraitId | string | number
): string {
	const meta = getInactiveGeniemonTraitMeta(trait);
	if (meta) {
		const fallbackName = meta.name !== "name"
			? meta.name
			: (typeof trait === "string" && Number.isNaN(Number.parseInt(trait, 10)) ? trait : String(meta.id));
		return getNestedTranslation(dictionary ?? {}, `inactiveTraits.${meta.id}.name`) || fallbackName;
	}

	return typeof trait === "string" ? trait : String(trait);
}

export function getLocalizedInactiveGeniemonTraitDescription(
	dictionary: Record<string, unknown> | undefined,
	trait: InactiveGeniemonTraitId | string | number,
	rarity: InactiveGeniemonTraitRarity
): string {
	const meta = getInactiveGeniemonTraitMeta(trait);
	if (!meta) return "";

	const localizedDescription = getNestedTranslation(
		dictionary ?? {},
		`inactiveTraits.${meta.id}.descriptions.${rarity}`
	) || getNestedTranslation(dictionary ?? {}, `inactiveTraits.${meta.id}.description`);

	if (localizedDescription) {
		const value = meta.values?.[rarity];
		if (value === undefined || value === null || value === "") {
			return localizedDescription;
		}

		return formatInactiveGeniemonTraitDescriptionTemplate(
			localizedDescription,
			formatInactiveGeniemonTraitValue(meta, value)
		);
	}

	return formatInactiveGeniemonTraitFallbackDescription(meta, rarity);
}

export function isInactiveGeniemonTraitAvailableAtRarity(
	trait: InactiveGeniemonTraitId | string | number,
	rarity: InactiveGeniemonTraitRarity
): boolean {
	const meta = getInactiveGeniemonTraitMeta(trait);
	if (!meta) return rarity === 5;
	return meta.availableRarities.includes(rarity);
}

export function getInactiveGeniemonTraitRarityTheme(
	rarity: InactiveGeniemonTraitRarity
): InactiveGeniemonTraitRarityTheme {
	return INACTIVE_GENIEMON_TRAIT_RARITY_THEMES[rarity];
}
