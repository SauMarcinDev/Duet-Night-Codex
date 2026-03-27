import {
	INACTIVE_GENIEMON_TRAIT_BY_NAME,
	type InactiveGeniemonTraitName,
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
		accentColor: "#BA93FF",
		glowColor: "rgba(186, 147, 255, 0.22)",
		borderColor: "rgba(186, 147, 255, 0.22)",
		backgroundColor: "rgba(186, 147, 255, 0.06)",
		labelColor: "rgba(222, 204, 255, 0.8)",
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
	meta: Pick<InactiveGeniemonTraitMeta, "descriptionTemplate" | "values">,
	rarity: InactiveGeniemonTraitRarity
): string {
	const value = meta.values?.[rarity];
	if (value === undefined || value === null || value === "") {
		return meta.descriptionTemplate;
	}

	return meta.descriptionTemplate.split("#1").join(String(value));
}

export function getInactiveGeniemonTraitMeta(
	trait: InactiveGeniemonTraitName | string
): InactiveGeniemonTraitMeta | null {
	const definition = INACTIVE_GENIEMON_TRAIT_BY_NAME[trait as InactiveGeniemonTraitName];
	if (!definition) return null;

	return {
		...definition,
		iconPath: getInactiveGeniemonTraitIconPath(definition.iconKey),
		fallbackDescription: definition.descriptionTemplate,
	};
}

export function getLocalizedInactiveGeniemonTraitName(
	dictionary: Record<string, unknown> | undefined,
	trait: InactiveGeniemonTraitName | string
): string {
	const meta = getInactiveGeniemonTraitMeta(trait);
	if (meta) {
		return getNestedTranslation(dictionary ?? {}, `inactiveTraits.${meta.slug}.name`) || meta.name;
	}

	return trait;
}

export function getLocalizedInactiveGeniemonTraitDescription(
	dictionary: Record<string, unknown> | undefined,
	trait: InactiveGeniemonTraitName | string,
	rarity: InactiveGeniemonTraitRarity
): string {
	const meta = getInactiveGeniemonTraitMeta(trait);
	if (!meta) return "";

	return getNestedTranslation(dictionary ?? {}, `inactiveTraits.${meta.slug}.descriptions.${rarity}`) ||
		getNestedTranslation(dictionary ?? {}, `inactiveTraits.${meta.slug}.description`) ||
		formatInactiveGeniemonTraitFallbackDescription(meta, rarity);
}

export function isInactiveGeniemonTraitAvailableAtRarity(
	trait: InactiveGeniemonTraitName | string,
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
