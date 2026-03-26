"use client";

import { useEffect, useState } from "react";

export function useHydratedFlag(): boolean {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  return hasHydrated;
}
