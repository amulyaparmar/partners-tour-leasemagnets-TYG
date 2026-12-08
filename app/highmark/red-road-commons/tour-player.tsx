"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import paper from "./agreement.module.css";

const sampleTours = [
  {
    name: "Astoria",
    location: "Denton, TX",
    url: "https://tour.video/@astoria?startScreen=intro.astoria",
    preview: "/proposals/highmark/red-road-commons/astoria-host",
  },
  {
    name: "GrandMarc",
    location: "Riverside, CA",
    url: "https://tour.video/v3/@grandmarcuv?startScreen=intro.main",
    preview: "/proposals/highmark/red-road-commons/grandmarc-host",
  },
  {
    name: "Nine East 33rd",
    location: "Baltimore, MD",
    url: "https://tour.video/v3/@nineeast33rd?startScreen=intro.main",
    preview: "/proposals/highmark/red-road-commons/nine-east-33rd-host",
  },
  {
    name: "University Trails",
    location: "Ann Arbor, MI",
    url: "https://tour.video/v3/@universitytrails?startScreen=intro.main",
    preview: "/proposals/highmark/red-road-commons/university-trails-host",
  },
];

export function TourPlayer() {
  const [active, setActive] = useState<number | null>(null);
  const [showMotion, setShowMotion] = useState(false);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  const rail = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const selected = active === null ? null : sampleTours[active];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setShowMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const list = rail.current;
    if (!list) return;
    function update() {
      if (!list) return;
      setAtStart(list.scrollLeft <= 1);
      setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
    }
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function scrollTours(direction: number) {
    const list = rail.current;
    if (!list || list.children.length < 2) return;
    const step = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
    list.scrollBy({ left: direction * step, behavior: showMotion ? "smooth" : "instant" });
  }

  return <section id="sample-tours" aria-labelledby="sample-tours-title" className="scroll-mt-5 print:hidden">
    <div className={paper.galleryHeading}>
      <h2 id="sample-tours-title" className="text-3xl font-semibold tracking-tight">Sample guided tours</h2>
      <div className={paper.galleryControls}>
        <button type="button" aria-controls="tour-covers" aria-label="Scroll tours left" disabled={atStart} onClick={() => scrollTours(-1)}>←</button>
        <button type="button" aria-controls="tour-covers" aria-label="Scroll tours right" disabled={atEnd} onClick={() => scrollTours(1)}>→</button>
      </div>
    </div>
    <ul ref={rail} id="tour-covers" className={paper.tourRail}>
      {sampleTours.map((tour, index) => (
        <li key={tour.url}>
          <button type="button" aria-label={`Play ${tour.name} tour`} aria-pressed={active === index}
            aria-controls="tour-player" className={paper.tourButton}
            ref={el => { controls.current[index] = el; }}
            onClick={() => {
              setActive(index);
              requestAnimationFrame(() => player.current?.focus());
            }}>
            <span className="relative block aspect-video overflow-hidden rounded-xl bg-neutral-100">
              <Image src={tour.preview + ".jpg"} fill sizes="(min-width: 640px) 30vw, 90vw" alt="" className="object-cover" />
              {showMotion && <video src={tour.preview + ".mp4"} poster={tour.preview + ".jpg"}
                autoPlay loop muted playsInline aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
              <span className={paper.play} aria-hidden="true">▶ Play tour</span>
            </span>
            <strong>{tour.name}</strong><small>{tour.location}</small>
          </button>
        </li>
      ))}
    </ul>
    <div id="tour-player" ref={player} tabIndex={-1} hidden={!selected} aria-label={selected?.name} role="region">
      {selected && <div className={paper.player}>
        <header>
          <strong>{selected.name}</strong>
          <a href={selected.url} target="_blank" rel="noreferrer">Open in new tab ↗</a>
          <button type="button" onClick={() => {
            if (active !== null) controls.current[active]?.focus();
            setActive(null);
          }}>Close</button>
        </header>
        <iframe key={selected.url} src={selected.url} title={`${selected.name} interactive video tour`}
          allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      </div>}
    </div>
  </section>;
}
