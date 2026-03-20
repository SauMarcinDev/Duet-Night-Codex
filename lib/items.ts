import { getNestedTranslation } from "@/lib/i18n";
import { Item, ItemEffect } from "@/types";

const ITEM_EFFECT_FALLBACK_LABELS: Record<string, string> = {
  AddActionPoint: "Action Points +{value}",
  AddWeaponExpItem: "Weapon EXP +{value}",
  AddCharExpItem: "Character EXP +{value}",
  AddPetExpItem: "Pet EXP +{value}",
  AddDungeonBonusRate: "Commission Rewards +{value}%",
  AddPlayerExp: "Player EXP +{value}",
  AddBattlePassExp: "Battle Pass EXP +{value}",
  AddBattlePassExpWithoutLimit: "Battle Pass EXP +{value}",
  AddDailyGoalExp: "Daily Goal EXP +{value}",
  AddComeBackQuestProgress: "Returnee Progress +{value}",
  AddReputationExpItem: "Reputation +{value}",
  AddHPValue: "HP Recovery +{value}",
  AddSPValue: "Sanity Recovery +{value}",
  AddAmmo: "Ammo Supply +{value}",
  UseBattleProp: "Battle Prop",
  Polarization: "Track Shift",
};

function humanizeEffectKind(kind: string): string {
  return kind
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .trim();
}

function applyValue(template: string, effect: ItemEffect | undefined): string {
  if (!effect) return template;
  const rawValue = effect.value ?? effect.rawValue;
  if (rawValue == null) return template;
  const value = effect.isPercentage ? `${rawValue}%` : String(rawValue);
  return template.replace("{value}", value);
}

export function getLocalizedItemNameById(
  dictionary: Record<string, unknown> | undefined,
  itemId: string | number,
  fallback?: string
): string {
  return getNestedTranslation(dictionary ?? {}, `${itemId}.name`, fallback ?? String(itemId)) || fallback || String(itemId);
}

export function getLocalizedItemName(
  dictionary: Record<string, unknown> | undefined,
  item: Item
): string {
  const fallback = typeof item.name === "string" ? item.name : String(item.id);
  if (typeof item.name === "string" && item.name.includes(".")) {
    return getNestedTranslation(dictionary ?? {}, item.name, fallback) || fallback;
  }
  return getLocalizedItemNameById(dictionary, item.id, fallback);
}

export function getLocalizedItemDescription(
  dictionary: Record<string, unknown> | undefined,
  item: Item
): string | null {
  if (!item.description) return null;
  if (typeof item.description === "string" && item.description.includes(".")) {
    return getNestedTranslation(dictionary ?? {}, item.description, null);
  }
  return typeof item.description === "string" ? item.description : null;
}

export function getLocalizedItemCategory(
  dictionary: Record<string, unknown> | undefined,
  category: string
): string {
  return getNestedTranslation(dictionary ?? {}, `categories.${category}`, category) || category;
}

export function getLocalizedItemType(
  dictionary: Record<string, unknown> | undefined,
  type: string
): string {
  return getNestedTranslation(dictionary ?? {}, `types.${type}`, type) || type;
}

export function getLocalizedItemSources(
  dictionary: Record<string, unknown> | undefined,
  item: Item
): string[] {
  return (item.source ?? []).map((source) => {
    if (typeof source.text === "string" && source.text.includes(".")) {
      return getNestedTranslation(dictionary ?? {}, source.text, source.text) || source.text;
    }
    return String(source.text);
  });
}

export function getLocalizedItemEffect(
  dictionary: Record<string, unknown> | undefined,
  effect: ItemEffect | undefined
): string | null {
  if (!effect) return null;
  const localizedTemplate = getNestedTranslation(dictionary ?? {}, `effects.${effect.kind}`, null);
  if (localizedTemplate) {
    return applyValue(localizedTemplate, effect);
  }
  const fallbackTemplate = ITEM_EFFECT_FALLBACK_LABELS[effect.kind] || humanizeEffectKind(effect.kind);
  return applyValue(fallbackTemplate, effect);
}

export function getLocalizedItemLabel(
  dictionary: Record<string, unknown> | undefined,
  label: "category" | "type" | "source" | "effect",
  fallback: string
): string {
  return getNestedTranslation(dictionary ?? {}, `labels.${label}`, fallback) || fallback;
}
