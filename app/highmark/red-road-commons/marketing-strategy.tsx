import Image from "next/image";
import { ConversionAndAds } from "./conversion-and-ads";
import { NeighborhoodDemoLink } from "./neighborhood-demo";
import paper from "./agreement.module.css";

const evidence = [
  {
    file: "stone-avenue-google.png",
    width: 1280,
    height: 1158,
    alt: "Google Places results for top student housing apartments in Tucson, with The Stone Avenue Standard first below the sponsored listing.",
    caption: "Google · First unpaid Places result for “top student housing apartments in Tucson.”",
  },
  {
    file: "stone-avenue-youtube.png",
    width: 1148,
    height: 854,
    alt: "YouTube results showing 719K views on the Stone Avenue Standard welcome video and 7.7K on the introduction.",
    caption: "YouTube · The welcome video had 719K views when captured.",
  },
];

export function MarketingStrategy() {
  return (
    <section id="strategy" aria-labelledby="strategy-title" className={`${paper.sheet} ${paper.strategy}`}>
      <header className={paper.sectionBanner}>
        <Image src="/proposals/highmark/red-road-commons/property-pool.jpg" alt="Pool deck and apartments at Red Road Commons" fill sizes="(min-width: 1088px) 1088px, 100vw" />
        <div><p className={paper.kicker}>Highmark Residential</p><h2 id="strategy-title">Leasing strategy</h2></div>
      </header>
      <p>Help University of Miami students find Red Road Commons, explore a floor plan, and book a visit. We recommend five changes alongside the guided tour.</p>
      <dl className={paper.recommendations}>
        <div>
          <dt>Give visitors a virtual leasing agent</dt>
          <dd>Launch a host-led video agent that answers questions as students watch and lets them open a floor plan or schedule a visit. Measure how often visitors start a tour and how many go on to book.
            <p>See the property websites for <a href="https://www.astoriadenton.com/">Astoria</a> and <a href="https://universitytrails.com/">University Trails</a>.</p>
          </dd>
        </div>
        <div>
          <dt>Publish local answers and make floor plans easy to find</dt>
          <dd>Build a local housing blog and publish YouTube Shorts that answer questions about roommates, floor plans, and getting to campus. Pair each Short with a page students can find in search. Use a modern HTML header with visible Floor Plans and Schedule a Tour links on desktop and mobile. Track bounce rate and clicks on both links after launch.</dd>
        </div>
        <div>
          <dt>Connect the neighborhood tour to the agent</dt>
          <dd>Add the interactive Red Road Commons neighborhood tour to the agent and put verified routes, landmarks, and property details in its knowledge base. Use those details on the website to target “Best student housing near University of Miami” in Google and AI-generated answers.
            <p><NeighborhoodDemoLink /></p>
          </dd>
        </div>
        <div>
          <dt>Run tour footage as YouTube and Meta ads</dt>
          <dd>Give Highmark’s advertising agency short cuts from the floor-plan and campus-route chapters. Test them against current ads on cost per click, then compare how many of those clicks lead to a tour booking.
            <p><a href="#conversion-and-ads">Explore verified lead capture and campaign results ↓</a></p>
          </dd>
        </div>
        <div>
          <dt>Monitor ad spend and competing properties</dt>
          <dd>Connect the LeaseMagnets AI marketing harness to Ads Manager. Review spend, cost per click, and tour bookings alongside competitors’ search visibility so Highmark and its agency can decide which campaigns to adjust.</dd>
        </div>
      </dl>
      <ConversionAndAds />
      <section aria-labelledby="stone-avenue-title">
        <h3 id="stone-avenue-title">How Stone Avenue Standard reached students in Tucson</h3>
        <p>LeaseMagnets led the property’s answer-engine and generative-search strategy. Our team tracked Stone Avenue Standard moving from positions 12–15 to #1 for “top student housing apartments in Tucson.” The property also reached students on YouTube through its welcome video and apartment walkthroughs.</p>
        <div className={paper.evidence}>
          {evidence.map(({ file, width, height, alt, caption }) => {
            const src = `/proposals/highmark/red-road-commons/${file}`;
            return (
              <figure key={file}>
                <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot. ${caption}`}>
                  <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 440px, 90vw" />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </section>
    </section>
  );
}
