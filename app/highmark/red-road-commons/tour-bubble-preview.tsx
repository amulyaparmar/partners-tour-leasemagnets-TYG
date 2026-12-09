"use client";

import Image from "next/image";
import { useState } from "react";
import paper from "./agreement.module.css";

export function TourBubblePreview() {
  const [mode, setMode] = useState<"closed" | "preview" | "pinned">("closed");
  const showPreview = () => setMode(current => current === "pinned" ? current : "preview");

  return (
    <div className={paper.bubblePreview}
      onPointerLeave={() => setMode(current => current === "preview" ? "closed" : current)}
    >
      <button type="button" aria-expanded={mode !== "closed"} aria-controls="tour-bubble-image"
        onPointerEnter={event => { if (event.pointerType === "mouse") showPreview(); }}
        onFocus={event => { if (event.currentTarget.matches(":focus-visible")) showPreview(); }}
        onBlur={() => setMode("closed")}
        onKeyDown={event => { if (event.key === "Escape") setMode("closed"); }}
        onClick={() => setMode(current => current === "pinned" ? "closed" : "pinned")}
      >
        Preview the “Tour Today” leasing bubble
      </button>
      <div id="tour-bubble-image" hidden={mode === "closed"}>
        <Image unoptimized src="/proposals/highmark/red-road-commons/university-trails-tour-today.jpg"
          width={1392} height={991}
          alt="University Trails homepage with a blue arrow pointing to the Tour Today video bubble in the lower-left corner."
        />
      </div>
    </div>
  );
}
