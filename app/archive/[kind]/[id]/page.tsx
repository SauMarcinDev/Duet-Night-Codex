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
  searchParams: Promise<{ variant?: string }>;
}>) {
  const { kind, id } = await params;
  const { variant } = await searchParams;
  if (!isArchiveKind(kind)) {
    notFound();
  }

  const entity = getEntityByKindAndId(kind, id);
  if (!entity) {
    notFound();
  }

  const query = variant ? `?variant=${encodeURIComponent(variant)}` : "";
  return <LocaleRedirect targetPath={`/archive/${kind}/${id}${query}`} />;
}
