import { getNestedTranslation } from "@/lib/i18n";

type Dictionary = Record<string, unknown>;

export function parseArchiveRarity(value: string): number | null {
  const match = value.match(/^(\d+)/);
  if (!match) return null;
  const rarity = Number(match[1]);
  return Number.isFinite(rarity) ? rarity : null;
}

export function getArchiveRarityLabel(value: string): string {
  const rarity = parseArchiveRarity(value);
  return rarity ? String(rarity) : value;
}

export function getLocalizedArchiveWeaponCategory(
  dictionary: Dictionary | undefined,
  category: string
): string {
  if (category === "Melee") {
    return getNestedTranslation(dictionary ?? {}, "ui.archive.weaponCategories.Melee")
      || getNestedTranslation(dictionary ?? {}, "ui.suitabilityTypes.melee", category)
      || category;
  }

  if (category === "Ranged") {
    return getNestedTranslation(dictionary ?? {}, "ui.archive.weaponCategories.Ranged")
      || getNestedTranslation(dictionary ?? {}, "ui.suitabilityTypes.ranged", category)
      || category;
  }

  return category;
}

export function getLocalizedArchiveWeaponKind(
  dictionary: Dictionary | undefined,
  weaponKind: string
): string {
  if (weaponKind === "Consonance") {
    return getNestedTranslation(dictionary ?? {}, "ui.archive.weaponKinds.Consonance")
      || getNestedTranslation(dictionary ?? {}, "ui.characterRoles.Consonance.name", weaponKind)
      || weaponKind;
  }

  if (weaponKind === "Standard") {
    return getNestedTranslation(dictionary ?? {}, "ui.archive.weaponKinds.Standard", weaponKind) || weaponKind;
  }

  return weaponKind;
}

export function getLocalizedArchiveWedgeCategory(
  dictionary: Dictionary | undefined,
  wedgeCategory: string
): string {
  if (wedgeCategory === "Core" || wedgeCategory === "Standard") {
    return getNestedTranslation(dictionary ?? {}, `ui.archive.wedgeCategories.${wedgeCategory}`, wedgeCategory) || wedgeCategory;
  }

  return wedgeCategory;
}
