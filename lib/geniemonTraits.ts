import { INACTIVE_GENIEMON_TRAIT_DETAILS } from "@/data/geniemons/_traits";
import { getNestedTranslation } from "@/lib/i18n";

type InactiveGeniemonTraitVisualMeta = {
	slug: string;
	iconPath: string;
	accentColor: string;
	glowColor: string;
};

const INACTIVE_GENIEMON_TRAIT_VISUALS: Record<string, InactiveGeniemonTraitVisualMeta> = {
	"At peace": {
		slug: "atPeace",
		iconPath: "/common/geniemon/Trait_World.svg",
		accentColor: "#8FD7FF",
		glowColor: "rgba(143, 215, 255, 0.24)",
	},
	Deft: {
		slug: "deft",
		iconPath: "/common/geniemon/Trait_World.svg",
		accentColor: "#E9C97A",
		glowColor: "rgba(233, 201, 122, 0.22)",
	},
	Erudite: {
		slug: "erudite",
		iconPath: "/common/geniemon/Trait_World.svg",
		accentColor: "#BF9BFF",
		glowColor: "rgba(191, 155, 255, 0.24)",
	},
	Keen: {
		slug: "keen",
		iconPath: "/common/geniemon/Trait_Battle.svg",
		accentColor: "#FF9B72",
		glowColor: "rgba(255, 155, 114, 0.24)",
	},
	Timid: {
		slug: "timid",
		iconPath: "/common/geniemon/Trait_Base.svg",
		accentColor: "#EFD77B",
		glowColor: "rgba(239, 215, 123, 0.22)",
	},
	Beefy: {
		slug: "beefy",
		iconPath: "/common/geniemon/Trait_Base.svg",
		accentColor: "#7EDB99",
		glowColor: "rgba(126, 219, 153, 0.22)",
	},
	Ironclad: {
		slug: "ironclad",
		iconPath: "/common/geniemon/Trait_Base.svg",
		accentColor: "#AFC0D8",
		glowColor: "rgba(175, 192, 216, 0.22)",
	},
	Fierce: {
		slug: "fierce",
		iconPath: "/common/geniemon/Trait_Base.svg",
		accentColor: "#FF8676",
		glowColor: "rgba(255, 134, 118, 0.24)",
	},
	Vigilant: {
		slug: "vigilant",
		iconPath: "/common/geniemon/Trait_Speed.svg",
		accentColor: "#7FD9FF",
		glowColor: "rgba(127, 217, 255, 0.24)",
	},
	Chubby: {
		slug: "chubby",
		iconPath: "/common/geniemon/Trait_Speed.svg",
		accentColor: "#F2AA9A",
		glowColor: "rgba(242, 170, 154, 0.24)",
	},
	Swift: {
		slug: "swift",
		iconPath: "/common/geniemon/Trait_Speed.svg",
		accentColor: "#6AE7D7",
		glowColor: "rgba(106, 231, 215, 0.24)",
	},
	Impatient: {
		slug: "impatient",
		iconPath: "/common/geniemon/Trait_Speed.svg",
		accentColor: "#FFC46E",
		glowColor: "rgba(255, 196, 110, 0.24)",
	},
	Tenacious: {
		slug: "tenacious",
		iconPath: "/common/geniemon/Trait_Battle.svg",
		accentColor: "#D97F68",
		glowColor: "rgba(217, 127, 104, 0.24)",
	},
	Wise: {
		slug: "wise",
		iconPath: "/common/geniemon/Trait_Battle.svg",
		accentColor: "#A98DFF",
		glowColor: "rgba(169, 141, 255, 0.24)",
	},
	Frugal: {
		slug: "frugal",
		iconPath: "/common/geniemon/Trait_World.svg",
		accentColor: "#7FD6B0",
		glowColor: "rgba(127, 214, 176, 0.24)",
	},
	Gluttonous: {
		slug: "gluttonous",
		iconPath: "/common/geniemon/Trait_World.svg",
		accentColor: "#F2B56A",
		glowColor: "rgba(242, 181, 106, 0.24)",
	},
	Agile: {
		slug: "agile",
		iconPath: "/common/geniemon/Trait_World.svg",
		accentColor: "#74E1B1",
		glowColor: "rgba(116, 225, 177, 0.24)",
	},
};

const INACTIVE_GENIEMON_TRAIT_DETAILS_BY_NAME = Object.fromEntries(
	INACTIVE_GENIEMON_TRAIT_DETAILS.map((detail) => [detail.name, detail])
) as Record<string, (typeof INACTIVE_GENIEMON_TRAIT_DETAILS)[number]>;

export type InactiveGeniemonTraitMeta = InactiveGeniemonTraitVisualMeta & {
	id: number | null;
	name: string;
	fallbackDescription: string;
};

export function getInactiveGeniemonTraitMeta(trait: string): InactiveGeniemonTraitMeta | null {
	const visual = INACTIVE_GENIEMON_TRAIT_VISUALS[trait];
	if (!visual) return null;

	const detail = INACTIVE_GENIEMON_TRAIT_DETAILS_BY_NAME[trait];

	return {
		...visual,
		id: detail?.id ?? null,
		name: detail?.name ?? trait,
		fallbackDescription: detail?.description ?? "",
	};
}

export function getLocalizedInactiveGeniemonTraitName(
	dictionary: Record<string, unknown> | undefined,
	trait: string
): string {
	const meta = getInactiveGeniemonTraitMeta(trait);
	if (meta) {
		return getNestedTranslation(dictionary ?? {}, `inactiveTraits.${meta.slug}.name`) || meta.name;
	}

	return trait;
}

export function getLocalizedInactiveGeniemonTraitDescription(
	dictionary: Record<string, unknown> | undefined,
	trait: string
): string {
	const meta = getInactiveGeniemonTraitMeta(trait);
	if (!meta) return "";

	return getNestedTranslation(dictionary ?? {}, `inactiveTraits.${meta.slug}.description`) || "";
}
