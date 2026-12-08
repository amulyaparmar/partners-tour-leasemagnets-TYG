import type { Metadata } from "next";
import Image from "next/image";
import { TourPlayer } from "./tour-player";
import { MarketingStrategy } from "./marketing-strategy";
import { ScopeApproval } from "./scope-approval";
import paper from "./agreement.module.css";


export const metadata: Metadata = {
  title: "Red Road Commons · Guided tour production agreement for Highmark",
  description: "A guided tour production agreement for Red Road Commons in South Miami, with interactive tours, a filming scope, and signature blocks.",
  robots: { index: false, follow: false },
};

const propertySite = "https://main-thread-red-road-commons.vercel.app/";
const assets = "/proposals/highmark/red-road-commons";
const productionBudget = 4500;
const actorBudget = 3000;
const agentMonthly = 300;
const usd = (amount: number) => "$" + amount.toLocaleString("en-US");

const neighborhoodTour = "https://nearby.tour.new/?publishedStory=6711c1fb-9cd9-4331-b414-4f8ac930e044";

export default function RedRoadCommonsProposal() {
  return (
    <main className={paper.document}>
      <article className={paper.sheet} aria-labelledby="proposal-title">
        <header className={paper.masthead}>
          <span className={paper.wordmark}>LeaseMagnets</span>
          <nav aria-label="Proposal sections" className={paper.coverLinks}>
            <a href="#production-pathways">Production pathways</a>
            <a href="#sample-tours">Sample tours</a>
            <a href="#strategy">Strategy</a>
            <a href="#investment">Pricing</a>
            <a href="#agreement">Agreement</a>
          </nav>
        </header>
        <header className={paper.cover}>
          <Image src={assets + "/property-exterior.jpg"} alt="The palm-lined entrance to Red Road Commons" fill priority sizes="(min-width: 1088px) 1088px, 100vw" />
          <div className={paper.coverText}>
            <p className={paper.kicker}>Highmark Residential · South Miami, FL</p>
            <h1 id="proposal-title">Red Road<br />Commons</h1>
            <p>Guided tour production proposal</p>
          </div>
        </header>
        <div className={paper.intro}>
          <p>Give students and their roommates a way to walk the model, explore the amenities, and see the route to the University of Miami before they book a visit.</p>
          <div className={paper.linkGroup}>
            <a href={neighborhoodTour}>Open the neighborhood tour ↗</a>
            <a href={propertySite}>View the website demo ↗</a>
          </div>
        </div>
        <TourPlayer />
        <section id="production-pathways" className={paper.pathways} aria-labelledby="pathways-title">
          <h2 id="pathways-title">Production pathways</h2>
          <p>Start with one shoot. The same footage can guide visitors on the website and bring students back through ads.</p>
          <div className={paper.itemList}>
            <article>
              <div className={paper.itemHead}><h3>Host-led tour film</h3><a href="#investment">{usd(productionBudget)} estimate</a></div>
              <p>A Red Road leasing team member leads three filmed chapters through a roommate floor plan, community amenities, and the route to campus.</p>
              <div className={paper.linkGroup}><a href="#scope-title">See the three chapters ↓</a><a href="#investment">Compare hosts ↓</a><a href="https://tour.video/guide/pro-tour-preview-tyg.mp4">Watch a pro tour preview ↗</a></div>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Video leasing agent</h3><a href="#investment">{usd(agentMonthly)}/mo reference</a></div>
              <p>As an optional website service, add a persistent “Tour Now” button so students can explore chapters, get neighborhood answers, and verify their phone number for follow-up.</p>
              <div className={paper.linkGroup}><a href="#verified-leads">See phone verification ↓</a><a href="https://www.astoriadenton.com/">Visit Astoria ↗</a></div>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Short video ads</h3><a href="#investment">By scope</a></div>
              <p>Optionally, turn the tour footage into short spots for YouTube and Meta. Highmark’s agency can test a roommate-layout clip against a campus-route clip and track which one leads to booked visits.</p>
              <div className={paper.linkGroup}><a href="#video-ads">Compare campaign results ↓</a></div>
            </article>
          </div>
          <p className={paper.selfFilm}><strong>Prefer to film in-house?</strong> Highmark can record the chapters using a phone and shot list. We can quote editing and setup after reviewing the clips. <a href="https://tour.video/guide/self-setup-tour-pro-preview-tyg.mp4">Watch the self-filmed example ↗</a></p>
        </section>
        <section id="investment" className={paper.investment} aria-labelledby="investment-title">
          <h2 id="investment-title" className={paper.title}>Pricing</h2>
          <p>These planning figures use a comparable guided-tour shoot and actor budget. We’ll confirm travel to South Miami, the shot list, and any add-ons in Highmark’s written quote.</p>
          <div className={paper.budget}>
            <dl className={paper.ledger}>
              <div><dt>Team-hosted shoot, edit and travel</dt><dd>{usd(productionBudget)} once</dd></div>
              <div><dt>Professional actor, if selected</dt><dd>+{usd(actorBudget)} once</dd></div>
              <div><dt>Optional video leasing agent</dt><dd>{usd(agentMonthly)}/month*</dd></div>
              <div><dt>Ad edits, campaign management and media</dt><dd>Quoted by scope</dd></div>
            </dl>
            <div className={paper.total}>
              <span>One-time production estimate</span>
              <strong>{usd(productionBudget)}</strong><p>With a Red Road team host</p>
              <div><b>{usd(productionBudget + actorBudget)}</b> with a professional actor</div>
            </div>
          </div>
          <p className={paper.pricingNote}>*Monthly reference from the <a href="https://leasemagnets.ai/tour-overview/index.html">Tour product overview ↗</a>. The written quote will itemize website setup, the Instagram integration, photo enhancements, and turnaround for the options Highmark selects.</p>
        </section>
      </article>
      <MarketingStrategy neighborhoodTour={neighborhoodTour} />
      <article className={paper.sheet} aria-labelledby="agreement-title">
        <header className={paper.masthead}>
          <span className={paper.wordmark}>LeaseMagnets</span>
          <span>Red Road Commons · Highmark Residential</span>
        </header>
        <header id="agreement" className={paper.agreementHeading}><h2 id="agreement-title" className={paper.title}>Production agreement</h2></header>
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
