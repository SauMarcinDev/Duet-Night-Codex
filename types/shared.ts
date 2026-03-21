// --- CONSTANTS ---
export const MAX_CHARACTER_LEVEL = 80;
export const MAX_WEAPON_LEVEL = 80;
export const MAX_WEDGE_LEVEL = 10;
export const MAX_GENIEMON_LEVEL = 40;
export const MAX_SKILL_LEVEL = 12;
export const MAX_INTRON_LEVEL = 6;

// --- GLOBAL ENUMS ---
export type Element =
	| "Pyro"
	| "Hydro"
	| "Anemo"
	| "Electro"
	| "Lumino"
	| "Umbro";


type GameBaseAttribute =
	| "ATK"
	| "HP"
	| "Shield"
	| "DEF"
	| "Sanity";

type GameAdvancedAttribute =
	| "SkillIntensity"
	| "SkillRange"
	| "SkillDuration"
	| "SkillEfficiency"
	| "Morale"
	| "Resolve";

export type GameAttribute =
	| GameBaseAttribute
	| GameAdvancedAttribute;

export type AllGameAttribute =
	| GameBaseAttribute
	| GameAdvancedAttribute
	| "CritChance"
	| "CritDamage"
	| "ATKSpeed"
	| "ATKRange"
	| "TriggerProb"
	| "Multishot"
	| "MagCapacity"
	| "MaxAmmo"
	| "AmmoConversion"
	| "Damage";

// Non is weapon-only (no character can be Non-elemental)
export type WeaponElement = Element | "Non";

export type Rarity = 1 | 2 | 3 | 4 | 5;

export type MeleeWeaponType = "Sword" | "Claymore" | "Dualblade" | "Katana" | "Polearm" | "Swordwhip";
export type RangedWeaponType = "Crossbow" | "Pistol" | "Machinegun" | "Bow" | "Shotgun" | "Cannon";
export type AllWeaponType = MeleeWeaponType | RangedWeaponType;
export const MELEE_WEAPON_TYPES: readonly MeleeWeaponType[] = ["Sword", "Claymore", "Dualblade", "Katana", "Polearm", "Swordwhip"];
export const RANGED_WEAPON_TYPES: readonly RangedWeaponType[] = ["Crossbow", "Pistol", "Machinegun", "Bow", "Shotgun", "Cannon"];
//export type WeaponCategory = "Melee" | "Ranged";
export type AttackType = "Slash" | "Spike" | "Smash";
//[WEAPONS] Base, Smelt 1, Smelt 2, Smelt 3, Smelt 4, Smelt 5
export type SmeltValues = {
	value: number | { base: number, incremental: number } | [number, number, number, number, number, number];
	isPercentage?: boolean;
	suffix?: string | TranslationKey;
	basedOn?: AllGameAttribute;
};
//[GENIEMONS] Base, Ascension 1, Ascension 2, Ascension 3
export type AscensionValues =
	| number
	| {
		base: number;
		incremental?: number;
		isPercentage?: boolean;
		/** Optional explicit values for Base/A1/A2/A3 when scaling is irregular. */
		ascensionOverride?: number[];
	};

// Legacy symbolic aliases kept as reference:
// Flame -> Assault, Moon -> Sustain, Diamond -> Ability, Circle -> Specialisation.
export type WedgeTrack = "Assault" | "Sustain" | "Ability" | "Specialisation";

export const WEDGE_TRACK_ORDER: WedgeTrack[] = ["Assault", "Sustain", "Ability", "Specialisation"];

export const WEDGE_TRACK_TRANSLATION_KEY: Record<WedgeTrack, string> = {
	Assault: "tracks.assault",
	Sustain: "tracks.sustain",
	Ability: "tracks.ability",
	Specialisation: "tracks.specialisation",
};

export const WEDGE_TRACK_ALT_TRANSLATION_KEY: Record<WedgeTrack, string> = {
	Assault: "tracks.assaultAlt",
	Sustain: "tracks.sustainAlt",
	Ability: "tracks.abilityAlt",
	Specialisation: "tracks.specialisationAlt",
};

export const RARITY_COLORS: Record<Rarity, string> = {
	1: "#9ca3af", // grey
	2: "#22c55e", // green
	3: "#3b82f6", // blue
	4: "#a855f7", // purple
	5: "#eab308", // gold
};
export const ELEMENT_COLORS: Record<Element | "Non", string> = {
	Pyro: "#ef4444",
	Hydro: "#3b82f6",
	Anemo: "#22d3ee",
	Electro: "#a855f7",
	Lumino: "#facc15",
	Umbro: "#6366f1",
	Non: "#9ca3af",
};

// --- Localization Types ---
/** 
 * Represents a key used to fetch a translated string from a localization dictionary.
 * Example: "lynn.deadlyBlossom.description"
 */
export type TranslationKey = string;

export interface ReleaseMetadata {
	released?: boolean;
	releaseDate?: string; // DD/MM/YYYY. Defaults to the game's launch date when omitted.
}

