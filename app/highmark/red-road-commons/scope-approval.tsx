"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Signatory } from "../../forum/launch-video/proposal";
import styles from "../../forum/launch-video/proposal.module.css";
import { NeighborhoodDemoLink } from "./neighborhood-demo";
import paper from "./agreement.module.css";
import { dollars, monthlyPrices, productionPrices, softwareServices, websitePhotoFee, websiteUpgrades, type SoftwareServiceId } from "./production-prices";
import { TourBubblePreview } from "./tour-bubble-preview";

function useQuoteState() {
  const [videographer, setVideographer] = useState(false);
  const [actor, setActor] = useState(false);
  const [selectedUpgrades, setSelectedUpgrades] = useState({ lifestyleMedia: false, serverTracking: false });
  const [software, setSoftware] = useState(true);
  const [website, setWebsite] = useState(true);
  const [standalone, setStandalone] = useState<SoftwareServiceId[]>([]);
  const [signed, setSigned] = useState(false);
  const total = productionPrices.selfSetup
    + (videographer ? productionPrices.videographer : 0)
    + (actor ? productionPrices.actor : 0)
    + (website ? 0 : websiteUpgrades.reduce((sum, { id }) => sum + (selectedUpgrades[id] ? productionPrices[id] : 0), 0));
  const standaloneTotal = softwareServices.reduce(
    (sum, service) => sum + (standalone.includes(service.id) ? service.price : 0), 0
  );
  const servicesIncluded = software || website;
  const monthlyTotal = (software ? monthlyPrices.software : 0)
    + (website ? monthlyPrices.website : 0)
    + (servicesIncluded ? 0 : standaloneTotal);
  function toggleStandalone(id: SoftwareServiceId) {
    setStandalone(selected => selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id]);
  }
  return {
    videographer, setVideographer, actor, setActor, selectedUpgrades, setSelectedUpgrades, total,
    software, setSoftware, website, setWebsite, servicesIncluded, standalone, toggleStandalone, monthlyTotal, signed, setSigned,
  };
}

const ProductionContext = createContext<ReturnType<typeof useQuoteState> | null>(null);

export function ProductionProvider({ children }: { children: ReactNode }) {
  const quote = useQuoteState();
  return <ProductionContext.Provider value={quote}>{children}</ProductionContext.Provider>;
}

function useProduction() {
  const quote = useContext(ProductionContext);
  if (!quote) throw new Error("Production options require ProductionProvider.");
  return quote;
}

export function ProductionChecklist() {
  const quote = useProduction();
  return <fieldset className={paper.productionChecklist} disabled={quote.signed}>
    <legend>One-time tour production</legend>
    <label><input type="checkbox" checked disabled /><span>Standard Tour Self-Setup</span><b>{dollars(productionPrices.selfSetup)}</b></label>
    <label><input type="checkbox" checked={quote.videographer} onChange={e => quote.setVideographer(e.target.checked)} /><span>Pro videographer upgrade</span><b>+{dollars(productionPrices.videographer)}</b></label>
    <label><input type="checkbox" checked={quote.actor} onChange={e => quote.setActor(e.target.checked)} /><span>Pro actor</span><b>+{dollars(productionPrices.actor)}</b></label>
    {websiteUpgrades.map(({ id, label }) => (
      <label key={id}>
        <input type="checkbox" checked={quote.website || quote.selectedUpgrades[id]} disabled={quote.website}
          onChange={e => {
            const checked = e.target.checked;
            quote.setSelectedUpgrades(current => ({ ...current, [id]: checked }));
          }}
        />
        <span>{label}</span>
        <b>{quote.website ? "Included with website" : `+${dollars(productionPrices[id])}`}</b>
      </label>
    ))}
  </fieldset>;
}

export function ProductionTotal() {
  const { total } = useProduction();
  return <output aria-label="One-time tour production total">{dollars(total)}</output>;
}

export function ConfigurationChecklist({ showPreview = false }: { showPreview?: boolean }) {
  const { software, setSoftware, website, setWebsite, servicesIncluded, standalone, toggleStandalone, signed } = useProduction();
  return (
    <fieldset className={`${paper.productionChecklist} ${paper.configuration}`}>
      <legend>LeaseMagnets configuration</legend>
      <p>Select the services to include in your monthly total.</p>
      <label>
        <input type="checkbox" checked={software} disabled={signed} onChange={e => setSoftware(e.target.checked)} />
        <span>LeaseMagnets Full Suite</span>
        <b>{dollars(monthlyPrices.software)}/mo</b>
      </label>
      <label>
        <input type="checkbox" checked={website} disabled={signed} onChange={e => setWebsite(e.target.checked)} />
        <span>LeaseMagnets website</span><b>{dollars(monthlyPrices.website)}/mo</b>
      </label>
      <fieldset className={paper.softwareServices}>
        <legend>{servicesIncluded ? "Included leasing services" : "Choose standalone services"}</legend>
        {softwareServices.map(service => (
          <div key={service.id}>
            <label>
              <input type="checkbox" disabled={signed || servicesIncluded} checked={servicesIncluded || standalone.includes(service.id)} onChange={() => toggleStandalone(service.id)} />
              <span>
                {service.label}
                {"detail" in service
                  ? <small>{service.detail} per month</small>
                  : servicesIncluded && <small>{dollars(service.price)}/mo standalone</small>}
              </span>
              <b>{servicesIncluded ? "Included" : `${dollars(service.price)}/mo`}</b>
            </label>
            {showPreview && service.id === "leasing-agent" && <TourBubblePreview />}
          </div>
        ))}
      </fieldset>
      <div className={paper.linkGroup}>
        <NeighborhoodDemoLink />
      </div>
      {website ? (
        <div className={paper.inclusions}>
          <strong>Included with the LeaseMagnets website</strong>
          <ul>
            <li>Managed Video Ads with retargeting on YouTube and Meta</li>
            <li>Property website with local SEO/GEO optimization</li>
            <li>SEO/GEO blog posts written and published by LeaseMagnets</li>
            <li>Automatic posting to the property’s YouTube channel, YouTube Shorts, and TikTok</li>
            <li>Replace website stock photos with Red Road Commons photography</li>
            <li>AI media upgrades and lifestyle videos</li>
            <li>Server-side conversion tracking</li>
          </ul>
        </div>
      ) : <p>Optional stock-photo replacement on Highmark’s existing website costs {websitePhotoFee} one time.</p>}
    </fieldset>
  );
}

export function RenewalTotal() {
  const { monthlyTotal } = useProduction();
  return <output aria-label="Monthly renewal total">{dollars(monthlyTotal)}/month</output>;
}

export function ScopeApproval() {
  const { setSigned } = useProduction();
  return <section className={paper.approval} aria-labelledby="approval-title">
    <h3 id="approval-title">Agreement approval</h3>
    <p>By signing below, both parties approve the checked items and the terms above.</p>
    <ProductionChecklist />
    <p>One-time tour production total　<strong><ProductionTotal /></strong></p>
    <ConfigurationChecklist />
    <p>Monthly total if renewed　<strong><RenewalTotal /></strong></p>
    <div className={styles.signGrid}>
      <Signatory provider={false} customer="Highmark Residential" onSign={() => setSigned(true)} />
      <Signatory provider onSign={() => setSigned(true)} />
    </div>
    <div className={paper.save}>
      <button type="button" className={styles.button} onClick={() => window.print()}>Print or save PDF</button>
      <span>Save a copy before closing this page to keep your signatures.</span>
    </div>
  </section>;
}
