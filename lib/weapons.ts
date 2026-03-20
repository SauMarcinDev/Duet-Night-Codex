import { getNestedTranslation } from "@/lib/i18n";
import { AllWeaponType } from "@/types";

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
	if (!type) return null;
	const key = getWeaponTypeTranslationKey(type);
	const fallback = getWeaponTypeFallbackLabel(type);
	if (!key) return fallback;
	return getNestedTranslation(dictionary ?? {}, key, fallback) || fallback;
}
