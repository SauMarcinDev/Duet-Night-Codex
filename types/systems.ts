import { Rarity, AllWeaponType, AttackType, WeaponElement, SmeltValues, AscensionValues, WedgeTrack, TranslationKey, Element, ReleaseMetadata } from "./shared";
import { WedgeModType } from "./wedgeModTypes";
import type { InactiveGeniemonTraitName } from "@/data/geniemons/_traits";

/** Weapon skill text with placeholder values for each smelt tier. */
export interface WeaponSkill {
	/** Supports placeholders such as `{0}` and `{1}`. */
	description: string | TranslationKey;
	/** One entry per placeholder used in `description`. */
	params: SmeltValues[];
}

export type WeaponKind = "Standard" | "Consonance";

/** Bottom-of-page multiplier entry shown in the weapon detail panel. */
export interface WeaponMultipliers {
	label: string;
	value: number;
	isPercentage?: boolean;
	/** Units or extra text such as `x 2`, `shots/s`, `m`, or a translation key. */
	suffix?: string | TranslationKey;
}

/** Base combat stats shared by all weapons. */
interface BaseStats {
	atk: number;
	critChance: number;
	critDamage: number;
	atkSpeed: number;
	triggerProb: number;
}

/** Extra stats used by ranged weapons only. */
interface RangedExtraStats {
	multishot: number;
	magCapacity?: number;
	maxAmmo?: number;
	/** Stored as a raw percent value, for example `60` for `60%`. */
	ammoConversion?: number;
}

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
	/** Falls back to weapon-type defaults when omitted. */
	multipliers?: WeaponMultipliers[];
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

export type WedgeType =
	| "Character"
	| "Melee"
	| "Ranged"
	| "MeleeConsonance"
	| "RangedConsonance";

export type WedgeCategory = "Standard" | "Core";

/** Uses a fixed 11-slot structure for level 0 through level 10. */
export type WedgeValues = number[];

/** Restrictions shown in the "Suitable for" row. */
export interface WedgeSuitability {
	type: WedgeType;
	elements?: Element[];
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

	/** Diamond cost for each upgrade state. */
	toleranceCost: WedgeValues;

	/** Usage restrictions such as characters, elements, or weapon types. */
	suitability: WedgeSuitability;

	/** Main stat lines shown on the wedge card. */
	attributes: WedgeAttribute[];

	/** Optional effect text shown on the wedge card. */
	effect?: {
		requiredCount?: number;
		description: string | TranslationKey;
		params?: WedgeEffectParam[];
	};

	source: DemonWedgeSourceEntry[];
	blueprintSources?: DemonWedgeSourceEntry[];
}

export interface GeniemonSkill {
	description: string | TranslationKey;
	/** Cooldown in seconds. Use string for "To Be Updated" if data is missing. */
	cooldown?: number | string;
	/** Scaling parameters for placeholders like {0}, {1} in description. Prefer { base, incremental } and use ascensionOverride only for irregular values. */
	params: AscensionValues[];
}

export type InactiveGeniemonTraitRarity = 5 | 4 | 3;

export type InactiveGeniemonTraitIconKey =
	| "Trait_Base"
	| "Trait_Battle"
	| "Trait_Speed"
	| "Trait_World";

export type InactiveGeniemonTraitValueKind =
	| "flat"
	| "percent"
	| "meters"
	| "seconds"
	| "toggle";

export type InactiveGeniemonTraitValue = string | number;

export interface InactiveGeniemonTraitDefinition {
	id: number;
	entryId?: number | null;
	nameTextMapId?: string;
	descriptionTextMapId?: string;
	slug: string;
	name: string;
	descriptionTemplate: string;
	iconKey: InactiveGeniemonTraitIconKey;
	availableRarities: readonly InactiveGeniemonTraitRarity[];
	valueKind?: InactiveGeniemonTraitValueKind;
	values?: Partial<Record<InactiveGeniemonTraitRarity, InactiveGeniemonTraitValue>>;
}

export type GeniemonVariantId =
	| "miraculous"
	| "ardent"
	| "shiny"
	| (string & {});

export interface GeniemonVariant {
	id: GeniemonVariantId;
	/** Optional override for the localized variant entry id. */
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
	/** Potential traits this Geniemon can possess. */
	traits: InactiveGeniemonTraitName[];
}

export type Geniemon = ActiveGeniemon | InactiveGeniemon;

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
	| "DraftConsume"
	| "Dyeing"
	| "EducationCharacter"
	| "EducationSkill"
	| "Fish"
	| "FishingItem"
	| "Impression"
	| "Mod"
	| "MountItem"
	| "PetBreak"
	| "PetExp"
	| "PetFood"
	| "Polarization"
	| "QuestItem"
	| "RareItem"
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
