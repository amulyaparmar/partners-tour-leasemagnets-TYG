import type { Metadata } from "next";
import Image from "next/image";
import { TourPlayer } from "./tour-player";
import { MarketingStrategy } from "./marketing-strategy";
import { ScopeApproval } from "./scope-approval";
import paper from "./agreement.module.css";
import styles from "../../forum/launch-video/proposal.module.css";

export const metadata: Metadata = {
  title: "Red Road Commons · Guided tour production agreement for Highmark",
  description: "A guided tour production agreement for Red Road Commons in South Miami, with interactive tours, a filming scope, and signature blocks.",
  robots: { index: false, follow: false },
};

const propertySite = "https://main-thread-red-road-commons.vercel.app/";
const neighborhoodTour = "https://nearby.tour.new/?publishedStory=6711c1fb-9cd9-4331-b414-4f8ac930e044";

export default function RedRoadCommonsProposal() {
  return (
    <main className={paper.document}>
      <article className={paper.sheet} aria-labelledby="proposal-title">
        <header className={paper.masthead}>
          <span className={styles.brand}>LeaseMagnets</span>
          <nav aria-label="Proposal sections" className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="#sample-tours">Sample guided tours ↓</a>
            <a href="#strategy">Leasing strategy ↓</a>
            <a href="#agreement">Review agreement ↓</a>
          </nav>
        </header>
        <header className={paper.cover}>
          <div>
            <p className={paper.eyebrow}>Production proposal · South Miami, FL</p>
            <h1 id="proposal-title">Red Road Commons</h1>
            <h2>Guided tour production agreement</h2>
            <p className={paper.lede}>A Red Road leasing team member will take students from a model apartment to the study spaces, pool, and route to the University of Miami. Students and their future roommates can watch together and jump to the chapter that answers their next question.</p>
            <dl className={paper.meta}>
              <div><dt>Prepared for</dt><dd>Highmark Residential</dd></div>
              <div><dt>Prepared by</dt><dd>LeaseMagnets, Inc.</dd></div>
              <div><dt>Proposed deliverable</dt><dd>One host-led tour in three chapters</dd></div>
            </dl>
            <p className={paper.coverLinks}>
              <a href={neighborhoodTour}>Open the original Red Road Commons tour ↗</a>
            </p>
          </div>
          <div className={paper.coverPhotos}>
            <figure className={paper.photoMain}>
              <span className={paper.frame}>
                <Image src="/proposals/highmark/red-road-commons/property-exterior.jpg" alt="Exterior of Red Road Commons" fill priority sizes="(min-width: 768px) 62vw, 92vw" />
              </span>
            </figure>
            <figure className={paper.photoSide}>
              <span className={paper.frame}>
                <Image src="/proposals/highmark/red-road-commons/property-pool.jpg" alt="Pool at Red Road Commons" fill sizes="(min-width: 768px) 30vw, 92vw" />
              </span>
              <figcaption>The pool courtyard at Red Road Commons</figcaption>
            </figure>
          </div>
        </header>
        <TourPlayer />
      </article>
      <MarketingStrategy neighborhoodTour={neighborhoodTour} />
      <article id="agreement" className={paper.sheet} aria-labelledby="agreement-title">
        <header className={paper.masthead}>
          <span className={styles.brand}>LeaseMagnets</span>
          <span>Red Road Commons · Highmark Residential</span>
        </header>
        <h2 id="agreement-title" className={paper.title}>Production agreement</h2>
        <p>LeaseMagnets, Inc. will film and edit one host-led tour for Highmark Residential at Red Road Commons in South Miami, Florida.</p>
        <section aria-labelledby="scope-title" className="my-12 grid items-center gap-8 border-t border-neutral-200 pt-10 md:my-16 md:grid-cols-2 md:gap-14">
          <div>
            <h2 id="scope-title" className="text-4xl font-semibold tracking-tight">Filming scope</h2>
            <p className="mt-4 leading-relaxed text-neutral-600">A member of the Red Road leasing team will guide viewers through three chapters. Viewers can choose a chapter or follow the tour from the beginning.</p>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="font-semibold">A floor plan for roommates</dt>
                <dd className="mt-1 text-neutral-600">Walk from the model’s front door through the kitchen, living room, and bedrooms. Show what roommates share and where each person has their own space.</dd>
              </div>
              <div>
                <dt className="font-semibold">Between classes</dt>
                <dd className="mt-1 text-neutral-600">Start in a study room, then step outside to the pool and dog park. Let the host show how each space fits into a resident’s day.</dd>
              </div>
              <div>
                <dt className="font-semibold">From Red Road to campus</dt>
                <dd className="mt-1 text-neutral-600">Start at the community entrance and follow the leasing team’s preferred route toward the University of Miami. Film the turns and landmarks a new student would look for.</dd>
              </div>
            </dl>
          </div>
          <figure>
            <Image src="/proposals/highmark/red-road-commons/model-kitchen.jpg" alt="Kitchen in a Red Road Commons model apartment" width={1200} height={800} sizes="(min-width: 768px) 42vw, 90vw" className="h-auto w-full rounded-2xl" />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-neutral-600">
              <span>Red Road Commons · South Miami, FL</span>
              <a href={propertySite} className="underline underline-offset-4">Open the Red Road Commons website demo ↗</a>
            </figcaption>
          </figure>
        </section>
        <section className={paper.terms} aria-labelledby="terms-title">
          <h3 id="terms-title">Production terms</h3>
          <dl>
            <div><dt>Before filming</dt><dd>Highmark will select the floor plan, host, and neighborhood stops and arrange access. Both teams will confirm the shot list, shoot date, and delivery date in writing.</dd></div>
            <div><dt>Deliverable</dt><dd>One edited guided video tour covering the apartment, community amenities, and route to campus.</dd></div>
            <div><dt>Production fee</dt><dd>To be quoted once the shot list is confirmed. Production begins after both parties approve the fee in writing.</dd></div>
          </dl>
        </section>
        <ScopeApproval />
      </article>
    </main>
  );
}
