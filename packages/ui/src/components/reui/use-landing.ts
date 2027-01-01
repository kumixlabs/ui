"use client";

import { useMemo, useState } from "react";
import type { DropAnimation, UniqueIdentifier } from "@dnd-kit/core";

// Keep the source styled until the overlay finishes its drop animation.
export function useLanding() {
  const [landingId, setLandingId] = useState<UniqueIdentifier | null>(null);
  const dropAnimation = useMemo<DropAnimation>(
    () => ({
      sideEffects: ({ active }) => {
        setLandingId(active.id);
        return () => setLandingId((id) => (id === active.id ? null : id));
      },
    }),
    [],
  );
  return { landingId, dropAnimation };
}
