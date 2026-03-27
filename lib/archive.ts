import { CHARACTERS, WEAPONS, GENIEMONS, WEDGES, ITEMS } from "@/data";
import { getGeniemonVariants, ResolvedGeniemonVariant } from "@/lib/geniemons";
import { getLocalizedWedgeName } from "@/lib/wedges";
import {
  Character,
  CharacterSkin,
  DemonWedge,
  Geniemon,
  GeniemonVariantId,
  Item,
  Rarity,
  ReleaseMetadata,
  Weapon,
  WEDGE_TRACK_ORDER,
} from "@/types";
import { MELEE_WEAPON_TYPES, RANGED_WEAPON_TYPES } from "@/types";
import { getPreferredMeleeFilterValues, getPreferredRangedFilterValues } from "@/lib/weapons";

export const ARCHIVE_KINDS = ["characters", "weapons", "geniemons", "wedges", "items"] as const;
export type ArchiveKind = (typeof ARCHIVE_KINDS)[number];

export type FilterValue = string;
export type FilterableValue = FilterValue | FilterValue[] | undefined;

export type ArchiveListEntry = {
  id: string;
  dataId?: string;
  kind: ArchiveKind;
  title: string;
  typeKey?: string;
  subtitle: string;
  icon: string;
  imageVariants?: ResolvedGeniemonVariant[];
  defaultImageVariantId?: GeniemonVariantId;
  head?: string;
  characterSkins?: CharacterSkin[];
  trackType?: string;
  modType?: string;
  roles?: string[];
  element?: string;
  rarity?: Rarity;
  release?: ReleaseMetadata;
  tags: Record<string, FilterableValue>;
};

export type FilterGroup = {
  key: string;
  label: string;
  options: FilterValue[];
};

type ArchiveEntity = Character | Weapon | Geniemon | DemonWedge | Item;

const FILTER_OPTION_ORDER: Partial<Record<string, string[]>> = {
  trackType: WEDGE_TRACK_ORDER,
  suitabilityType: ["Character", "Melee", "Ranged", "MeleeConsonance", "RangedConsonance"],
  preferredMelee: [...MELEE_WEAPON_TYPES, "All"],
  preferredRanged: [...RANGED_WEAPON_TYPES, "All"],
};

export function isArchiveKind(value: string): value is ArchiveKind {
  return ARCHIVE_KINDS.includes(value as ArchiveKind);
}

export function getKindLabel(kind: ArchiveKind): string {
  switch (kind) {
    case "characters":
      return "Character";
    case "weapons":
      return "Weapon";
    case "geniemons":
      return "Geniemon";
    case "wedges":
      return "Demon Wedge";
    case "items":
      return "Item";
    default:
      return "Archive";
  }
}

export function getArchiveEntries(kind: ArchiveKind): ArchiveListEntry[] {
  const entries = getRawEntities(kind).map((entity) => toListEntry(kind, entity));
  return entries.sort((a, b) => a.title.localeCompare(b.title));
}

export function getFilterGroups(kind: ArchiveKind, entries: ArchiveListEntry[]): FilterGroup[] {
  const groups: Array<{ key: string; label: string }> = [];

  if (kind === "characters") {
    groups.push(
      { key: "element", label: "Element" },
      { key: "role", label: "Role" },
      { key: "playStyle", label: "Play Style" },
      { key: "preferredMelee", label: "Preferred Melee" },
      { key: "preferredRanged", label: "Preferred Ranged" }
    );
  }

  if (kind === "weapons") {
    groups.push(
      { key: "element", label: "Element" },
      { key: "weaponKind", label: "Weapon Kind" },
      { key: "category", label: "Category" },
      { key: "meleeType", label: "Melee Type" },
      { key: "rangedType", label: "Ranged Type" },
      { key: "attackType", label: "Attack Type" }
    );
  }

  if (kind === "geniemons") {
    groups.push(
      { key: "element", label: "Element" },
      { key: "category", label: "Category" },
      { key: "rarity", label: "Rarity" }
    );
  }

	  if (kind === "wedges") {
			const hasAnyTrackType = entries.some((entry) => Boolean(entry.trackType));
			const hasAnyModType = entries.some((entry) => Boolean(entry.tags.modType));
		    groups.push(
		      ...(hasAnyTrackType ? [{ key: "trackType", label: "Track Type" }] : []),
		      ...(hasAnyModType ? [{ key: "modType", label: "Weapon Type" }] : []),
		      { key: "wedgeCategory", label: "Category" },
		      { key: "suitabilityType", label: "Suitability" },
		      { key: "suitabilityElements", label: "Suitable Elements" },
	      { key: "rarity", label: "Rarity" }
	    );
	  }

  if (kind === "items") {
    groups.push(
      { key: "category", label: "Category" },
      { key: "type", label: "Type" },
      { key: "rarity", label: "Rarity" }
    );
  }

  return groups.map((group) => {
    const options = new Set<string>();
    for (const entry of entries) {
      const raw = entry.tags[group.key];
      if (Array.isArray(raw)) {
        for (const item of raw) options.add(item);
      } else if (raw) {
        options.add(raw);
      }
    }
	    const sortedOptions = [...options].sort((a, b) => {
	      const customOrder = FILTER_OPTION_ORDER[group.key];
	      if (customOrder) {
	        const aIndex = customOrder.indexOf(a);
	        const bIndex = customOrder.indexOf(b);
	        if (aIndex >= 0 && bIndex >= 0 && aIndex !== bIndex) return aIndex - bIndex;
	        if (aIndex >= 0) return -1;
	        if (bIndex >= 0) return 1;
	      }
	      if (group.key === "rarity") {
	        const aMatch = a.match(/^(\d+)/);
        const bMatch = b.match(/^(\d+)/);
        const aValue = aMatch ? Number(aMatch[1]) : -Infinity;
        const bValue = bMatch ? Number(bMatch[1]) : -Infinity;
        if (aValue !== bValue) return bValue - aValue;
      }
      if (group.key === "element" && kind !== "characters") {
        if (a === "Non") return -1;
        if (b === "Non") return 1;
      }
      return a.localeCompare(b);
    });
    return {
      ...group,
      options: sortedOptions,
    };
  });
}

export function getEntityByKindAndId(kind: ArchiveKind, id: string): ArchiveEntity | null {
  const entities = getRawEntities(kind);

  if (kind === "characters") {
    return entities.find((entity) => {
      const char = entity as Character;
      return char.internalName.toLowerCase() === id.toLowerCase() || String(char.id) === id;
    }) ?? null;
  }

  if (kind === "weapons" || kind === "geniemons") {
    return entities.find((entity) => {
      const internalName = (entity as Weapon | Geniemon).internalName;
      return String(entity.id) === id || internalName?.toLowerCase() === id.toLowerCase();
    }) ?? null;
  }

  return entities.find((entity) => String(entity.id) === id) ?? null;
}

export function getEntityId(kind: ArchiveKind, entity: ArchiveEntity): string {
  if (kind === "characters") {
    return (entity as Character).internalName.toLowerCase();
  }
  return String(entity.id);
}

function getRawEntities(kind: ArchiveKind): ArchiveEntity[] {
  switch (kind) {
    case "characters":
      return CHARACTERS;
    case "weapons":
      return WEAPONS;
    case "geniemons":
      return GENIEMONS;
    case "wedges":
      return WEDGES;
    case "items":
      return ITEMS;
    default:
      return [];
  }
}

function toListEntry(kind: ArchiveKind, entity: ArchiveEntity): ArchiveListEntry {
  if (kind === "characters") {
    const character = entity as Character;
    const roles = Array.isArray(character.roles) ? character.roles : [character.roles];
    return {
      id: character.internalName.toLowerCase(),
      dataId: String(character.id),
      kind,
      title: character.internalName,
      subtitle: roles.join(" / "),
      icon: character.images.icon,
      head: character.images.head,
      characterSkins: character.skins,
      roles: roles.map(String),
      element: character.element,
      release: {
        released: character.released,
        releaseDate: character.releaseDate,
      },
      tags: {
        element: character.element,
        role: roles.map(String),
        playStyle: character.bestPlayStyle,
        preferredMelee: getPreferredMeleeFilterValues(character.preferredMelee),
        preferredRanged: getPreferredRangedFilterValues(character.preferredRanged),
        internalName: character.internalName,
      },
    };
  }

  if (kind === "weapons") {
    const weapon = entity as Weapon;
    const weaponKind = weapon.weaponKind ?? "Standard";
    return {
      id: String(weapon.id),
      dataId: String(weapon.id),
      kind,
      title: weapon.name === "name" ? String(weapon.id) : (typeof weapon.name === "string" ? weapon.name : String(weapon.id)),
      subtitle: `${weapon.category} / ${weapon.type} / ${weapon.attackType}${weaponKind === "Consonance" ? " / Consonance" : ""}`,
      icon: weapon.icon,
      element: weapon.element,
      release: {
        released: weapon.released,
        releaseDate: weapon.releaseDate,
      },
      tags: {
        element: weapon.element,
        weaponKind,
        category: weapon.category,
        meleeType: weapon.category === "Melee" ? weapon.type : undefined,
        rangedType: weapon.category === "Ranged" ? weapon.type : undefined,
        attackType: weapon.attackType,
        internalName: weapon.internalName,
      },
    };
  }


  if (kind === "geniemons") {
    const pet = entity as Geniemon;
    const variants = getGeniemonVariants(pet);
    return {
      id: String(pet.id),
      dataId: String(pet.id),
      kind,
      title: typeof pet.name === "string" ? pet.name : String(pet.id),
      subtitle: pet.category,
      icon: variants[0]?.icon ?? "",
      imageVariants: variants,
      defaultImageVariantId: variants[0]?.id,
      element: pet.element,
      rarity: pet.rarity,
      release: {
        released: pet.released,
        releaseDate: pet.releaseDate,
      },
      tags: {
        element: pet.element,
        category: pet.category,
        rarity: String(pet.rarity),
        internalName: pet.internalName,
      },
    };
  }

	  if (kind === "wedges") {
		    const wedge = entity as DemonWedge;
			const subtitle = wedge.trackType || `${wedge.rarity} Star Wedge`;
			const primaryElement = wedge.suitability.elements?.[0];
		    return {
		      id: String(wedge.id),
		      dataId: String(wedge.id),
		      kind,
		      title: getLocalizedWedgeName(undefined, wedge),
		      typeKey: wedge.typeKey,
		      subtitle,
			      icon: wedge.icon,
			      trackType: wedge.trackType,
		      modType: wedge.suitability.modType,
		      element: primaryElement,
		      rarity: wedge.rarity,
	      release: {
	        released: wedge.released,
        releaseDate: wedge.releaseDate,
      },
		      tags: {
		        trackType: wedge.trackType,
		        modType: wedge.suitability.modType,
		        wedgeCategory: wedge.category,
		        suitabilityType: wedge.suitability.type,
	        suitabilityElements: wedge.suitability.elements?.map((element) => String(element)),
	        rarity: String(wedge.rarity),
      },
    };
  }

  const item = entity as Item;
  return {
    id: String(item.id),
    dataId: String(item.id),
    kind,
    title: typeof item.name === "string" ? item.name : String(item.id),
    subtitle: item.type ? `${item.category} / ${item.type}` : item.category,
    icon: item.icon,
    rarity: item.rarity,
    tags: {
      category: item.category,
      type: item.type,
      rarity: String(item.rarity),
    },
  };
}
