import { Character, CharacterImageSet, CharacterRole, CharacterSkin } from "@/types";
import { getNestedTranslation } from "@/lib/i18n";

type Dictionary = Record<string, unknown> | undefined;

export function getLocalizedCharacterRoleName(
  dictionary: Dictionary,
  role: CharacterRole | string
): string {
  return getNestedTranslation(dictionary ?? {}, `ui.characterRoles.${role}.name`, role) || role;
}

export function getLocalizedCharacterRoleDescription(
  dictionary: Dictionary,
  role: CharacterRole | string
): string | null {
  return getNestedTranslation(dictionary ?? {}, `ui.characterRoles.${role}.description`);
}

export function getCharacterSkinById(
  character: Pick<Character, "skins">,
  skinId?: string | null
): CharacterSkin | null {
  if (!skinId) return null;
  return character.skins?.find((skin) => skin.id === skinId) ?? null;
}

export function getCanonicalCharacterSkinId(
  character: Pick<Character, "skins">,
  skinId?: string | null
): string | null {
  if (!skinId || !skinId.trim()) return null;
  return getCharacterSkinById(character, skinId)?.id ?? null;
}

export function getCharacterSkinChipLabel(skinId: string): string {
  return skinId.trim().toUpperCase();
}

function appendAssetSuffix(assetName: string, suffix: string): string {
  const trimmedSuffix = suffix.trim();
  if (!trimmedSuffix) return assetName;

  const dotIndex = assetName.lastIndexOf(".");
  if (dotIndex <= 0) return `${assetName}${trimmedSuffix}`;
  return `${assetName.slice(0, dotIndex)}${trimmedSuffix}${assetName.slice(dotIndex)}`;
}

export function getCharacterSkinAssetName(
  assetName: string,
  skinId: string,
  override?: string
): string {
  return override ?? appendAssetSuffix(assetName, skinId);
}

export function getCharacterSkinImages(
  character: Pick<Character, "images" | "skins">,
  skinId?: string | null
): CharacterImageSet {
  const skin = getCharacterSkinById(character, skinId);
  if (!skin) return character.images;

  return {
    ...character.images,
    head: getCharacterSkinAssetName(character.images.head, skin.id, skin.images?.head),
    splash: getCharacterSkinAssetName(character.images.splash, skin.id, skin.images?.splash),
  };
}

export function getLocalizedCharacterSkinName(
  dictionary: Dictionary,
  skin: Pick<CharacterSkin, "id" | "name">
): string | null {
  return (
    (skin.name ? getNestedTranslation(dictionary ?? {}, skin.name, skin.name) : null) ??
    getNestedTranslation(dictionary ?? {}, `skins.${skin.id}.name`)
  );
}

export function getLocalizedCharacterSkinDescription(
  dictionary: Dictionary,
  skin: Pick<CharacterSkin, "id" | "description">
): string | null {
  return (
    (skin.description ? getNestedTranslation(dictionary ?? {}, skin.description, skin.description) : null) ??
    getNestedTranslation(dictionary ?? {}, `skins.${skin.id}.description`)
  );
}
