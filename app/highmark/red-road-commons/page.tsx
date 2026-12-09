import type { Metadata } from "next";
import Image from "next/image";
import { TourPlayer, UniversityTrailsSamples } from "./tour-player";
import { MarketingStrategy } from "./marketing-strategy";
import { ConfigurationChecklist, ProductionChecklist, ProductionProvider, ProductionTotal, RenewalTotal, ScopeApproval } from "./scope-approval";
import { dollars, lifestyleMediaLabel, monthlyPrices, productionPrices, videoViewAllowance, websitePhotoFee } from "./production-prices";
import { NeighborhoodDemoLink } from "./neighborhood-demo";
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
const actorFee = dollars(productionPrices.actor);
const minimumAdBudget = "$450/month";
const recommendedAdBudget = "$600/month";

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
          <p>Highmark can film its own guided tour with the {productionFee} self-setup option or add a professional videographer for {videographerFee}. The optional video-first leasing agent helps students find a floor plan and book a visit. Managed video ads bring tour viewers back to the site.</p>
          <div className={paper.linkGroup}>
            <NeighborhoodDemoLink />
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
              <div className={paper.itemHead}><h3>{lifestyleMediaLabel}</h3><a href="#investment">Included with website</a></div>
              <p>The LeaseMagnets website includes AI-enhanced property media and lifestyle videos that show students daily life at Red Road Commons. Highmark can also add these to its existing site for {dollars(productionPrices.lifestyleMedia)} one time.</p>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Video-first leasing agent &amp; Neighborhood Tours</h3><a href="#investment">View leasing options ↓</a></div>
              <p>Full Suite includes both services, and Highmark can also select them individually. The agent helps students explore floor plans and request a visit. Neighborhood Tours lets them follow the route to campus on an interactive map.</p>
              <div className={paper.linkGroup}><NeighborhoodDemoLink /><a href="#verified-leads">See phone verification ↓</a><a href="https://www.astoriadenton.com/">Visit Astoria ↗</a></div>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Managed Video Ads</h3><a href="#investment">View pricing ↓</a></div>
              <p>The website package includes ad setup and retargeting management. Full Suite or the standalone video views option supplies {videoViewAllowance} per month. A student who watched the tour can see a follow-up clip linking to floor plans or a visit booking.</p>
              <div className={paper.linkGroup}><a href="#video-ads">Compare campaign results ↓</a></div>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Server-side conversion tracking</h3><a href="#investment">Included with website</a></div>
              <p>Connect website actions, such as a tour request, to campaign reporting. Setup is included with the LeaseMagnets website or available on Highmark’s existing site for {dollars(productionPrices.serverTracking)} one time.</p>
            </article>
            <article>
              <div className={paper.itemHead}><h3>Local SEO/GEO boost</h3><a href="#investment">Website package</a></div>
              <p>LeaseMagnets will write and publish SEO/GEO blog posts about floor plans and getting to the University of Miami. We’ll automatically post tour videos to the property’s YouTube channel and publish short clips to YouTube Shorts and TikTok.</p>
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
              <ConfigurationChecklist showPreview />
              <dl className={paper.ledger}>
                <div><dt>Optional additional video ad spend<br /><small>YouTube and Meta · 0% agency fee with LeaseMagnets Full Suite</small></dt><dd>From {minimumAdBudget}<br /><small>{recommendedAdBudget} recommended</small></dd></div>
              </dl>
            </div>
            <div className={paper.total}>
              <span>Tour production total</span>
              <strong><ProductionTotal /></strong><p>One-time fee</p>
              <div className={paper.monthlyLine}><span>Monthly services</span><b><RenewalTotal /></b></div>
            </div>
          </div>
          <p className={paper.pricingNote}><a href="#agreement">Review the agreement ↓</a></p>
        </section>
      </article>
      <MarketingStrategy />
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
            <div><dt>Website and tours</dt><dd>When Highmark selects both the leasing agent and Neighborhood Tours, LeaseMagnets will connect the interactive tour and map to the agent. The website includes local SEO/GEO optimization, blog posts written and published by LeaseMagnets, and automatic posting of tour videos to the property’s YouTube channel, YouTube Shorts, and TikTok.</dd></div>
            <div><dt>Managed Video Ads</dt><dd>The website includes ad setup and retargeting management. The monthly allowance of {videoViewAllowance} comes with Full Suite or the standalone video views option.</dd></div>
            <div><dt>Production fee</dt><dd>Standard Tour Self-Setup costs {productionFee} one time. Highmark may add a professional videographer for {videographerFee} and a professional actor for {actorFee}.</dd></div>
            <div><dt>Website upgrades</dt><dd>The LeaseMagnets website includes AI media upgrades and lifestyle videos, plus server-side conversion tracking. For Highmark’s existing site, the one-time fees are {dollars(productionPrices.lifestyleMedia)} for the media upgrade and {dollars(productionPrices.serverTracking)} for tracking. Highmark may select either upgrade or both.</dd></div>
            <div><dt>Website photography</dt><dd>LeaseMagnets can replace the stock photos on Highmark’s existing site with high-quality photos of Red Road Commons for {websitePhotoFee} one time. If Highmark uses the LeaseMagnets website, this work is included at no additional charge.</dd></div>
            <div><dt>Optional additional video ad spend</dt><dd>Highmark may add a separate YouTube and Meta media budget starting at {minimumAdBudget}. We recommend {recommendedAdBudget}. With LeaseMagnets Full Suite, the agency fee on this spend is 0%.</dd></div>
            <div><dt>After year one</dt><dd>LeaseMagnets Full Suite costs {dollars(monthlyPrices.software)}/month and includes the Virtual Leasing Agent, Neighborhood Tours, video views and Instagram embed. The website costs {dollars(monthlyPrices.website)}/month. Highmark can add Full Suite or select individual leasing services at the rates below. Monthly billing begins only if Highmark renews after the included first year.</dd></div>
          </dl>
        </section>
        <ScopeApproval />
      </article>
    </main></ProductionProvider>
  );
}
