import Image from "next/image";
import { TourExample } from "./tour-example";
import paper from "./agreement.module.css";

const assets = "/proposals/highmark/red-road-commons/tour-overview";
const campaigns = [
  { name: "YouTube remarketing", cost: "$1.17", file: "youtube-cpc-example.png", width: 2034, height: 128 },
  { name: "Arizona Search", cost: "$6.77", file: "search-cpc-example.png", width: 1152, height: 134 },
  { name: "Performance Max (multiple formats)", cost: "$0.64", file: "pmax-cpc-example.png", width: 1092, height: 86 },
];

export function ConversionAndAds() {
  return <section id="conversion-and-ads" aria-labelledby="conversion-title" className={paper.conversion}>
    <h3 id="conversion-title">From a tour view to a leasing conversation</h3>
    <p>After filming, Highmark can add phone verification to the tour and use short clips to bring interested renters back. These are marketing options to scope with the leasing team and its agency.</p>
    <div className={paper.exampleGrid}>
      <article id="verified-leads">
        <div className={paper.previewArt}>
          <Image src={assets + "/2fa-lead-capture.png"} width={1685} height={1618} sizes="(min-width: 768px) 420px, 90vw" alt="Example tour signup and text-message verification screens" />
        </div>
        <div className={paper.exampleCopy}>
          <h4>Verify a lead with 2FA</h4>
          <p>A student confirms their phone number before the tour. The leasing team can then follow up about the floor plan or campus route they explored.</p>
          <p className={paper.metric}><strong>3×</strong> lead-to-lease conversion reported by Tour among visitors who toured and became leads.</p>
          <TourExample action="See how verification works" title="From tour signup to a verified lead">
            <p>The renter enters their name, phone number, and email. A one-time code arrives by text. They enter it to start the tour, connecting their verified contact details to the chapters they watch.</p>
            <Image src={assets + "/2fa-lead-capture.png"} width={1685} height={1618} sizes="(min-width: 768px) 700px, 90vw" alt="Tour signup, verification text, code entry, and start-tour screens" />
          </TourExample>
        </div>
      </article>
      <article id="video-ads">
        <div className={paper.previewArt}>
          <Image src={assets + "/video-ad-cost-comparison.png"} width={1536} height={1024} sizes="(min-width: 768px) 420px, 90vw" alt="YouTube remarketing and search campaign costs per click" />
        </div>
        <div className={paper.exampleCopy}>
          <h4>Bring tour viewers back with video ads</h4>
          <p>A student who watched the apartment chapter could see a roommate-layout clip later, with a link back to floor plans or a tour booking.</p>
          <p className={paper.metric}><strong>2–5¢</strong> per video view in Tour’s typical campaigns.</p>
          <TourExample action="Compare campaign costs" title="What a view and a click cost">
            <p>In two separate campaigns, a YouTube remarketing click cost $1.17 and a search click cost $6.77, an 83% difference. These examples had different audiences and objectives.</p>
            <table className={paper.campaignTable}>
              <caption>Cost per click in the original campaigns</caption>
              <thead><tr><th scope="col">Campaign</th><th scope="col">Cost per click</th></tr></thead>
              <tbody>{campaigns.map(row => <tr key={row.file}><th scope="row">{row.name}</th><td>{row.cost}</td></tr>)}</tbody>
            </table>
            <details><summary>View the original campaign screenshots</summary>
              {campaigns.map(row => <figure key={row.file}>
                <figcaption>{row.name} · {row.cost} per click</figcaption>
                <a href={assets + "/" + row.file} target="_blank" rel="noreferrer"><Image src={assets + "/" + row.file} width={row.width} height={row.height} sizes="(min-width: 768px) 700px, 90vw" alt={row.name + " campaign row, full size"} /></a>
              </figure>)}
            </details>
            <h5>Reaching past prospects</h5>
            <p>Tour reports reactivating approximately 25–30% of prospects in its boosted-video campaigns. The examples below recorded 407.8K and 439.6K views. For Red Road, the agency can track return visits and bookings alongside cost per view and cost per click.</p>
            <a href={assets + "/boosted-social-video-examples.png"} target="_blank" rel="noreferrer"><Image src={assets + "/boosted-social-video-examples.png"} width={1022} height={750} sizes="(min-width: 768px) 700px, 90vw" alt="Two social video examples with 407.8K and 439.6K views, full size" /></a>
          </TourExample>
        </div>
      </article>
    </div>
    <ul className={paper.platforms} aria-label="Advertising platforms">
      {([["youtube", "YouTube"], ["meta", "Meta"], ["google-ads", "Google Ads"]] as const).map(([file, label]) =>
        <li key={file}><Image src={assets + "/" + file + ".svg"} width={20} height={16} alt="" />{label}</li>
      )}
    </ul>
  </section>;
}
