import { notFound } from "next/navigation";
import { LocaleRedirect } from "@/components/codex/locale/LocaleRedirect";
import { ARCHIVE_KINDS, isArchiveKind } from "@/lib/archive";

export function generateStaticParams() {
  return ARCHIVE_KINDS.map((kind) => ({ kind }));
}

export default async function ArchiveKindPage({
  params,
}: Readonly<{ params: Promise<{ kind: string }> }>) {
  const { kind } = await params;
  if (!isArchiveKind(kind)) {
    notFound();
  }

  return <LocaleRedirect targetPath={`/archive/${kind}`} />;
}
