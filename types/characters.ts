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

interface BaseAttribute {
	stat?: GameAttribute | AllGameAttribute;
	label: LocalizableValue;
	isPercentage?: boolean;
	isMultiplying?: boolean; // Whether the attribute is a multiplier (e.g., "DMG x1.5")
	suffix?: LocalizableValue;
	group?: LocalizableValue;
	scalingWith?: AdvancedStatScaling[]; // If this attribute scales with an advanced stat, specify which one
}

// For active skills (12 values)
interface LevelableAttribute extends BaseAttribute {
	values: number | SkillValues;
	extraValues?: number | SkillValues; // For attributes that have an extra damage or attribute value (e.g., "378% + 1133%")
	extraSuffix?: LocalizableValue; // Optional suffix for the extra value (e.g., "DMG")
}

// For passive/stat boosts (1 value)
interface StaticAttribute extends BaseAttribute {
	value: number;
	extraValue?: number; // For extra static values
	extraSuffix?: LocalizableValue;
}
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
