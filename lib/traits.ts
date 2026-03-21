import { CharacterTraits } from "@/types";

type TraitMeta = {
  slug: string;
  assetKey: string;
};

const TRAIT_META_BY_NAME: Record<CharacterTraits, TraitMeta> = {
  Adventurer: { slug: "adventurer", assetKey: "adventurer" },
  "Astute Mind": { slug: "astuteMind", assetKey: "astute_mind" },
  "Fortune Favour": { slug: "fortuneFavour", assetKey: "fortune_favour" },
  Geologist: { slug: "geologist", assetKey: "geologist" },
  Gleaner: { slug: "gleaner", assetKey: "gleaner" },
  "Impression: Benefit": { slug: "impressionBenefit", assetKey: "imp_benefit" },
  "Impression: Chaos": { slug: "impressionChaos", assetKey: "imp_chaos" },
  "Impression: Empathy": { slug: "impressionEmpathy", assetKey: "imp_empathy" },
  "Impression: Morality": { slug: "impressionMorality", assetKey: "imp_morality" },
  "Impression: Wisdom": { slug: "impressionWisdom", assetKey: "imp_wisdom" },
  "Keen Insight": { slug: "keenInsight", assetKey: "keen_insight" },
  Piscator: { slug: "piscator", assetKey: "piscator" },
  "Rapt Attention": { slug: "raptAttention", assetKey: "rapt_attention" },
  Tamer: { slug: "tamer", assetKey: "tamer" },
};

export function getTraitMeta(trait: CharacterTraits | string): TraitMeta | null {
  return TRAIT_META_BY_NAME[trait as CharacterTraits] ?? null;
}

export function getTraitAssetBases(trait: CharacterTraits | string): string[] {
  const meta = getTraitMeta(trait);
  return meta ? [`/common/traits/${meta.assetKey}`] : [];
}
