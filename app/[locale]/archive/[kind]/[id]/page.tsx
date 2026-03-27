import { notFound, redirect } from "next/navigation";
import { WEAPONS } from "@/data";
import { CharacterDetailClient } from "@/components/codex/details/CharacterDetailClient";
import { WeaponDetailClient } from "@/components/codex/details/WeaponDetailClient";
import { GeniemonDetail, ItemDetail, WedgeDetail } from "@/components/codex/details/SimpleEntityDetail";
import { ARCHIVE_KINDS, getArchiveEntries, getEntityByKindAndId, isArchiveKind } from "@/lib/archive";
import { getCanonicalCharacterSkinId } from "@/lib/characters";
import { getCanonicalGeniemonVariantId } from "@/lib/geniemons";
import { getCharacterLocaleEntry, getDictionary, getLocaleParams, isLocale } from "@/lib/i18n";
import { Character, DemonWedge, Geniemon, Item, Weapon } from "@/types";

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

  if (kind === "geniemons") {
    const normalizedVariant = typeof variant === "string" && variant.trim() ? variant : null;
    const canonicalVariantId = getCanonicalGeniemonVariantId(entity as Geniemon, normalizedVariant);
    if (canonicalVariantId !== normalizedVariant) {
      const query = canonicalVariantId ? `?variant=${encodeURIComponent(canonicalVariantId)}` : "";
      redirect(`/${locale}/archive/${kind}/${id}${query}`);
    }
  }

  if (kind === "characters") {
    const normalizedSkin = typeof skin === "string" && skin.trim() ? skin : null;
    const canonicalSkinId = getCanonicalCharacterSkinId(entity as Character, normalizedSkin);
    if (canonicalSkinId !== normalizedSkin) {
      const query = canonicalSkinId ? `?skin=${encodeURIComponent(canonicalSkinId)}` : "";
      redirect(`/${locale}/archive/${kind}/${id}${query}`);
    }
  }

  let dictionary = {};

  if (kind === "characters") {
    const char = entity as Character;
    dictionary = await getDictionary(locale, "characters", char.id);
  } else if (kind === "weapons") {
    const weapon = entity as Weapon;
    const baseDictionary = await getDictionary(locale, "characters");
    const linkedCharacter = weapon.ownerCharacterId
      ? await getCharacterLocaleEntry(locale, weapon.ownerCharacterId)
      : {};
    dictionary = {
      ...baseDictionary,
      linkedCharacter,
    };
  } else if (kind === "wedges") {
    dictionary = await getDictionary(locale, "wedges");
  } else if (kind === "geniemons") {
    dictionary = await getDictionary(locale, "pets");
  } else if (kind === "items") {
    dictionary = await getDictionary(locale, "items");
  }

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
          initialSkinId={typeof skin === "string" ? skin : null}
        />
      ) : null}
      {kind === "weapons" ? <WeaponDetailClient weapon={entity as Weapon} dictionary={dictionary} /> : null}
      {kind === "geniemons" ? <GeniemonDetail entity={entity as Geniemon} dictionary={dictionary} initialVariantId={variant} /> : null}
      {kind === "wedges" ? <WedgeDetail key={`wedge-${entity.id}`} entity={entity as DemonWedge} dictionary={dictionary} /> : null}
      {kind === "items" ? <ItemDetail entity={entity as Item} dictionary={dictionary} /> : null}
    </div>
  );
}
