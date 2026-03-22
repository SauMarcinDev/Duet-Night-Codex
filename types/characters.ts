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
export type AdvancedStatScaling = Exclude<keyof AdvancedStats, "morale" | "resolve">; // Only the first 4 stats can be used for scaling
export interface Character extends ReleaseMetadata {
	id: number;
	internalName: string;
	name: string | TranslationKey;
	element: Exclude<Element, "Non">;
	images: {
		icon: string; // T_Icon_{internalName}
		head: string; // T_Head_{internalName}
		splash: string; // T_Bust_{internalName}
		miniSplash: string; // T_Menu_{internalName}
		piece: string; // T_CharPiece_{internalName}
		walnut: string; // T_Walnut_Char_{internalName}
		miniNormal: string; // T_Normal_Mini_{internalName}
	}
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
	introns: {
		iLvl1: Intron;
		iLvl2: Intron;
		iLvl3: Intron;
		iLvl4: Intron;
		iLvl5: Intron;
		iLvl6: Intron;
	}
	profileStats: {
		gender: "Male" | "Female";
		birthplace: string | TranslationKey;
		birthday: string; // MM-DD format
		allegiance: string | TranslationKey;
		traits: CharacterTraits[];
	}
	recommendedAttr: GameAttribute[]
}


// ------------------------- Skill Node -------------------------
export type SkillFlag = "HighDamage" | "Healing" | "Shielding" | "AOE" | "Summon" | "Buff" | "Debuff" | "LongDuration" | "ShortCooldown" | "Utility" | "Transform";
export interface TeamBuffCondition {
	elementRestriction?: Element[]; // e.g., ["Pyro"]
	roleRestriction?: CharacterRole[]; // e.g., ["DPS"]
	weaponRestriction?: AllWeaponType[]; // e.g., ["Katana"]
	resonanceCount?: number; // e.g., "Need 2 of same element"
	descriptionOverride?: string; // For weird conditions like "If HP > 50%"
}
/**
 * @param base - The base value of the skill (Level 1)
 * @param incremental - The incremental value of the skill (Level 2-12)
 * @param skillOverride - Optional array of values to override the incremental values (Level 1-12)
 */
export type SkillValues = {
	base: number;
	incremental: number;
	skillOverride?: number[];
}
export interface DescriptionSection {
	title?: string | TranslationKey;
	description: string | TranslationKey;
}
/**
 * @param label - The label of the attribute
 * @param isPercentage - Whether the attribute is a percentage
 * @param suffix - Optional suffix for the attribute
 * @param scalingWith - Optional array of advanced stats that the attribute scales with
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
	scalingWith?: AdvancedStatScaling[]; // If this attribute scales with an advanced stat, specify which one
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

// For active skills (12 values)
interface SimpleLevelableAttribute extends BaseAttribute, SimpleAttributeFields {
	values: number | SkillValues;
	extraValues?: number | SkillValues; // Optional secondary value used by formula expressions or compound displays
}

interface FormulaLevelableAttribute extends BaseAttribute, FormulaAttributeFields {}

type LevelableAttribute = SimpleLevelableAttribute | FormulaLevelableAttribute;

// For passive/stat boosts (1 value)
interface SimpleStaticAttribute extends BaseAttribute, SimpleAttributeFields {
	value: number;
	extraValue?: number; // Optional secondary value used by formula expressions or compound displays
}

interface FormulaStaticAttribute extends BaseAttribute, FormulaAttributeFields {}

type StaticAttribute = SimpleStaticAttribute | FormulaStaticAttribute;
// Common fields every node has
interface BaseNode {
	id: number;
	name: LocalizableValue;
	icon: string;
	description: LocalizableValue;// Skill Info Tab
	descriptionSections?: DescriptionSection[]; // Additional description blocks (e.g., multiple formula sections)
	skillFlags?: SkillFlag[]; // e.g., ["HighDamage", "AOE"]
}
export interface LevelableNode extends BaseNode {
	video?: string; // Optional video demonstration
	category: "DMG" | "Buff" | "Summon" | "Support" | "Passive"; // These have 12 levels
	attributes: LevelableAttribute[];
	levelCosts?: {
		itemId: string;
		amount: number;
	}[][];
}
export interface StaticNode extends BaseNode {
	category: "StatBoost" | "ExtraPassive" | "TeamBuff"; // These are "Buy and forget"
	attributes?: StaticAttribute[];
	teamCondition?: TeamBuffCondition; // Only relevant for TeamBuff
	levelCosts?: {
		itemId: string;
		amount: number;
	}[];
}

export interface SkillTree {
	// Line 1: Main Active Combat Skill
	combatLine: {
		combatSkill: LevelableNode;        // Node 1 (Levelable 1-10 or 12 with introns)
		statBoost1: StaticNode;     // Node 2 (Stat Boost e.g., ATK +20%)
		statBoost2: StaticNode;     // Node 3 (Stat Boost)
	};

	// Line 2: Ultimate
	ultimateLine: {
		ultimateSkill: LevelableNode;        // Node 1 (Levelable 1-10 or 12 with introns)
		statBoost1: StaticNode;     // Node 2 (Stat Boost e.g., Skill Duration)
		statBoost2: StaticNode;     // Node 3 (Stat Boost)
	};

	// Line 3: Passive / Mechanics
	passiveLine: {
		corePassive: LevelableNode;        // Node 1 (Kit mechanic) (Levelable 1-10 or 12 with introns)
		extraEffect: StaticNode;       // Node 2 (Modification e.g., "The Unforgivable")
		teamBuff: StaticNode;        // Node 3 (Team Buff when Combat Partner)
	};
}
export interface Intron {
	description: string | TranslationKey;
	values?: number | number[];
	isPercentage?: boolean | boolean[];
}
