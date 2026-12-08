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
            <a href="#production-pathways">Production pathways ↓</a>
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
        <section id="production-pathways" className={paper.pathways} aria-labelledby="pathways-title">
          <h2 id="pathways-title">Production pathways</h2>
          <p>Start with the on-site shoot. Highmark can use the finished chapters on their own or scope either of the two extensions below.</p>
          <div className={paper.pathGrid}>
            <article>
              <p className={paper.eyebrow}>Proposed filming scope</p>
              <h3>Produce the guided tour</h3>
              <p>Highmark chooses the model and a leasing team host. LeaseMagnets films and edits the apartment, amenities, and route to campus into one chaptered tour.</p>
              <a href="#scope-title">View the three-chapter storyboard ↓</a>
            </article>
            <article>
              <p className={paper.eyebrow}>Optional website extension</p>
              <h3>Build a video leasing agent</h3>
              <p>Let renters choose a chapter, ask about the neighborhood, and request a visit. Phone verification gives the leasing team a contact for follow-up.</p>
              <a href="#verified-leads">Explore verified lead capture ↓</a>
            </article>
            <article>
              <p className={paper.eyebrow}>Optional campaign extension</p>
              <h3>Cut the footage for ads</h3>
              <p>Build short spots around a single question, such as what roommates share. Highmark’s agency can test the clips on YouTube and Meta and track visits back to the property site.</p>
              <a href="#video-ads">See the ad examples ↓</a>
            </article>
          </div>
          <p className={paper.hostChoice}><strong>Choosing the on-camera host.</strong> A Red Road team member can answer in the same voice renters will hear on a visit. If Highmark prefers a professional presenter, LeaseMagnets can quote casting and usage separately before booking.</p>
        </section>
      </article>
      <MarketingStrategy neighborhoodTour={neighborhoodTour} />
      <article id="agreement" className={paper.sheet} aria-labelledby="agreement-title">
        <header className={paper.masthead}>
          <span className={styles.brand}>LeaseMagnets</span>
          <span>Red Road Commons · Highmark Residential</span>
        </header>
        <h2 id="agreement-title" className={paper.title}>Production agreement</h2>
        <p>LeaseMagnets, Inc. will film and edit one host-led tour for Highmark Residential at Red Road Commons in South Miami, Florida.</p>
        <section aria-labelledby="scope-title" className="my-12 border-t border-neutral-200 pt-10 md:my-16">
          <h2 id="scope-title" className="text-4xl font-semibold tracking-tight">Filming scope</h2>
          <p className="mt-4 leading-relaxed text-neutral-600">A member of the Red Road leasing team will guide viewers through three chapters. Each one answers a question students and roommates ask before they lease. Viewers can choose any chapter or follow the tour from the beginning.</p>
          <div className={paper.storyboard}>
            <article>
              <Image src="/proposals/highmark/red-road-commons/model-kitchen.jpg" alt="Kitchen in a Red Road Commons model apartment" width={1200} height={800} sizes="(min-width: 768px) 30vw, 90vw" className="h-auto w-full rounded-2xl" />
              <h3 className="mt-4 font-semibold">A floor plan for roommates</h3>
              <p>“What would I share with my roommate?” Walk from the model’s front door through the kitchen and living room, then into a bedroom so students can see where their own space begins.</p>
            </article>
            <article>
              <Image src="/proposals/highmark/red-road-commons/property-pool.jpg" alt="Pool at Red Road Commons" width={1200} height={800} sizes="(min-width: 768px) 30vw, 90vw" className="h-auto w-full rounded-2xl" />
              <h3 className="mt-4 font-semibold">Between classes</h3>
              <p>“Where could I study between classes?” Start in a study room so viewers can see the workspace. Then step outside to the pool and dog park for the other side of a resident’s afternoon.</p>
            </article>
            <article>
              <Image src="/proposals/highmark/red-road-commons/property-exterior.jpg" alt="Exterior of Red Road Commons" width={1200} height={800} sizes="(min-width: 768px) 30vw, 90vw" className="h-auto w-full rounded-2xl" />
              <h3 className="mt-4 font-semibold">From Red Road to campus</h3>
              <p>“Which way do I go on my first day?” Follow the leasing team’s route from the community entrance toward the University of Miami. Show the turns and landmarks from a new student’s point of view.</p>
            </article>
          </div>
          <p className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-neutral-600">
            <span>Red Road Commons · South Miami, FL</span>
            <a href={propertySite} className="underline underline-offset-4">Open the Red Road Commons website demo ↗</a>
          </p>
        </section>
        <section className={paper.terms} aria-labelledby="terms-title">
          <h3 id="terms-title">Production terms</h3>
          <dl>
            <div><dt>Shot list</dt><dd>Highmark will select the floor plan, host, and neighborhood stops. Both teams will then confirm the shot list, shoot date, and delivery date in writing.</dd></div>
            <div><dt>Production fee</dt><dd>LeaseMagnets will quote the fee once the shot list is confirmed. Production begins after both parties approve the fee in writing.</dd></div>
            <div><dt>Filming</dt><dd>Highmark will arrange access to the model, amenities, and route. The Red Road host leads each chapter while LeaseMagnets films it.</dd></div>
            <div><dt>Deliverable</dt><dd>LeaseMagnets will edit and deliver one guided video tour covering the apartment, community amenities, and route to campus.</dd></div>
          </dl>
        </section>
        <ScopeApproval />
      </article>
    </main>
  );
}
