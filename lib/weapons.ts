import { getNestedTranslation } from "@/lib/i18n";
import {
	AllWeaponType,
	MELEE_WEAPON_TYPES,
	MeleeWeaponType,
	RANGED_WEAPON_TYPES,
	RangedWeaponType,
	WeaponPreferenceValue,
} from "@/types";

type Dictionary = Record<string, unknown>;

export const WEAPON_TYPE_LOCALE_KEY_BY_TYPE: Partial<Record<AllWeaponType, string>> = {
	Sword: "weaponTypes.sword",
	Claymore: "weaponTypes.claymore",
	Dualblade: "weaponTypes.dualblade",
	Katana: "weaponTypes.katana",
	Polearm: "weaponTypes.polearm",
	Swordwhip: "weaponTypes.swordwhip",
	Crossbow: "weaponTypes.crossbow",
	Pistol: "weaponTypes.pistol",
	Machinegun: "weaponTypes.machinegun",
	Bow: "weaponTypes.bow",
	Shotgun: "weaponTypes.shotgun",
	Cannon: "weaponTypes.cannon",
};

export const ALL_WEAPON_PREFERENCE = "All" as const;

export function getWeaponTypeTranslationKey(type: string): string | null {
	return WEAPON_TYPE_LOCALE_KEY_BY_TYPE[type as AllWeaponType] || null;
}

export function getWeaponTypeFallbackLabel(type: string): string {
	switch (type) {
		case "Claymore":
			return "Greatsword";
		case "Dualblade":
			return "Dual Blades";
		case "Crossbow":
			return "Dual Pistols";
		case "Machinegun":
			return "Assault Rifle";
		case "Cannon":
			return "Grenade Launcher";
		case "Swordwhip":
			return "Whipblade";
		default:
			return type.replace(/([a-z])([A-Z])/g, "$1 $2");
	}
}

export function getLocalizedWeaponType(
	dictionary: Dictionary | undefined,
	type: string | undefined,
): string | null {
	if (type === ALL_WEAPON_PREFERENCE) {
		return getNestedTranslation(dictionary ?? {}, "ui.labels.all", "All") || "All";
	}
	if (!type) return null;
	const key = getWeaponTypeTranslationKey(type);
	const fallback = getWeaponTypeFallbackLabel(type);
	if (!key) return fallback;
	return getNestedTranslation(dictionary ?? {}, key, fallback) || fallback;
}

function trimWeaponAttackTypeLabel(label: string): string {
	return label
		.replace(/^ATK\s+/i, "")
		.replace(/^ATQ\s+/i, "")
		.replace(/^ANG\s+/i, "")
		.replace(/\s+ATK$/i, "")
		.replace(/\s+ATQ$/i, "")
		.replace(/\s+ANG$/i, "")
		.replace(/-ANG$/i, "")
		.trim();
}

export function getWeaponAttackStatTranslationKey(attackType: string): string {
	return `attributes.ATK_${attackType}`;
}

export function getLocalizedWeaponAttackStatLabel(
	dictionary: Dictionary | undefined,
	attackType: string | undefined,
): string | null {
	if (!attackType) return null;
	const fallback = `${attackType} ATK`;
	return getNestedTranslation(
		dictionary ?? {},
		getWeaponAttackStatTranslationKey(attackType),
		fallback,
	) || fallback;
}

export function getLocalizedWeaponAttackType(
	dictionary: Dictionary | undefined,
	attackType: string | undefined,
): string | null {
	const label = getLocalizedWeaponAttackStatLabel(dictionary, attackType);
	if (!label) return null;
	return trimWeaponAttackTypeLabel(label) || label;
}

export function isAllWeaponPreference<T extends string>(
	preference: WeaponPreferenceValue<T> | undefined,
): preference is "All" {
	return preference === ALL_WEAPON_PREFERENCE;
}

export function normalizeWeaponPreference<T extends string>(
	preference: WeaponPreferenceValue<T> | undefined,
): T[] {
	if (!preference || isAllWeaponPreference(preference)) return [];
	return Array.isArray(preference) ? preference : [preference];
}

export function getExpandedWeaponPreferenceValues<T extends string>(
	preference: WeaponPreferenceValue<T> | undefined,
	allTypes: readonly T[],
): string[] {
	if (!preference) return [];
	if (isAllWeaponPreference(preference)) {
		return [ALL_WEAPON_PREFERENCE, ...allTypes];
	}
	return normalizeWeaponPreference(preference);
}

export function matchesWeaponPreference<T extends string>(
	preference: WeaponPreferenceValue<T> | undefined,
	type: T,
): boolean {
	if (!preference) return false;
	if (isAllWeaponPreference(preference)) return true;
	return normalizeWeaponPreference(preference).includes(type);
}

export function getLocalizedWeaponPreferenceLabel<T extends string>(
	dictionary: Dictionary | undefined,
	preference: WeaponPreferenceValue<T> | undefined,
): string {
	if (!preference) return "";
	if (isAllWeaponPreference(preference)) {
		return getNestedTranslation(dictionary ?? {}, "ui.labels.all", "All") || "All";
	}
	return normalizeWeaponPreference(preference)
		.map((type) => getLocalizedWeaponType(dictionary, type) || String(type))
		.join(" / ");
}

export function getPreferredMeleeFilterValues(preference: WeaponPreferenceValue<MeleeWeaponType> | undefined): string[] {
	return getExpandedWeaponPreferenceValues(preference, MELEE_WEAPON_TYPES);
}

export function getPreferredRangedFilterValues(preference: WeaponPreferenceValue<RangedWeaponType> | undefined): string[] {
	return getExpandedWeaponPreferenceValues(preference, RANGED_WEAPON_TYPES);
}
