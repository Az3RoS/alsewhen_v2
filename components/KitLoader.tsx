"use client";

import { useEffect } from "react";

// The kit's scripts decorate the DOM, so they load after React has hydrated it.
export function KitLoader({ base }: { base: string }) {
  useEffect(() => {
    for (const src of ["system.js", "motion/motion.js", "layout/layout.js"]) {
      const s = document.createElement("script");
      s.type = "module";
      s.src = `${base}/${src}`;
      document.body.appendChild(s);
    }
  }, [base]);
  return null;
}
