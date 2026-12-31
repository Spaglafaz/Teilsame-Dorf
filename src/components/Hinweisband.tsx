"use client";

import { useState } from "react";
import { hinweisband } from "@/inhalte/daten";

/** So oft steht der Text in einer Hälfte der Laufschrift – genug, damit auch breite Bildschirme gefüllt sind. */
const WIEDERHOLUNGEN = 8;

/**
 * Laufschrift zuoberst im Kopf (z. B. «Website im Aufbau»). Text in daten.ts, leer ⇒ kein Band.
 * Zwei gleiche Hälften laufen um genau eine Hälfte nach links – so ist der Übergang nahtlos.
 * Hält bei Mausberührung und per Knopf an; bei «Bewegung reduzieren» steht der Text still in der Mitte.
 */
export default function Hinweisband() {
  const [angehalten, setAngehalten] = useState(false);
  if (!hinweisband) return null;

  return (
    <div className={`hinweisband${angehalten ? " ist-angehalten" : ""}`} role="note">
      <p className="sr-only">{hinweisband}</p>
      <div className="hinweisband__fenster" aria-hidden="true">
        <div className="hinweisband__lauf">
          {Array.from({ length: WIEDERHOLUNGEN * 2 }, (_, i) => <span key={i}>{hinweisband}</span>)}
        </div>
      </div>
      <button type="button" className="hinweisband__knopf" aria-label={angehalten ? "Laufschrift fortsetzen" : "Laufschrift anhalten"} onClick={() => setAngehalten(!angehalten)}>
        <svg viewBox="0 0 10 10" aria-hidden="true">
          {angehalten ? <path d="M2.5 1 9 5l-6.5 4z" /> : <path d="M2 1h2v8H2zM6 1h2v8H6z" />}
        </svg>
      </button>
    </div>
  );
}
