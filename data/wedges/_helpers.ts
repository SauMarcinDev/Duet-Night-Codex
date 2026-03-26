import { DemonWedge, Rarity, ReleaseMetadata, TranslationKey, WedgeAttribute, WedgeCategory, WedgeSuitability, WedgeTrack } from "@/types";

type WedgeScaleByOverride = {
	levelOverride: number[];
	base?: never;
	incremental?: never;
};

type WedgeScaleByBase = {
	base: number;
	incremental?: number;
	levelOverride?: never;
};

export type WedgeScaleDefinition =
	| number[]
	| WedgeScaleByOverride
	| WedgeScaleByBase;

export interface WedgeAttributeDefinition {
	label: WedgeAttribute["label"];
	values: WedgeScaleDefinition;
	isPercentage?: boolean;
}

export type WedgeDerivedRounding = "round" | "floor" | "ceil";

export interface WedgeToleranceDerivedAttributeDefinition {
	label: WedgeAttribute["label"];
	multiplier: number;
	isPercentage?: boolean;
	rounding?: WedgeDerivedRounding;
}

export interface WedgeEffectParamDefinition {
	values?: WedgeScaleDefinition;
	text?: string | TranslationKey;
	isPercentage?: boolean;
}

export interface WedgeEffectDefinition {
	requiredCount?: number;
	description: NonNullable<DemonWedge["effect"]>["description"];
	params?: WedgeEffectParamDefinition[];
}

export interface DemonWedgeDefinition extends ReleaseMetadata {
	id: number;
	typeKey?: DemonWedge["typeKey"];
	name: string | TranslationKey;
	rarity: Rarity;
	category?: WedgeCategory;
	trackType?: WedgeTrack;
	icon: string;
	suitability: WedgeSuitability;
	toleranceCost: WedgeScaleDefinition;
	toleranceDerivedAttributes?: WedgeToleranceDerivedAttributeDefinition[];
	attributes?: WedgeAttributeDefinition[];
	effect?: WedgeEffectDefinition;
	source: DemonWedge["source"];
	blueprintSources?: DemonWedge["blueprintSources"];
	maxLevel?: number;
}

export const DEFAULT_WEDGE_MAX_LEVEL_BY_RARITY: Record<Rarity, number> = {
	1: 3,
	2: 3,
	3: 5,
	4: 5,
	5: 10,
};

export function getDefaultWedgeMaxLevel(rarity: Rarity): number {
	return DEFAULT_WEDGE_MAX_LEVEL_BY_RARITY[rarity];
}

function applyDerivedRounding(value: number, rounding: WedgeDerivedRounding = "round"): number {
	switch (rounding) {
		case "floor":
			return Math.floor(value);
		case "ceil":
			return Math.ceil(value);
		default:
			return Math.round(value);
	}
}

export function resolveWedgeScale(
	scale: WedgeScaleDefinition,
	maxLevel: number,
	context: string,
): number[] {
	if (Array.isArray(scale)) {
		const expectedLength = maxLevel + 1;
		if (scale.length !== expectedLength) {
			throw new Error(`${context} expected ${expectedLength} values for maxLevel ${maxLevel}, received ${scale.length}.`);
		}

		return [...scale];
	}

	const override = scale.levelOverride;
	if (override) {
		const expectedLength = maxLevel + 1;
		if (override.length !== expectedLength) {
			throw new Error(`${context} levelOverride expected ${expectedLength} values for maxLevel ${maxLevel}, received ${override.length}.`);
		}

		return [...override];
	}

	if (typeof scale.base !== "number") {
		throw new Error(`${context} requires either levelOverride or base.`);
	}

	const base = scale.base;
	const incremental = scale.incremental ?? 0;
	return Array.from({ length: maxLevel + 1 }, (_, level) => base + incremental * level);
}

export function createDemonWedge(definition: DemonWedgeDefinition): DemonWedge {
	const maxLevel = definition.maxLevel ?? getDefaultWedgeMaxLevel(definition.rarity);
	const resolvedToleranceCost = resolveWedgeScale(definition.toleranceCost, maxLevel, `Wedge ${definition.id} toleranceCost`);
	const derivedAttributes = (definition.toleranceDerivedAttributes ?? []).map((attribute) => ({
		label: attribute.label,
		isPercentage: attribute.isPercentage ?? false,
		values: resolvedToleranceCost.map((cost) => (
			applyDerivedRounding(cost * attribute.multiplier, attribute.rounding)
		)),
	}));

	return {
		...definition,
		category: definition.category ?? "Standard",
		maxLevel,
		toleranceCost: resolvedToleranceCost,
		attributes: [
			...derivedAttributes,
			...(definition.attributes ?? []).map((attribute, index) => ({
				label: attribute.label,
				isPercentage: attribute.isPercentage ?? false,
				values: resolveWedgeScale(attribute.values, maxLevel, `Wedge ${definition.id} attribute[${index}] (${String(attribute.label)})`),
			})),
		],
		effect: definition.effect
			? {
				...definition.effect,
				params: definition.effect.params?.map((param, index) => (
					param.values
						? {
							values: resolveWedgeScale(param.values, maxLevel, `Wedge ${definition.id} effect param[${index}]`),
							text: param.text,
							isPercentage: param.isPercentage ?? false,
						}
						: {
							text: param.text,
							isPercentage: param.isPercentage ?? false,
						}
				)),
			}
			: undefined,
	};
}

export function createDemonWedgeGroup(definitions: DemonWedgeDefinition[]): DemonWedge[] {
	return definitions.map(createDemonWedge);
}
