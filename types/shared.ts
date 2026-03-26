/** Shared numeric limits used across codex data. */
export const MAX_CHARACTER_LEVEL = 80;
export const MAX_WEAPON_LEVEL = 80;
export const MAX_WEDGE_LEVEL = 10;
export const MAX_GENIEMON_LEVEL = 40;
export const MAX_SKILL_LEVEL = 12;
export const MAX_INTRON_LEVEL = 6;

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

/** Includes the weapon-only neutral element. */
export type WeaponElement = Element | "Non";

export type Rarity = 1 | 2 | 3 | 4 | 5;

export type MeleeWeaponType = "Sword" | "Claymore" | "Dualblade" | "Katana" | "Polearm" | "Swordwhip";
export type RangedWeaponType = "Crossbow" | "Pistol" | "Machinegun" | "Bow" | "Shotgun" | "Cannon";
export type AllWeaponType = MeleeWeaponType | RangedWeaponType;
export const MELEE_WEAPON_TYPES: readonly MeleeWeaponType[] = ["Sword", "Claymore", "Dualblade", "Katana", "Polearm", "Swordwhip"];
export const RANGED_WEAPON_TYPES: readonly RangedWeaponType[] = ["Crossbow", "Pistol", "Machinegun", "Bow", "Shotgun", "Cannon"];
export type AttackType = "Slash" | "Spike" | "Smash";

/** Values used by weapon skill placeholders from base state through Smelt 5. */
export type SmeltValues = {
	value: number | { base: number, incremental: number } | [number, number, number, number, number, number];
	isPercentage?: boolean;
	suffix?: string | TranslationKey;
	basedOn?: AllGameAttribute;
};

/** Values used by Geniemon skill placeholders from base state through Ascension 3. */
export type AscensionValues =
	| number
	| {
		base: number;
		incremental?: number;
		isPercentage?: boolean;
		/** Optional explicit values for Base/A1/A2/A3 when scaling is irregular. */
		ascensionOverride?: number[];
	};

/** Modern wedge track names mapped from legacy in-game symbols. */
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
	1: "#9ca3af",
	2: "#22c55e",
	3: "#3b82f6",
	4: "#a855f7",
	5: "#eab308",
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

/** Localization key resolved from the loaded dictionary. */
export type TranslationKey = string;

/** Release status metadata shared by publishable entities. */
export interface ReleaseMetadata {
	released?: boolean;
	/** Uses `DD/MM/YYYY`. Falls back to the game's launch date when omitted. */
	releaseDate?: string;
}

