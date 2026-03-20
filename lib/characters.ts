import { CharacterRole } from "@/types";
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
