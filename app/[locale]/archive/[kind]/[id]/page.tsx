import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CharacterDetailClient } from "@/components/codex/details/CharacterDetailClient";
import { GeniemonDetail, ItemDetail, WedgeDetail } from "@/components/codex/details/SimpleEntityDetail";
import { WeaponDetailClient } from "@/components/codex/details/WeaponDetailClient";
import { WEAPONS } from "@/data";
import { ARCHIVE_KINDS, getArchiveEntries, getEntityByKindAndId, isArchiveKind } from "@/lib/archive";
import {
  getLocalizedArchiveWeaponCategory,
  getLocalizedArchiveWeaponKind,
  getLocalizedArchiveWedgeCategory,
} from "@/lib/archiveLocalization";
import {
  getCanonicalCharacterSkinId,
  getCharacterSkinById,
  getCharacterSkinImages,
  getLocalizedCharacterRoleName,
  getLocalizedCharacterSkinDescription,
  getLocalizedCharacterSkinName,
} from "@/lib/characters";
import {
  getCanonicalGeniemonVariantId,
  getGeniemonVariantById,
  getGeniemonVariantLocaleId,
  getLocalizedGeniemonBaseName,
  getLocalizedGeniemonCategory,
  getLocalizedGeniemonLocation,
  getLocalizedGeniemonText,
  getLocalizedGeniemonVariantName,
} from "@/lib/geniemons";
import {
  getCharacterLocaleEntry,
  getDictionary,
  getLocaleParams,
  getNestedTranslation,
  isLocale,
  type Locale,
} from "@/lib/i18n";
import {
  getLocalizedItemCategory,
  getLocalizedItemDescription,
  getLocalizedItemName,
  getLocalizedItemType,
} from "@/lib/items";
import {
  createCodexPageMetadata,
  formatEntityMetadataTitle,
  toMetadataImageUrl,
} from "@/lib/metadata";
import { getCharacterImageBases, getGenericEntityImageBases } from "@/lib/media";
import { getLocalizedWeaponType } from "@/lib/weapons";
import {
  getLocalizedWedgeName,
  getLocalizedWedgeTrackName,
} from "@/lib/wedges";
import { Character, DemonWedge, Geniemon, Item, Weapon } from "@/types";

type ArchiveEntity = Character | Weapon | Geniemon | DemonWedge | Item;
type ArchiveDetailKind = (typeof ARCHIVE_KINDS)[number];
type ArchiveDetailDictionary = Record<string, unknown>;

export function generateStaticParams() {
  return getLocaleParams().flatMap(({ locale }) =>
    ARCHIVE_KINDS.flatMap((kind) =>
      getArchiveEntries(kind).map((entry) => ({
        locale,
        kind,
        id: entry.id,
      }))
    )
  );
}

function buildDetailPath(
  kind: ArchiveDetailKind,
  id: string,
  options: { variantId?: string | null; skinId?: string | null } = {}
): string {
  const searchParams = new URLSearchParams();
  if (options.variantId) searchParams.set("variant", options.variantId);
  if (options.skinId) searchParams.set("skin", options.skinId);
  const query = searchParams.toString();
  return `/archive/${kind}/${id}${query ? `?${query}` : ""}`;
}

async function loadDetailDictionary(
  locale: Locale,
  kind: ArchiveDetailKind,
  entity: ArchiveEntity
): Promise<ArchiveDetailDictionary> {
  if (kind === "characters") {
    return await getDictionary(locale, "characters", (entity as Character).id) as ArchiveDetailDictionary;
  }

  if (kind === "weapons") {
    const weapon = entity as Weapon;
    const baseDictionary = await getDictionary(locale, "characters") as ArchiveDetailDictionary;
    const linkedCharacter = weapon.ownerCharacterId
      ? await getCharacterLocaleEntry(locale, weapon.ownerCharacterId)
      : {};

    return {
      ...baseDictionary,
      linkedCharacter,
    };
  }

  if (kind === "wedges") {
    return await getDictionary(locale, "wedges") as ArchiveDetailDictionary;
  }

  if (kind === "geniemons") {
    return await getDictionary(locale, "pets") as ArchiveDetailDictionary;
  }

  if (kind === "items") {
    return await getDictionary(locale, "items") as ArchiveDetailDictionary;
  }

  return {};
}

function getCharacterPageMetadata(
  locale: Locale,
  character: Character,
  dictionary: ArchiveDetailDictionary,
  skinId?: string | null
) {
  const localizedName = getNestedTranslation(dictionary, "name", character.internalName) || character.internalName;
  const activeSkin = getCharacterSkinById(character, skinId);
  const localizedSkinName = activeSkin ? getLocalizedCharacterSkinName(dictionary, activeSkin) : null;
  const selectedImages = getCharacterSkinImages(character, activeSkin?.id);
  const titleBase = localizedSkinName ? `${localizedName} - ${localizedSkinName}` : localizedName;
  const roles = (Array.isArray(character.roles) ? character.roles : [character.roles])
    .map((role) => getLocalizedCharacterRoleName(dictionary, role))
    .join(" / ");
  const subtitle = getNestedTranslation(dictionary, "subtitle", roles) || roles;
  const skinDescription = activeSkin ? getLocalizedCharacterSkinDescription(dictionary, activeSkin) : null;

  return {
    title: formatEntityMetadataTitle(locale, titleBase, character.internalName),
    description: skinDescription || subtitle || `${localizedName} character page in Duet Night Codex.`,
    image: toMetadataImageUrl(getCharacterImageBases(character.internalName, selectedImages.splash)[0]),
    imageAlt: titleBase,
  };
}

function getWeaponPageMetadata(
  locale: Locale,
  weapon: Weapon,
  dictionary: ArchiveDetailDictionary
) {
  const fallbackName = weapon.internalName || `Weapon ${weapon.id}`;
  const nameKey = weapon.name === "name" ? `weapon.${weapon.id}.name` : String(weapon.name);
  const localizedName = getNestedTranslation(dictionary, nameKey, fallbackName) || fallbackName;
  const localizedType = getLocalizedWeaponType(dictionary, weapon.type) || weapon.type;
  const localizedCategory = getLocalizedArchiveWeaponCategory(dictionary, weapon.category);
  const localizedKind = weapon.weaponKind
    ? getLocalizedArchiveWeaponKind(dictionary, weapon.weaponKind)
    : "";
  const ownerName = weapon.ownerCharacterId
    ? getNestedTranslation(dictionary, "linkedCharacter.name", weapon.ownerInternalName || "")
    : "";
  const loreKey = weapon.name === "name" ? `weapon.${weapon.id}.description` : "";
  const weaponLore = loreKey ? (getNestedTranslation(dictionary, loreKey) || "") : "";
  const descriptor = [localizedKind, localizedCategory, localizedType].filter(Boolean).join(" / ");
  const imageBase = getGenericEntityImageBases("weapons", weapon.image)[0]
    || getGenericEntityImageBases("weapons", weapon.icon)[0];

  return {
    title: formatEntityMetadataTitle(locale, localizedName, weapon.internalName),
    description: weaponLore || [descriptor, ownerName].filter(Boolean).join(" · ") || `${localizedName} weapon page in Duet Night Codex.`,
    image: toMetadataImageUrl(imageBase),
    imageAlt: localizedName,
  };
}

function getGeniemonPageMetadata(
  locale: Locale,
  entity: Geniemon,
  dictionary: ArchiveDetailDictionary,
  variantId?: string | null
) {
  const selectedVariant = getGeniemonVariantById(entity, variantId);
  const localizedBaseName = getLocalizedGeniemonBaseName(dictionary, entity);
  const localizedName = entity.variants.length > 1
    ? getLocalizedGeniemonVariantName(dictionary, entity, selectedVariant)
    : localizedBaseName;
  const localizedCategory = getLocalizedGeniemonCategory(dictionary, entity.category);
  const localizedLocation = getLocalizedGeniemonLocation(dictionary, String(entity.location));
  const descriptionLocaleId = entity.variants.length > 1
    ? getGeniemonVariantLocaleId(entity.id, selectedVariant)
    : String(entity.id);
  const localizedDescription = getLocalizedGeniemonText(dictionary, descriptionLocaleId, "description");

  return {
    title: formatEntityMetadataTitle(locale, localizedName, entity.internalName),
    description: localizedDescription || [localizedCategory, localizedLocation].filter(Boolean).join(" · ") || `${localizedName} Geniemon page in Duet Night Codex.`,
    image: toMetadataImageUrl(getGenericEntityImageBases("geniemons", selectedVariant.icon)[0]),
    imageAlt: localizedName,
  };
}

function getWedgePageMetadata(
  locale: Locale,
  wedge: DemonWedge,
  dictionary: ArchiveDetailDictionary
) {
  const localizedName = getLocalizedWedgeName(dictionary, wedge);
  const localizedTrack = getLocalizedWedgeTrackName(dictionary, wedge.trackType, false) || "";
  const localizedCategory = getLocalizedArchiveWedgeCategory(dictionary, wedge.category);
  const effectDescription =
    typeof wedge.effect?.description === "string" && wedge.effect.description.includes(".")
      ? getNestedTranslation(dictionary, wedge.effect.description, "")
      : typeof wedge.effect?.description === "string"
        ? wedge.effect.description
        : "";

  return {
    title: formatEntityMetadataTitle(locale, localizedName),
    description: effectDescription || [localizedTrack, localizedCategory].filter(Boolean).join(" · ") || `${localizedName} wedge page in Duet Night Codex.`,
    image: toMetadataImageUrl(getGenericEntityImageBases("wedges", wedge.icon)[0]),
    imageAlt: localizedName,
  };
}

function getItemPageMetadata(
  locale: Locale,
  item: Item,
  dictionary: ArchiveDetailDictionary
) {
  const localizedName = getLocalizedItemName(dictionary, item);
  const localizedCategory = getLocalizedItemCategory(dictionary, item.category);
  const localizedType = item.type ? getLocalizedItemType(dictionary, item.type) : "";
  const localizedDescription = getLocalizedItemDescription(dictionary, item) || "";

  return {
    title: formatEntityMetadataTitle(locale, localizedName),
    description: localizedDescription || [localizedCategory, localizedType].filter(Boolean).join(" · ") || `${localizedName} item page in Duet Night Codex.`,
    image: toMetadataImageUrl(getGenericEntityImageBases("items", item.icon, { category: item.category, type: item.type })[0]),
    imageAlt: localizedName,
  };
}

export async function generateMetadata({
  params,
  searchParams,
}: Readonly<{
  params: Promise<{ locale: string; kind: string; id: string }>;
  searchParams: Promise<{ variant?: string; skin?: string }>;
}>): Promise<Metadata> {
  const { locale, kind, id } = await params;
  const { variant, skin } = await searchParams;

  if (!isLocale(locale) || !isArchiveKind(kind)) {
    return {};
  }

  const entity = getEntityByKindAndId(kind, id);
  if (!entity) {
    return {};
  }

  const canonicalVariantId = kind === "geniemons"
    ? getCanonicalGeniemonVariantId(entity as Geniemon, typeof variant === "string" ? variant : null)
    : null;
  const canonicalSkinId = kind === "characters"
    ? getCanonicalCharacterSkinId(entity as Character, typeof skin === "string" ? skin : null)
    : null;
  const dictionary = await loadDetailDictionary(locale, kind, entity);

  const metadataByKind = kind === "characters"
    ? getCharacterPageMetadata(locale, entity as Character, dictionary, canonicalSkinId)
    : kind === "weapons"
      ? getWeaponPageMetadata(locale, entity as Weapon, dictionary)
      : kind === "geniemons"
        ? getGeniemonPageMetadata(locale, entity as Geniemon, dictionary, canonicalVariantId)
        : kind === "wedges"
          ? getWedgePageMetadata(locale, entity as DemonWedge, dictionary)
          : getItemPageMetadata(locale, entity as Item, dictionary);

  return createCodexPageMetadata({
    locale,
    path: buildDetailPath(kind, id, {
      variantId: canonicalVariantId,
      skinId: canonicalSkinId,
    }),
    title: metadataByKind.title,
    description: metadataByKind.description,
    image: metadataByKind.image,
    imageAlt: metadataByKind.imageAlt,
    type: "article",
  });
}

export default async function ArchiveEntityDetailPage({
  params,
  searchParams,
}: Readonly<{
  params: Promise<{ locale: string; kind: string; id: string }>;
  searchParams: Promise<{ variant?: string; skin?: string }>;
}>) {
  const { locale, kind, id } = await params;
  const { variant, skin } = await searchParams;
  if (!isLocale(locale) || !isArchiveKind(kind)) {
    notFound();
  }

  const entity = getEntityByKindAndId(kind, id);
  if (!entity) {
    notFound();
  }

  const canonicalVariantId = kind === "geniemons"
    ? getCanonicalGeniemonVariantId(entity as Geniemon, typeof variant === "string" ? variant : null)
    : null;
  const canonicalSkinId = kind === "characters"
    ? getCanonicalCharacterSkinId(entity as Character, typeof skin === "string" ? skin : null)
    : null;

  if (kind === "geniemons" && canonicalVariantId !== (typeof variant === "string" && variant.trim() ? variant : null)) {
    redirect(`/${locale}${buildDetailPath(kind, id, { variantId: canonicalVariantId })}`);
  }

  if (kind === "characters" && canonicalSkinId !== (typeof skin === "string" && skin.trim() ? skin : null)) {
    redirect(`/${locale}${buildDetailPath(kind, id, { skinId: canonicalSkinId })}`);
  }

  const dictionary = await loadDetailDictionary(locale, kind, entity);

  return (
    <div className="-mx-4 w-auto sm:mx-0 sm:w-full">
      {kind === "characters" ? (
        <CharacterDetailClient
          character={entity as Character}
          consonanceWeapon={
            (entity as Character).consonanceWeapon
              ? (WEAPONS.find((weapon) => weapon.id === (entity as Character).consonanceWeapon?.weaponId) ?? null)
              : null
          }
          dictionary={dictionary}
          initialSkinId={canonicalSkinId}
        />
      ) : null}
      {kind === "weapons" ? <WeaponDetailClient weapon={entity as Weapon} dictionary={dictionary} /> : null}
      {kind === "geniemons" ? <GeniemonDetail entity={entity as Geniemon} dictionary={dictionary} initialVariantId={canonicalVariantId ?? undefined} /> : null}
      {kind === "wedges" ? <WedgeDetail key={`wedge-${entity.id}`} entity={entity as DemonWedge} dictionary={dictionary} /> : null}
      {kind === "items" ? <ItemDetail entity={entity as Item} dictionary={dictionary} /> : null}
    </div>
  );
}
