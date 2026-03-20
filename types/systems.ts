import { Rarity, AllWeaponType, AttackType, WeaponElement, SmeltValues, AscensionValues, WedgeTrack, TranslationKey, Element, ReleaseMetadata } from "./shared";
import { WedgeModType } from "./wedgeModTypes";

// #region -----------------------------WEAPONS-----------------------------

// --- WEAPON SKILLS ---
export interface WeaponSkill {
	description: string | TranslationKey; // e.g. "Increases ATK by {0}"
	// Each entry in the array corresponds to a {0}, {1} placeholder in description
	params: SmeltValues[];
}

export type WeaponKind = "Standard" | "Consonance";
// --- WEAPON MULTIPLIERS (The bottom list) ---
export interface WeaponMultipliers {
	label: string;
	value: number;
	isPercentage?: boolean;
	suffix?: string | TranslationKey; // e.g. "x 2", "shots/s", "m" or a translation key
}
// --- STAT BLOCKS ---
interface BaseStats {
	atk: number;        // Scales 1-80
	critChance: number;      // Static percentage
	critDamage: number;      // Static percentage
	atkSpeed: number;        // Always 1
	triggerProb: number;     // Percentage
}

interface RangedExtraStats {
	multishot: number;
	magCapacity?: number;
	maxAmmo?: number;
	ammoConversion?: number; // e.g. 60% -> 60
}

// --- DISCRIMINATED UNIONS ---
export interface MeleeWeapon extends BaseWeapon {
	category: "Melee";
	stats: BaseStats & { atkRange?: number };
}

export interface RangedWeapon extends BaseWeapon {
	category: "Ranged";
	stats: BaseStats & RangedExtraStats;
}

interface BaseWeapon extends ReleaseMetadata {
	id: number;
	internalName?: string;
	name: string | TranslationKey;
	icon: string;
	image: string;
	type: AllWeaponType;
	element?: WeaponElement;
	attackType: AttackType;
	skill: WeaponSkill;
	multipliers?: WeaponMultipliers[]; // Defaulted by weapon type if not provided, almost all ranged weapons have its own custom values instead of this defaults
	weaponKind?: WeaponKind;
	ownerCharacterId?: number;
	ownerInternalName?: string;
	scalesWithCharacterLevel?: boolean;
}

export type Weapon = MeleeWeapon | RangedWeapon;
export type ConsonanceWeapon = Weapon & {
	weaponKind: "Consonance";
	ownerCharacterId: number;
	ownerInternalName: string;
	scalesWithCharacterLevel: true;
};
// #endregion -----------------------------WEAPONS-----------------------------


// #region ----------------------------- Wedges -----------------------------
export type WedgeType =
	| "Character"
	| "Melee"
	| "Ranged"
	| "MeleeConsonance"
	| "RangedConsonance";

export type WedgeCategory = "Standard" | "Core";

/** 
* Wedges have 11 possible states (Level 0 to Level 10).
* Even if a lower rarity is capped at 3 or 5, we use the same array structure.
*/
export type WedgeValues = number[];

/** 
 * Represents the restrictions shown in "Suitable for" 
 */
export interface WedgeSuitability {
	type: WedgeType; // e.g., "Character" or "Melee Weapon"
	elements?: Element[];        // e.g., ["Anemo"]
	modType?: WedgeModType;
}

export interface WedgeAttribute {
	label: string | TranslationKey;
	values: WedgeValues;
	isPercentage: boolean;
}

export interface WedgeEffectParam {
	values?: WedgeValues;
	text?: string | TranslationKey;
	isPercentage?: boolean;
}

export type DemonWedgeSourceKind = "forge" | "manual" | "drop" | "shop" | "secretLetter" | "unknown";

export interface DemonWedgeSourceEntry {
	kind?: DemonWedgeSourceKind;
	text: string | TranslationKey;
}

export interface DemonWedge extends ReleaseMetadata {
	id: number;
	typeKey?: string;
	name: string | TranslationKey;
	rarity: Rarity;
	category: WedgeCategory;
	trackType?: WedgeTrack;
	icon: string;
	maxLevel: number;

	/** 
	 * The Tolerance cost (the number in the diamond).
	 * Includes one entry per upgrade state from level 0 to maxLevel.
	 */
	toleranceCost: WedgeValues;

	/** 
	 * Suitable for: Characters, Anemo, etc. 
	 */
	suitability: WedgeSuitability;

	/** 
	 * Main stats. 
	 * Note: "Tolerance Cap +50" is treated as an attribute here.
	 */
	attributes: WedgeAttribute[];

	/** 
	 * Effect shown on the wedge card.
	 * Some effects use numeric placeholders, others inject text such as track names.
	 */
	effect?: {
		requiredCount?: number;
		description: string | TranslationKey;
		params?: WedgeEffectParam[];
	};

	source: DemonWedgeSourceEntry[];
	blueprintSources?: DemonWedgeSourceEntry[];
}
// #endregion ----------------------------- Wedges -----------------------------

// #region ----------------------------- Geniemons -----------------------------
export interface GeniemonSkill {
	description: string | TranslationKey;
	/** Cooldown in seconds. Use string for "To Be Updated" if data is missing. */
	cooldown?: number | string;
	/** Scaling parameters for placeholders like {0}, {1} in description. Prefer { base, incremental } and use ascensionOverride only for irregular values. */
	params: AscensionValues[];
}

export type GeniemonVariantId =
	| "miraculous"
	| "ardent"
	| "shiny"
	| (string & {});

export interface GeniemonVariant {
	id: GeniemonVariantId;
	/** Optional override for the localized variant entry id, e.g. "4012". */
	localeId?: string | number;
	label?: string;
	icon: string;
	accentColor?: string;
	description?: string | TranslationKey;
}

/**
 * Base data shared by all Geniemons.
 */
interface BaseGeniemon extends ReleaseMetadata {
	id: number;
	internalName?: string;
	name: string | TranslationKey;
	rarity: Rarity;
	element: Element | "Non";
	location: string | TranslationKey;
	flavorText: string | TranslationKey;
	/** Visual-only variants that share the same gameplay data. */
	variants: GeniemonVariant[];
	/** Which visual variant should be displayed by default. */
	defaultVariantId?: GeniemonVariantId;
}

/**
 * Geniemons that can be equipped and used in combat.
 * Have unique Active and Passive skills that scale with Ascension.
 */
export interface ActiveGeniemon extends BaseGeniemon {
	category: "Active";
	activeSkillIcon?: string;
	activeSkill: GeniemonSkill;
	passiveSkill: Omit<GeniemonSkill, "cooldown">;
}

/**
 * Geniemons that primarily provide traits or are used for upgrading others.
 */
export interface InactiveGeniemon extends BaseGeniemon {
	category: "Inactive";
	/** List of potential traits this Geniemon can possess */
	traits: string[];
}

export type Geniemon = ActiveGeniemon | InactiveGeniemon;
// #endregion ----------------------------- Geniemons -----------------------------

// #region ----------------------------- Items -----------------------------
export type ItemCategory =
		| "Character"
		| "Consumable"
		| "Currency"
		| "Fishing"
		| "Gesture"
		| "Material"
		| "Music"
		| "Pet"
		| "Phantom"
		| "Read"
		| "Skill"
		| "Weapon"
		| (string & {});

export type ItemType =
		| "ActionPoint"
		| "BattleItem"
		| "CharExp"
		| "Coin"
		| "Consume"
		| "DraftConsume"
		| "Dyeing"
		| "EducationCharacter"
		| "EducationSkill"
		| "Fish"
		| "FishingItem"
		| "GenericMaterial"
		| "GestureItem"
		| "Impression"
		| "Material"
		| "Mod"
		| "MountItem"
		| "Music"
		| "PetBreak"
		| "PetExp"
		| "PetFood"
		| "PhantomItem"
		| "PhantomItem_Empty"
		| "Polarization"
		| "QuestItem"
		| "RareItem"
		| "Read"
		| "ReputationExp"
		| "SelectionBox"
		| "TreasureMap"
		| "WeaponExp"
		| "WeaponMaterial"
		| "WeaponPolarization"
		| "WeaponRecast"
		| (string & {});

export type ItemSourceKind =
	| "dungeon"
	| "shop"
	| "forge"
	| "quest"
	| "fishing"
	| "collection"
	| "gacha"
	| "achievement"
	| "challenge"
	| "event"
	| "walnut"
	| "unknown"
	| (string & {});

export interface ItemSourceEntry {
	kind?: ItemSourceKind;
	text: string | TranslationKey;
}

export type ItemEffectKind =
	| "AddActionPoint"
	| "AddWeaponExpItem"
	| "AddCharExpItem"
	| "AddPetExpItem"
	| "AddDungeonBonusRate"
	| "AddPlayerExp"
	| "AddBattlePassExp"
	| "AddBattlePassExpWithoutLimit"
	| "AddDailyGoalExp"
	| "AddComeBackQuestProgress"
	| "AddReputationExpItem"
	| "AddHPValue"
	| "AddSPValue"
	| "AddAmmo"
	| "UseBattleProp"
	| "Polarization"
	| (string & {});

export interface ItemEffect {
	kind: ItemEffectKind;
	value?: number;
	rawValue?: number;
	isPercentage?: boolean;
}

export interface Item {
	id: number | string;
	name: string | TranslationKey;
	rarity: Rarity;
	icon: string;
	description?: string | TranslationKey;
	category: ItemCategory;
	type?: ItemType;
	source?: ItemSourceEntry[];
	effect?: ItemEffect;
}
// #endregion ----------------------------- Items -----------------------------
