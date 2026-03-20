import { notFound } from "next/navigation";
import { ArchiveGridClient } from "@/components/codex/ArchiveGridClient";
import { CHARACTERS } from "@/data";
import { ARCHIVE_KINDS, getArchiveEntries, getFilterGroups, isArchiveKind } from "@/lib/archive";
import { getCharacterLocaleEntry, getDictionary, getLocaleParams, isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return getLocaleParams().flatMap(({ locale }) =>
    ARCHIVE_KINDS.map((kind) => ({ locale, kind }))
  );
}

export default async function ArchiveKindPage({
  params,
}: Readonly<{ params: Promise<{ locale: string; kind: string }> }>) {
  const { locale, kind } = await params;
  if (!isLocale(locale) || !isArchiveKind(kind)) {
    notFound();
  }

  const entries = getArchiveEntries(kind);
  const filterGroups = getFilterGroups(kind, entries);
  const dictionary =
    kind === "geniemons"
      ? await getDictionary(locale, "pets")
      : kind === "characters"
        ? await (async () => {
            const basePromise = getDictionary(locale, "characters");
            const charactersPromise = Promise.all(
              CHARACTERS.map(async (character) => {
                const characterDictionary = await getCharacterLocaleEntry(locale, character.id) as {
                  name?: string;
                  subtitle?: string;
                };
                return [
                  String(character.id),
                  {
                    name: characterDictionary.name || character.internalName,
                    subtitle: characterDictionary.subtitle || "",
                  },
                ];
              })
            );

            return Promise.all([basePromise, charactersPromise]).then(([baseDictionary, localizedCharacters]) => ({
              ...(baseDictionary as Record<string, unknown>),
              characters: Object.fromEntries(localizedCharacters),
            }));
          })()
        : kind === "wedges"
          ? await getDictionary(locale, "wedges")
        : kind === "items"
          ? await getDictionary(locale, "items")
        : kind === "weapons"
          ? await getDictionary(locale, "characters")
          : {};

  return <ArchiveGridClient key={`${locale}-${kind}`} kind={kind} entries={entries} filterGroups={filterGroups} dictionary={dictionary} />;
}
