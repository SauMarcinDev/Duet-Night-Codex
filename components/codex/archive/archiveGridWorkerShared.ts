import { ArchiveKind, FilterGroup } from "@/lib/archive";
import { FilterState, SortDirection, SortKey } from "@/lib/codex-persistence";

export type ArchiveWorkerPreparedEntry = {
  index: number;
  id: string;
  dataId?: string;
  displayName: string;
  internalName: string;
  searchText: string;
  sortTagValues: Record<string, string>;
  releaseIsReleased: boolean;
  filterValues: Record<string, string[]>;
};

export type ArchiveGridWorkerInitMessage = {
  type: "init";
  kind: ArchiveKind;
  filterGroups: FilterGroup[];
  entries: ArchiveWorkerPreparedEntry[];
};

export type ArchiveGridWorkerComputeMessage = {
  type: "compute";
  requestId: number;
  datasetVersion: string;
  search: string;
  filterState: FilterState;
  showUnreleasedContent: boolean;
  sortKey: SortKey;
  sortDirection: SortDirection;
};

export type ArchiveGridWorkerMessage = ArchiveGridWorkerInitMessage | ArchiveGridWorkerComputeMessage;

export type ArchiveGridWorkerResult = {
  requestId: number;
  datasetVersion: string;
  sortedIndexes: number[];
  filterAvailability: Record<string, Record<string, boolean>>;
};
