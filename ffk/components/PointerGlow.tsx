"use client";

import { useEffect } from "react";

export default function PointerGlow() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const card = target.closest(
        '.glass, .ffk-card, div[class*="rounded-"][class*="border"], section[class*="rounded-"][class*="border"], article[class*="rounded-"][class*="border"], aside[class*="rounded-"][class*="border"]'
      ) as HTMLElement | null;

      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--ffk-mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--ffk-mouse-y", `${event.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
