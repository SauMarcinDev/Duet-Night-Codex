"use client";

import { useSyncExternalStore } from "react";

export function useHydratedFlag(): boolean {
  return useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  );
}
