"use client";

import dynamic from "next/dynamic";
import { ArchiveKind, ArchiveListEntry, FilterGroup } from "@/lib/archive";
import { PersistedArchiveState } from "@/lib/codex-persistence";
import { ArchiveGridClient } from "@/components/codex/ArchiveGridClient";
import { ArchiveGridSkeleton } from "@/components/codex/ArchiveGridSkeleton";

type Dictionary = Record<string, unknown>;

const ClientOnlyWedgeGrid = dynamic(
  () => import("@/components/codex/ArchiveGridClient").then((module) => module.ArchiveGridClient),
  {
    ssr: false,
    loading: () => <ArchiveGridSkeleton kind="wedges" />,
  }
);

const ClientOnlyItemGrid = dynamic(
  () => import("@/components/codex/ArchiveGridClient").then((module) => module.ArchiveGridClient),
  {
    ssr: false,
    loading: () => <ArchiveGridSkeleton kind="items" />,
  }
);

export function ArchiveGridSlot({
  kind,
  entries,
  filterGroups,
  dictionary,
  initialState,
}: {
  kind: ArchiveKind;
  entries: ArchiveListEntry[];
  filterGroups: FilterGroup[];
  dictionary?: Dictionary;
  initialState?: PersistedArchiveState;
}) {
  if (kind === "wedges" || kind === "items") {
    const ClientOnlyGrid = kind === "wedges" ? ClientOnlyWedgeGrid : ClientOnlyItemGrid;
    return (
      <ClientOnlyGrid
        key={`client-only-${kind}`}
        kind={kind}
        entries={entries}
        filterGroups={filterGroups}
        dictionary={dictionary}
        initialState={initialState}
      />
    );
  }

  return (
    <ArchiveGridClient
      key={`ssr-${kind}`}
      kind={kind}
      entries={entries}
      filterGroups={filterGroups}
      dictionary={dictionary}
      initialState={initialState}
    />
  );
}

export function ArchiveGridSlotSkeleton({ kind }: { kind: ArchiveKind }) {
  return <ArchiveGridSkeleton kind={kind} />;
}
