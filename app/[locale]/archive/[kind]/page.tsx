import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArchiveGridSlot } from "@/components/codex/ArchiveGridSlot";
import { CHARACTERS } from "@/data";
import { ARCHIVE_KINDS, getArchiveEntries, getFilterGroups, isArchiveKind } from "@/lib/archive";
import { getCharacterLocaleEntry, getDictionary, getLocaleParams, getNestedTranslation, isLocale } from "@/lib/i18n";
import { createCodexPageMetadata } from "@/lib/metadata";

const ARCHIVE_DESCRIPTION_KEYS: Record<string, string> = {
  characters: "ui.home.quickLinks.descriptions.characters",
  weapons: "ui.home.quickLinks.descriptions.weapons",
  geniemons: "ui.home.quickLinks.descriptions.geniemons",
  wedges: "ui.home.quickLinks.descriptions.wedges",
  items: "ui.home.quickLinks.descriptions.items",
};

export function generateStaticParams() {
  return getLocaleParams().flatMap(({ locale }) =>
    ARCHIVE_KINDS.map((kind) => ({ locale, kind }))
  );
}

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<{ locale: string; kind: string }> }>): Promise<Metadata> {
  const { locale, kind } = await params;
  if (!isLocale(locale) || !isArchiveKind(kind)) {
    return {};
  }

  const uiDictionary = { ui: await getDictionary(locale, "ui") as Record<string, unknown> };
  const title = getNestedTranslation(uiDictionary, `ui.navigation.links.${kind}`, kind) || kind;
  const description = getNestedTranslation(
    uiDictionary,
    ARCHIVE_DESCRIPTION_KEYS[kind],
    `Browse ${title.toLowerCase()} in Duet Night Codex.`
  );

  return createCodexPageMetadata({
    locale,
    title,
    description,
    path: `/archive/${kind}`,
  });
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

  return <ArchiveGridSlot key={`${locale}-${kind}`} kind={kind} entries={entries} filterGroups={filterGroups} dictionary={dictionary} />;
}
