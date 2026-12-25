"use client";

import { useEffect } from "react";

/** Tells the stylesheet where the pointer is, from -1 to 1 on each axis, so drawn eyes can look at it. */
export function PointerEyes() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement.style;
    const look = (e: PointerEvent) => {
      root.setProperty("--look-x", ((e.clientX / innerWidth) * 2 - 1).toFixed(2));
      root.setProperty("--look-y", ((e.clientY / innerHeight) * 2 - 1).toFixed(2));
    };
    addEventListener("pointermove", look, { passive: true });
    addEventListener("pointerdown", look, { passive: true });
    return () => {
      removeEventListener("pointermove", look);
      removeEventListener("pointerdown", look);
    };
  }, []);
  return null;
}
