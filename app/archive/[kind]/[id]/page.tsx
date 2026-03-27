import { notFound } from "next/navigation";
import { LocaleRedirect } from "@/components/codex/locale/LocaleRedirect";
import { ARCHIVE_KINDS, getArchiveEntries, getEntityByKindAndId, isArchiveKind } from "@/lib/archive";

export function generateStaticParams() {
  return ARCHIVE_KINDS.flatMap((kind) =>
    getArchiveEntries(kind).map((entry) => ({
      kind,
      id: entry.id,
    }))
  );
}

export default async function ArchiveEntityDetailPage({
  params,
  searchParams,
}: Readonly<{
  params: Promise<{ kind: string; id: string }>;
  searchParams: Promise<{ variant?: string; skin?: string }>;
}>) {
  const { kind, id } = await params;
  const { variant, skin } = await searchParams;
  if (!isArchiveKind(kind)) {
    notFound();
  }

  const entity = getEntityByKindAndId(kind, id);
  if (!entity) {
    notFound();
  }

  const paramsString = new URLSearchParams();
  if (variant) paramsString.set("variant", variant);
  if (skin) paramsString.set("skin", skin);
  const query = paramsString.toString();
  return <LocaleRedirect targetPath={`/archive/${kind}/${id}${query ? `?${query}` : ""}`} />;
}
