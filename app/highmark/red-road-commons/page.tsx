import type { Metadata } from "next";
import Image from "next/image";
import { TourPlayer, UniversityTrailsSamples } from "./tour-player";
import { MarketingStrategy } from "./marketing-strategy";
import { TourBubblePreview } from "./tour-bubble-preview";
import { ProductionChecklist, ProductionProvider, ProductionTotal, ScopeApproval } from "./scope-approval";
import { dollars, productionPrices } from "./production-prices";
import paper from "./agreement.module.css";

export const metadata: Metadata = {
  title: "Red Road Commons · Guided tour production agreement for Highmark",
  description: "Build a Red Road Commons self-setup tour with optional videographer and actor upgrades. Explore sample tours, website services, pricing, and the agreement.",
  robots: { index: false, follow: false },
};

const propertySite = "https://main-thread-red-road-commons.vercel.app/";
const assets = "/proposals/highmark/red-road-commons";
const productionFee = dollars(productionPrices.selfSetup);
const videographerFee = dollars(productionPrices.videographer);
const websitePhotoFee = "$1,000";
const softwareMonthly = 300;
const websiteMonthly = 50;
const combinedMonthly = dollars(softwareMonthly + websiteMonthly);
const monthlyAdViews = "6,000";
const actorFee = dollars(productionPrices.actor);
const adBudgetRange = "$300–$600/month";
const recommendedAdBudget = "$600/month";

const neighborhoodTour = "https://nearby.tour.new/?publishedStory=6711c1fb-9cd9-4331-b414-4f8ac930e044";
const neighborhoodMap = "https://nearby.tour.new/?" + new URLSearchParams({
  view: "public",
  intro: "skip",
  address: "6620 SW 57th Ave, South Miami, FL 33143, USA",
  lat: "25.7089932",
  lng: "-80.2861485",
});

export default function RedRoadCommonsProposal() {
  return (
    <ProductionProvider><main className={paper.document}>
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
            <p>Tour production &amp; website proposal</p>
          </div>
        </header>
        <div className={paper.intro}>
          <p>Highmark can film its own guided tour with the {productionFee} self-setup option or add a professional videographer for {videographerFee}. The website’s video-first leasing agent helps students find a floor plan, explore the neighborhood, and book a visit. Managed video ads bring tour viewers back to the site.</p>
          <div className={paper.linkGroup}>
            <a href="#neighborhood-map">Explore the neighborhood map ↓</a>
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
              <div className={paper.itemHead}>
                <h3><a href="#sample-tours" className="underline decoration-1 underline-offset-4">Guided tour production<span className="sr-only"> View sample tours</span></a></h3>
                <a href="#investment">From {productionFee}</a>
              </div>
              <p>With self-setup, Highmark’s team films the roommate floor plan, amenities, and route to the University of Miami. Add a professional videographer for {videographerFee} to handle filming, or feature a professional actor for an additional {actorFee}. Highmark can select either upgrade or both.</p>
              <UniversityTrailsSamples actorFee={actorFee} />
              <div className={paper.linkGroup}><a href="#scope-title">See the three chapters ↓</a><a href="https://tour.video/guide/pro-tour-preview-tyg.mp4">Watch a pro tour preview ↗</a></div>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Website &amp; video-first leasing agent</h3><a href="#investment">Included</a></div>
              <p>The website’s “Tour Now” button opens the video-first leasing agent. Students can choose a chapter, open a floor plan, explore the campus route in the interactive neighborhood tour, or request a visit.</p>
              <div className={paper.linkGroup}><a href={neighborhoodTour}>Explore the neighborhood tour ↗</a><a href="#verified-leads">See phone verification ↓</a><a href="https://www.astoriadenton.com/">Visit Astoria ↗</a></div>
              <figure id="neighborhood-map" className={paper.neighborhoodMap}>
                <figcaption><strong>Red Road Commons neighborhood map</strong><a href={neighborhoodMap} target="_blank" rel="noreferrer">Open full map ↗</a></figcaption>
                <iframe src={neighborhoodMap} title="Interactive map of Red Road Commons and the surrounding South Miami neighborhood" loading="lazy" allowFullScreen />
              </figure>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Managed Video Ads</h3><a href="#investment">View pricing ↓</a></div>
              <p>We’ll prepare the YouTube and Meta video ads and manage retargeting. The software plan includes {monthlyAdViews} video ad views per month across both platforms. A student who watched the tour can see a follow-up clip with a link back to floor plans or a visit booking.</p>
              <div className={paper.linkGroup}><a href="#video-ads">Compare campaign results ↓</a></div>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Local SEO/GEO boost</h3><a href="#investment">Included</a></div>
              <p>We’ll build pages around the questions students ask about housing near the University of Miami, with floor-plan details and campus directions that search and AI tools can surface.</p>
              <div className={paper.linkGroup}><a href="#stone-avenue-title">See the Stone Avenue results ↓</a></div>
            </article>
          </div>
          <p className={paper.selfFilm}>See how the leasing team can film a self-setup chapter on a phone. <a href="https://tour.video/guide/self-setup-tour-pro-preview-tyg.mp4">Watch the self-filmed example ↗</a></p>
        </section>
        <section id="investment" className={paper.investment} aria-labelledby="investment-title">
          <h2 id="investment-title" className={paper.title}>Pricing</h2>
          <p>Start with Standard Tour Self-Setup. Check any upgrades you want to add to the shoot.</p>
          <div className={paper.budget}>
            <div>
              <ProductionChecklist />
              <section className={paper.configuration} aria-labelledby="configuration-title">
                <h3 id="configuration-title">LeaseMagnets configuration</h3>
                <p>First year included. Monthly rates apply if Highmark renews.</p>
                <dl className={paper.ledger}>
                  <div>
                    <dt>LeaseMagnets video tour and leasing agent
                      <small>Includes {monthlyAdViews} video ad views per month.</small>
                      <TourBubblePreview />
                    </dt>
                    <dd>{dollars(softwareMonthly)}/mo</dd>
                  </div>
                  <div><dt>LeaseMagnets website</dt><dd>+{dollars(websiteMonthly)}/mo</dd></div>
                </dl>
              </section>
              <dl className={paper.ledger}>
                <div><dt>Replace stock photos on Highmark’s existing site with Red Road Commons photography<br /><small>Included with the LeaseMagnets website</small></dt><dd>{websitePhotoFee} one time</dd></div>
                <div><dt>Managed Video Ads · pre-built ads with retargeting</dt><dd>Included</dd></div>
                <div><dt>Property website and SEO/GEO boost</dt><dd>Included</dd></div>
                <div><dt>Video-first leasing agent</dt><dd>Included</dd></div>
                <div><dt><a href="#neighborhood-map" className="underline underline-offset-4">Neighborhood map</a> and <a href={neighborhoodTour} className="underline underline-offset-4">interactive tour ↗</a></dt><dd>Included</dd></div>
                <div><dt>Boosted Video ad spend · YouTube and Meta</dt><dd><strong>{adBudgetRange}</strong><br /><small><strong>{recommendedAdBudget} recommended</strong></small></dd></div>
              </dl>
            </div>
            <div className={paper.total}>
              <span>Tour production total</span>
              <strong><ProductionTotal /></strong><p>One-time fee</p>
              <div>The tour and website are included for the first year. Continuing both costs <b>{combinedMonthly}/month</b>.</div>
            </div>
          </div>
          <p className={paper.pricingNote}>The full boosted ad budget goes to YouTube and Meta video placements while campaigns run. <a href="#agreement">Review the agreement ↓</a></p>
        </section>
      </article>
      <MarketingStrategy neighborhoodTour={neighborhoodTour} />
      <article className={paper.sheet} aria-labelledby="agreement-title">
        <header className={paper.masthead}>
          <span className={paper.wordmark}>LeaseMagnets</span>
          <span>Red Road Commons · Highmark Residential</span>
        </header>
        <header id="agreement" className={paper.agreementHeading}><h2 id="agreement-title" className={paper.title}>Production agreement</h2></header>
        <p>LeaseMagnets, Inc. will build a guided tour for Highmark Residential at Red Road Commons in South Miami, Florida. Highmark will film the tour or select the videographer upgrade for professional filming.</p>
        <section aria-labelledby="scope-title" className="my-12 border-t border-neutral-200 pt-10 md:my-16">
          <h2 id="scope-title" className="text-4xl font-semibold tracking-tight">Filming scope</h2>
          <p className="mt-4 leading-relaxed text-neutral-600">The tour follows three chapters. Each one answers a question students and roommates ask before they lease. Viewers can choose any chapter or follow the tour from the beginning.</p>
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
            <div><dt>Filming</dt><dd>Highmark will select the model and neighborhood stops and arrange access. Highmark’s team films the three chapters with self-setup. If Highmark selects the videographer upgrade, LeaseMagnets provides a professional to film them. LeaseMagnets edits the tour. Both teams will confirm the filming format, shot list, and dates in writing.</dd></div>
            <div><dt>Website and tours</dt><dd>LeaseMagnets will build the Red Road Commons website, connect the interactive neighborhood map and narrated tour to its video-first leasing agent, and optimize local housing content for search and AI discovery.</dd></div>
            <div><dt>Managed Video Ads</dt><dd>The software plan includes {monthlyAdViews} video ad views per month across YouTube and Meta. LeaseMagnets will prepare the ads and manage retargeting for tour viewers.</dd></div>
            <div><dt>Production fee</dt><dd>Standard Tour Self-Setup costs {productionFee} one time. The optional professional videographer adds {videographerFee}, and the optional professional actor adds {actorFee}. Each selected upgrade is charged once.</dd></div>
            <div><dt>Website photography</dt><dd>LeaseMagnets can replace the stock photos on Highmark’s existing site with high-quality photos of Red Road Commons for {websitePhotoFee} one time. If Highmark uses the LeaseMagnets website, this work is included at no additional charge.</dd></div>
            <div><dt>Boosted Video ad spend</dt><dd>Highmark selects a budget of {adBudgetRange} for boosted video placements on YouTube and Meta while campaigns run. We recommend {recommendedAdBudget}.</dd></div>
            <div><dt>After year one</dt><dd>Highmark may renew the LeaseMagnets tour software for {dollars(softwareMonthly)}/month and add the LeaseMagnets website for {dollars(websiteMonthly)}/month, for a total of {combinedMonthly}/month with both. Monthly billing begins only if Highmark chooses to renew.</dd></div>
          </dl>
        </section>
        <ScopeApproval />
      </article>
    </main></ProductionProvider>
  );
}
