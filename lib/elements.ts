import { getNestedTranslation } from "@/lib/i18n";
import { Element, WeaponElement } from "@/types";

type Dictionary = Record<string, unknown> | undefined;

export function getLocalizedElementName(
  dictionary: Dictionary,
  element: WeaponElement | Element | string | undefined,
): string {
  if (!element) return "";

  return getNestedTranslation(dictionary ?? {}, `ui.elements.${element}`, String(element)) || String(element);
}

export function getElementAssetKey(
  element: WeaponElement | Element | string | undefined,
): string {
  return element === "Non" ? "Neutral" : String(element ?? "");
}
