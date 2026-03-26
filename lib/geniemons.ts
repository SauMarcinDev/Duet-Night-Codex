import { getNestedTranslation } from "@/lib/i18n";
import { AscensionValues, Geniemon, GeniemonVariant, GeniemonVariantId } from "@/types";

export type ResolvedGeniemonVariant = Omit<GeniemonVariant, "label" | "accentColor"> & {
	id: GeniemonVariantId;
	isDefault: boolean;
	label: string;
	accentColor: string;
};

const DEFAULT_VARIANT_META: Record<string, { label: string; accentColor: string }> = {
	miraculous: {
		label: "Miraculous",
		accentColor: "rgba(87, 193, 255, 0.72)",
	},
	ardent: {
		label: "Ardent",
		accentColor: "rgba(255, 141, 94, 0.72)",
	},
	shiny: {
		label: "Shiny",
		accentColor: "rgba(255, 195, 85, 0.72)",
	},
	ethereal: {
		label: "Ethereal",
		accentColor: "rgba(198, 210, 255, 0.72)",
	},
	luminous: {
		label: "Luminous",
		accentColor: "rgba(255, 226, 132, 0.72)",
	},
};

const VARIANT_LOCALE_SUFFIX: Record<string, string> = {
	miraculous: "1",
	ardent: "2",
	shiny: "3",
};

function getVariantLabel(id: GeniemonVariantId, label?: string): string {
	return label?.trim() || DEFAULT_VARIANT_META[id]?.label || id;
}

function getVariantAccentColor(id: GeniemonVariantId, accentColor?: string): string {
	return accentColor?.trim() || DEFAULT_VARIANT_META[id]?.accentColor || "rgba(255, 255, 255, 0.18)";
}

export function getGeniemonVariantLocaleId(
	baseId: number | string,
	variant: Pick<GeniemonVariant, "id" | "localeId">
): string {
	if (variant.localeId !== undefined && variant.localeId !== null && String(variant.localeId).trim()) {
		return String(variant.localeId);
	}

	const suffix = VARIANT_LOCALE_SUFFIX[variant.id];
	return suffix ? `${baseId}${suffix}` : String(baseId);
}

export function getDefaultGeniemonVariantId(entity: Pick<Geniemon, "defaultVariantId" | "variants">): GeniemonVariantId {
	if (entity.defaultVariantId && entity.variants.some((variant) => variant.id === entity.defaultVariantId)) {
		return entity.defaultVariantId;
	}
	if (entity.variants.some((variant) => variant.id === "miraculous")) return "miraculous";
	return entity.variants[0]?.id ?? "miraculous";
}

export function getGeniemonVariants(
	entity: Pick<Geniemon, "defaultVariantId" | "variants">
): ResolvedGeniemonVariant[] {
	const defaultVariantId = getDefaultGeniemonVariantId(entity);
	const variants = entity.variants;
	const byId = new Map<GeniemonVariantId, ResolvedGeniemonVariant>();

	for (const variant of variants) {
		byId.set(variant.id, {
			...variant,
			isDefault: variant.id === defaultVariantId,
			label: getVariantLabel(variant.id, variant.label),
			accentColor: getVariantAccentColor(variant.id, variant.accentColor),
		});
	}

	const defaultVariant = byId.get(defaultVariantId);
	const restVariants = [...byId.values()].filter((variant) => variant.id !== defaultVariantId);

	return defaultVariant ? [defaultVariant, ...restVariants] : restVariants;
}

export function getGeniemonVariantById(
	entity: Pick<Geniemon, "defaultVariantId" | "variants">,
	variantId?: string | null
): ResolvedGeniemonVariant {
	const variants = getGeniemonVariants(entity);
	return variants.find((variant) => variant.id === variantId) ?? variants[0] ?? {
		id: "miraculous",
		label: "Miraculous",
		icon: "",
		accentColor: DEFAULT_VARIANT_META.miraculous.accentColor,
		isDefault: true,
	};
}

export function getCanonicalGeniemonVariantId(
	entity: Pick<Geniemon, "defaultVariantId" | "variants">,
	variantId?: string | null
): GeniemonVariantId | null {
	const variants = getGeniemonVariants(entity);
	if (variants.length <= 1) return null;
	return variants.find((variant) => variant.id === variantId)?.id ?? variants[0]?.id ?? null;
}

export function getLocalizedGeniemonBaseName(
	dictionary: Record<string, unknown> | undefined,
	entity: { id: number | string; name: string | Geniemon["name"] }
): string {
	return getNestedTranslation(dictionary ?? {}, `${entity.id}.name`) ||
		(typeof entity.name === "string" ? entity.name : String(entity.id));
}

export function getLocalizedGeniemonVariantName(
	dictionary: Record<string, unknown> | undefined,
	entity: { id: number | string; name: string | Geniemon["name"] },
	variant: Pick<GeniemonVariant, "id" | "label" | "localeId">
): string {
	const localizedVariantName = getNestedTranslation(
		dictionary ?? {},
		`${getGeniemonVariantLocaleId(entity.id, variant)}.name`
	);

	if (localizedVariantName) return localizedVariantName;

	return `${getLocalizedGeniemonVariantLabel(dictionary, variant)} ${getLocalizedGeniemonBaseName(dictionary, entity)}`;
}

export function getLocalizedGeniemonVariantLabel(
	dictionary: Record<string, unknown> | undefined,
	variant: Pick<GeniemonVariant, "id" | "label">
): string {
	return getNestedTranslation(dictionary ?? {}, `variantLabels.${variant.id}`) ||
		getVariantLabel(variant.id, variant.label);
}

export function getLocalizedGeniemonText(
	dictionary: Record<string, unknown> | undefined,
	entityId: number | string,
	field: "description" | "skill" | "passive",
	fallback?: string
): string {
	return getNestedTranslation(dictionary ?? {}, `${entityId}.${field}`) || fallback || "";
}

export function getLocalizedGeniemonCategory(
	dictionary: Record<string, unknown> | undefined,
	category: Geniemon["category"] | string
): string {
	return getNestedTranslation(dictionary ?? {}, `ui.geniemons.categories.${category}`, category) || category;
}

export function getLocalizedGeniemonLocation(
	dictionary: Record<string, unknown> | undefined,
	location: string
): string {
	if (location.includes(".")) {
		return getNestedTranslation(dictionary ?? {}, location, location) || location;
	}
	return getNestedTranslation(dictionary ?? {}, `ui.geniemons.locations.${location}`, location) || location;
}

export function getLocalizedGeniemonTraitName(
	dictionary: Record<string, unknown> | undefined,
	trait: string
): string {
	const slug = getNestedTranslation(dictionary ?? {}, `ui.traitKeyByName.${trait}`);
	if (slug) {
		return getNestedTranslation(dictionary ?? {}, `ui.traits.${slug}.name`, trait) || trait;
	}
	return trait;
}

export function resolveGeniemonAscensionValue(param: AscensionValues, ascension: number): number {
	if (typeof param === "number") {
		return param;
	}

	const normalizedAscension = Math.max(0, Math.min(3, ascension));
	const overrideValue = param.ascensionOverride?.[normalizedAscension];
	if (overrideValue !== undefined) {
		return overrideValue;
	}

	return Number((param.base + (param.incremental ?? 0) * normalizedAscension).toFixed(2));
}

export function formatGeniemonParamValue(value: number): string {
	if (!Number.isFinite(value)) return "0";
	if (Number.isInteger(value)) return String(value);
	return value.toFixed(2).replace(/\.?0+$/, "");
}

function isPercentageAscensionValue(param: AscensionValues): boolean {
	return typeof param === "object" && Boolean(param.isPercentage);
}

export function applyGeniemonSkillParams(
	description: string,
	params: AscensionValues[],
	ascension: number
): string {
	let nextDescription = description;

	params.forEach((param, index) => {
		const resolvedValue = formatGeniemonParamValue(resolveGeniemonAscensionValue(param, ascension));
		const formattedValue = `${resolvedValue}${isPercentageAscensionValue(param) ? "%" : ""}`;
		nextDescription = nextDescription.split(`{${index}}`).join(`<H>${formattedValue}</H>`);
	});

	return nextDescription;
}
