"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import paper from "./agreement.module.css";

const universityTrails = {
  name: "University Trails",
  location: "Ann Arbor, MI",
  alias: "universitytrails",
  screen: "intro.main",
  sharePath: "v3/@universitytrails",
  preview: "/proposals/highmark/red-road-commons/university-trails-host",
};

const sampleTours = [
  {
    name: "Astoria",
    location: "Denton, TX",
    alias: "astoria",
    screen: "intro.astoria",
    sharePath: "@astoria",
    preview: "/proposals/highmark/red-road-commons/astoria-host",
  },
  {
    name: "GrandMarc",
    location: "Riverside, CA",
    alias: "grandmarcuv",
    screen: "intro.main",
    sharePath: "v3/@grandmarcuv",
    preview: "/proposals/highmark/red-road-commons/grandmarc-host",
  },
  {
    name: "Nine East 33rd",
    location: "Baltimore, MD",
    alias: "nineeast33rd",
    screen: "intro.main",
    sharePath: "v3/@nineeast33rd",
    preview: "/proposals/highmark/red-road-commons/nine-east-33rd-host",
  },
  universityTrails,
];

function miniTourUrl(tour: typeof sampleTours[number]) {
  const params = new URLSearchParams({
    uuid: "@" + tour.alias,
    screen: tour.screen,
    widgetType: "mini-dynamic",
    inline: "true",
    startOpen: "true",
    instructions: "false",
  });
  return "https://maximize.tour.video/?" + params;
}

export function UniversityTrailsSamples({ actorFee }: { actorFee: string }) {
  const [screen, setScreen] = useState<string | null>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const samples = [
    { screen: "floor_plans.main", label: "Floor-plan tour without an actor" },
    { screen: universityTrails.screen, label: `Welcome tour with an actor (+${actorFee})` },
  ];
  const selected = samples.find(sample => sample.screen === screen);

  return <div className={paper.productionSamples}>
    <strong>Compare University Trails samples</strong>
    <div className={paper.linkGroup}>
      {samples.map(sample => <a key={sample.screen}
        href={`https://tour.video/${universityTrails.sharePath}?screen=${sample.screen}`}
        aria-controls="university-trails-sample" aria-expanded={screen === sample.screen}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          trigger.current = event.currentTarget;
          setScreen(sample.screen);
        }}>{sample.label}</a>)}
    </div>
    <div id="university-trails-sample">
      {selected && <div className={paper.player}>
        <header><strong>{selected.label}</strong><button type="button" onClick={() => {
          setScreen(null);
          trigger.current?.focus();
        }}>Close sample</button></header>
        <iframe key={selected.screen} title={`University Trails · ${selected.label}`}
          src={miniTourUrl({ ...universityTrails, screen: selected.screen })}
          allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      </div>}
    </div>
  </div>;
}

export function TourPlayer() {
  const [active, setActive] = useState<number | null>(null);
  const [showMotion, setShowMotion] = useState(false);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  const rail = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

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
        <li key={tour.alias}>
          {active === index ? (
            <div className={paper.player} role="region" aria-label={tour.name + " mini tour"}>
              <header>
                <strong>{tour.name}</strong>
                <button type="button" ref={closeButton} aria-label={"Close " + tour.name + " tour"} onClick={() => {
                  setActive(null);
                  requestAnimationFrame(() => controls.current[index]?.focus({ preventScroll: true }));
                }}>Close</button>
              </header>
              <iframe src={miniTourUrl(tour)} title={tour.name + " interactive video tour"}
                allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
              <a href={"https://tour.video/" + tour.sharePath + "?startScreen=" + tour.screen} target="_blank" rel="noreferrer">Open full tour ↗</a>
            </div>
          ) : (
            <button type="button" aria-label={`Play ${tour.name} tour`} className={paper.tourButton}
              ref={el => { controls.current[index] = el; }}
              onClick={() => {
                setActive(index);
                requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }));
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
          )}
        </li>
      ))}
    </ul>
  </section>;
}
