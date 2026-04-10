import { Element, MeleeWeaponType, RangedWeaponType, AllWeaponType, TranslationKey, GameAttribute, ReleaseMetadata, AllGameAttribute } from "./shared";

export type CharacterRole =
	| "DPS"
	| "Support"
	| "Consonance"
	| "WeaponDMG"
	| "SkillDMG"
	| "Summon"
	| "CrowdControl"
	| "Healing"
	| "Shielding"
	| "SanityRecovery"
	| "HPScale"
	| "DEFScale"
	| "SanityScale";

export type CharacterTraits =
	| "Impression: Chaos"
	| "Rapt Attention"
	| "Adventurer"
	| "Impression: Morality"
	| "Geologist"
	| "Impression: Wisdom"
	| "Fortune Favour"
	| "Impression: Empathy"
	| "Tamer"
	| "Keen Insight"
	| "Gleaner"
	| "Piscator"
	| "Impression: Benefit"
	| "Astute Mind"

export type PlayStyle = "MainChar" | "CombatPartner" | "Any";
export type WeaponPreferenceValue<T extends string> = T | T[] | "All";
export type CharacterImageSet = {
	icon: string;
	head: string;
	splash: string;
	miniSplash: string;
	piece: string;
	walnut: string;
	miniNormal: string;
};
export type CharacterSkin = {
	/** Visual suffix appended to the base asset names, such as `01` or `02`. */
	id: string;
	/** Optional localized or raw display name for the skin. */
	name?: TranslationKey;
	/** Optional localized or raw description for the skin. */
	description?: TranslationKey;
	/** Optional overrides when a skin does not follow the simple head/splash suffix rule. */
	images?: Partial<Pick<CharacterImageSet, "head" | "splash">>;
};
export const PLAY_STYLE_DATA: Record<PlayStyle, { label: string; description: string }> = {
	MainChar: {
		label: "Main Character",
		description: "Best used as the active character on field."
	},
	CombatPartner: {
		label: "Combat Partner",
		description: "Provides powerful buffs or off-field attacks."
	},
	Any: {
		label: "Versatile",
		description: "Performs well in any slot."
	}
};
export interface AdvancedStats {
	skillIntensity: number;
	skillRange: number;
	skillDuration: number;
	skillEfficiency: number;
	morale: number;
	resolve: number;
}
export const CHARACTER_INTRON_LEVELS = [1, 2, 3, 4, 5, 6, 7] as const;
export type IntronLevel = typeof CHARACTER_INTRON_LEVELS[number];
export type CharacterIntrons = Partial<Record<IntronLevel, Intron>>;
/** Advanced stats that can be used as scaling references. */
export type AdvancedStatScaling = Exclude<keyof AdvancedStats, "morale" | "resolve">;
export interface Character extends ReleaseMetadata {
	id: number;
	internalName: string;
	name: string | TranslationKey;
	element: Exclude<Element, "Non">;
	/** Asset names follow the original game naming convention. */
	images: CharacterImageSet;
	/** Optional visual-only skins that reuse the same gameplay data. */
	skins?: CharacterSkin[];
	roles: CharacterRole | CharacterRole[];
	bestPlayStyle: PlayStyle;
	preferredMelee: WeaponPreferenceValue<MeleeWeaponType>;
	preferredRanged: WeaponPreferenceValue<RangedWeaponType>;
	consonanceWeapon?: {
		weaponId: number;
	}
	baseStats: {
		atk: number;
		hp: number;
		shield: number;
		def: number;
		sanity: number;
	};
	advancedStats: AdvancedStats;
	characterSkillTree: SkillTree;
	introns: CharacterIntrons;
	profileStats: {
		gender: "Male" | "Female";
		birthplace: string | TranslationKey;
		/** Uses `MM-DD`. */
		birthday: string;
		allegiance: string | TranslationKey;
		traits: CharacterTraits[];
	}
	recommendedAttr: GameAttribute[]
	}


/** Metadata used to describe skill tree nodes and formulas. */
export type SkillFlag = "HighDamage" | "Healing" | "Shielding" | "AOE" | "Summon" | "Buff" | "Debuff" | "LongDuration" | "ShortCooldown" | "Utility" | "Transform";
export interface TeamBuffCondition {
	/** Restricts the buff to specific elements. */
	elementRestriction?: Element[];
	/** Restricts the buff to specific roles. */
	roleRestriction?: CharacterRole[];
	/** Restricts the buff to specific weapon types. */
	weaponRestriction?: AllWeaponType[];
	/** Minimum matching party members required to activate the buff. */
	resonanceCount?: number;
	/** Optional freeform condition for cases that do not fit the structured filters. */
	descriptionOverride?: string;
}
/**
 * Numeric values used by skill formulas from level 1 to level 12.
 */
export type SkillValues = {
	/** Value at level 1. */
	base: number;
	/** Increment applied from level 2 onward. */
	incremental: number;
	/** Explicit values for irregular level curves. */
	skillOverride?: number[];
}
export interface DescriptionSection {
	title?: string | TranslationKey;
	description: string | TranslationKey;
}
/**
 * Supports plain strings, translation keys, or pre-split mixed content.
 */
export type LocalizableValue = string | TranslationKey | (string | TranslationKey)[];
export const SKILL_FORMULA = {
	ScaledValue: "scaledValue",
	Value: "value",
	Text: "text",
	Operator: "operator",
	BasedOn: "basedOn",
} as const;
export const SKILL_FORMULA_OPERATOR = {
	Add: "add",
	Multiply: "multiply",
} as const;
export const SKILL_FORMULA_STAT = {
	None: "None",
	ATK: "ATK",
	HP: "HP",
	Shield: "Shield",
	DEF: "DEF",
	Sanity: "Sanity",
	SkillIntensity: "SkillIntensity",
	SkillRange: "SkillRange",
	SkillDuration: "SkillDuration",
	SkillEfficiency: "SkillEfficiency",
	Morale: "Morale",
	Resolve: "Resolve",
	CritChance: "CritChance",
	CritDamage: "CritDamage",
	ATKSpeed: "ATKSpeed",
	ATKRange: "ATKRange",
	TriggerProb: "TriggerProb",
	Multishot: "Multishot",
	MagCapacity: "MagCapacity",
	MaxAmmo: "MaxAmmo",
	AmmoConversion: "AmmoConversion",
	Damage: "Damage",
	MaxHp: "MaxHp",
	MaxEs: "MaxEs",
	MeleeTriggerProb: "MeleeTriggerProb",
	RangedTriggerProb: "RangedTriggerProb",
} as const;
export const FORMULA_STAT = SKILL_FORMULA_STAT;
export type AttributeFormulaKind = typeof SKILL_FORMULA[keyof typeof SKILL_FORMULA];
export type AttributeFormulaOperator = typeof SKILL_FORMULA_OPERATOR[keyof typeof SKILL_FORMULA_OPERATOR];
export type AttributeFormulaReference = typeof SKILL_FORMULA_STAT[keyof typeof SKILL_FORMULA_STAT];
type AttributeFormulaValueOptions = {
	isPercentage?: boolean;
	suffix?: LocalizableValue;
	basedOn?: AttributeFormulaReference;
	showBasedOn?: boolean;
};
type AttributeFormulaRawOperand = {
	kind: "rawOperand";
	value: number;
	isPercentage?: boolean;
	suffix?: LocalizableValue;
	basedOn?: AttributeFormulaReference;
	showBasedOn?: boolean;
};
type AttributeFormulaValuePart =
	| {
			kind: typeof SKILL_FORMULA.ScaledValue;
			value: number | SkillValues;
			isPercentage?: boolean;
			suffix?: LocalizableValue;
			basedOn?: AttributeFormulaReference;
			showBasedOn?: boolean;
	  }
	| {
			kind: typeof SKILL_FORMULA.Value;
			value: number;
			isPercentage?: boolean;
			suffix?: LocalizableValue;
			basedOn?: AttributeFormulaReference;
			showBasedOn?: boolean;
	  }
	| {
			kind: typeof SKILL_FORMULA.Text;
			value: LocalizableValue;
	  }
	| {
			kind: typeof SKILL_FORMULA.BasedOn;
			stat: AttributeFormulaReference;
	  };
type AttributeFormulaOperatorOperand =
	| number
	| AttributeFormulaRawOperand
	| AttributeFormulaValuePart;
export type AttributeFormulaPart =
	| AttributeFormulaValuePart
	| {
			kind: typeof SKILL_FORMULA.Operator;
			operator: AttributeFormulaOperator;
			operand?: AttributeFormulaOperatorOperand;
	  };
type AttributeFormulaOperandInput = number | SkillValues | AttributeFormulaValuePart;
function normalizeFormulaValueOptions(options: AttributeFormulaValueOptions = {}) {
	return {
		basedOn: options.basedOn ?? FORMULA_STAT.None,
		showBasedOn: options.showBasedOn ?? false,
		...options,
	};
}
function toFormulaOperand(value: AttributeFormulaOperandInput, options: AttributeFormulaValueOptions = {}): AttributeFormulaValuePart {
	if (typeof value === "object" && value !== null && "kind" in value) {
		return value;
	}
	const normalizedOptions = normalizeFormulaValueOptions(options);
	if (typeof value === "number") {
		return {
			kind: SKILL_FORMULA.Value,
			value,
			...normalizedOptions,
		};
	}

	return {
		kind: SKILL_FORMULA.ScaledValue,
		value,
		...normalizedOptions,
	};
}
export const FORMULA = {
	scaled(value: number | SkillValues, options: AttributeFormulaValueOptions = {}) {
		return {
			kind: SKILL_FORMULA.ScaledValue,
			value,
			...normalizeFormulaValueOptions(options),
		} satisfies Extract<AttributeFormulaPart, { kind: typeof SKILL_FORMULA.ScaledValue }>;
	},
	value(value: number, options: AttributeFormulaValueOptions = {}) {
		return {
			kind: SKILL_FORMULA.Value,
			value,
			...normalizeFormulaValueOptions(options),
		} satisfies Extract<AttributeFormulaPart, { kind: typeof SKILL_FORMULA.Value }>;
	},
	text(value: LocalizableValue) {
		return {
			kind: SKILL_FORMULA.Text,
			value,
		} satisfies Extract<AttributeFormulaPart, { kind: typeof SKILL_FORMULA.Text }>;
	},
	add(operand?: AttributeFormulaOperandInput, options: AttributeFormulaValueOptions = {}) {
		return {
			kind: SKILL_FORMULA.Operator,
			operator: SKILL_FORMULA_OPERATOR.Add,
			operand:
				operand === undefined
					? undefined
					: typeof operand === "number"
						? Object.keys(options).length
							? { kind: "rawOperand", value: operand, ...normalizeFormulaValueOptions(options) }
							: operand
						: toFormulaOperand(operand, options),
		} satisfies Extract<AttributeFormulaPart, { kind: typeof SKILL_FORMULA.Operator }>;
	},
	multiply(operand?: AttributeFormulaOperandInput, options: AttributeFormulaValueOptions = {}) {
		return {
			kind: SKILL_FORMULA.Operator,
			operator: SKILL_FORMULA_OPERATOR.Multiply,
			operand:
				operand === undefined
					? undefined
					: typeof operand === "number"
						? Object.keys(options).length
							? { kind: "rawOperand", value: operand, ...normalizeFormulaValueOptions(options) }
							: operand
						: toFormulaOperand(operand, options),
		} satisfies Extract<AttributeFormulaPart, { kind: typeof SKILL_FORMULA.Operator }>;
	},
	ref(stat: AttributeFormulaReference) {
		return {
			kind: SKILL_FORMULA.BasedOn,
			stat,
		} satisfies Extract<AttributeFormulaPart, { kind: typeof SKILL_FORMULA.BasedOn }>;
	},
	basedOn(stat: AttributeFormulaReference) {
		return this.ref(stat);
	},
} as const;

interface BaseAttribute {
	stat?: GameAttribute | AllGameAttribute;
	label: LocalizableValue;
	group?: LocalizableValue;
	/** Advanced stats that influence this attribute. */
	scalingWith?: AdvancedStatScaling[];
	basedOn?: AttributeFormulaReference;
	showBasedOn?: boolean;
}

interface SimpleAttributeFields {
	isPercentage?: boolean;
	suffix?: LocalizableValue;
}

interface FormulaAttributeFields {
	formula: AttributeFormulaPart[];
}

/** Level-scaled attribute used by active or upgradeable skill nodes. */
interface SimpleLevelableAttribute extends BaseAttribute, SimpleAttributeFields {
	values: number | SkillValues;
	/** Optional secondary value used by compound displays or formulas. */
	extraValues?: number | SkillValues;
}

interface FormulaLevelableAttribute extends BaseAttribute, FormulaAttributeFields {}

type LevelableAttribute = SimpleLevelableAttribute | FormulaLevelableAttribute;

/** Single-value attribute used by passive and stat-boost nodes. */
interface SimpleStaticAttribute extends BaseAttribute, SimpleAttributeFields {
	value: number;
	/** Optional secondary value used by compound displays or formulas. */
	extraValue?: number;
}

interface FormulaStaticAttribute extends BaseAttribute, FormulaAttributeFields {}

type StaticAttribute = SimpleStaticAttribute | FormulaStaticAttribute;

/** Shared fields present on every skill tree node. */
interface BaseNode {
	id: number;
	name: LocalizableValue;
	icon: string;
	/** Main description shown in the skill panel. */
	description: LocalizableValue;
	/** Optional extra description blocks for complex skills. */
	descriptionSections?: DescriptionSection[];
	/** Tags used for filters, summaries, and visual indicators. */
	skillFlags?: SkillFlag[];
}
export interface LevelableNode extends BaseNode {
	video?: string;
	/** Upgradeable node categories that scale up to level 12. */
	category: "DMG" | "Buff" | "Summon" | "Support" | "Passive";
	attributes: LevelableAttribute[];
	levelCosts?: {
		itemId: string;
		amount: number;
	}[][];
}
export interface StaticNode extends BaseNode {
	/** Non-upgradeable node categories unlocked once. */
	category: "StatBoost" | "ExtraPassive" | "TeamBuff";
	attributes?: StaticAttribute[];
	/** Extra restriction data used by `TeamBuff` nodes. */
	teamCondition?: TeamBuffCondition;
	levelCosts?: {
		itemId: string;
		amount: number;
	}[];
}

export interface SkillTree {
	/** Primary combat skill branch. */
	combatLine: {
		combatSkill: LevelableNode;
		statBoost1: StaticNode;
		statBoost2: StaticNode;
	};

	/** Ultimate skill branch. */
	ultimateLine: {
		ultimateSkill: LevelableNode;
		statBoost1: StaticNode;
		statBoost2: StaticNode;
	};

	/** Passive and team-support branch. */
	passiveLine: {
		corePassive: LevelableNode;
		extraEffect: StaticNode;
		teamBuff: StaticNode;
	};
}
export type IntronValueObject = {
	value: number;
	isPercentage?: boolean;
	suffix?: LocalizableValue;
};

export interface Intron {
	description: string | TranslationKey;
	/** 
	 * Unified values array. Prefer this approach for new characters.
	 * Elements can be raw numbers or objects for custom percentage/suffix formatting.
	 */
	values?: (number | IntronValueObject) | (number | IntronValueObject)[];
	/** @deprecated Use the `values` object array to keep values and flags in sync. */
	isPercentage?: boolean | boolean[];
	/** @deprecated Use the `values` object array to keep values and suffixes in sync. */
	suffix?: LocalizableValue | LocalizableValue[] | Record<number, LocalizableValue>;
}
