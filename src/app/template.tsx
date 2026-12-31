"use client";

import { usePathname } from "next/navigation";
import Animationen from "@/components/Animationen";

/**
 * Eintritts-Animationen bei jedem Seitenwechsel.
 * Next.js hängt template.tsx nur neu ein, wenn sich der erste Pfadteil ändert – nicht beim Wechsel innerhalb
 * von /bereiche/ oder /ueber-uns/. Ohne key blieben die Inhalte dort unsichtbar (Startzustand opacity: 0).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <Animationen key={usePathname()}>{children}</Animationen>;
}
