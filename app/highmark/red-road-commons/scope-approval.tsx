"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Signatory } from "../../forum/launch-video/proposal";
import styles from "../../forum/launch-video/proposal.module.css";
import paper from "./agreement.module.css";
import { dollars, monthlyAdViews, monthlyPrices, productionPrices } from "./production-prices";
import { TourBubblePreview } from "./tour-bubble-preview";

function useQuoteState() {
  const [videographer, setVideographer] = useState(false);
  const [actor, setActor] = useState(false);
  const [software, setSoftware] = useState(true);
  const [website, setWebsite] = useState(true);
  const [signed, setSigned] = useState(false);
  const total = productionPrices.selfSetup
    + (videographer ? productionPrices.videographer : 0)
    + (actor ? productionPrices.actor : 0);
  const monthlyTotal = (software ? monthlyPrices.software : 0) + (website ? monthlyPrices.website : 0);
  return {
    videographer, setVideographer, actor, setActor, total,
    software, setSoftware, website, setWebsite, monthlyTotal, signed, setSigned,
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
  </fieldset>;
}

export function ProductionTotal() {
  const { total } = useProduction();
  return <output aria-label="One-time tour production total">{dollars(total)}</output>;
}

export function ConfigurationChecklist({ showPreview = false }: { showPreview?: boolean }) {
  const { software, setSoftware, website, setWebsite, signed } = useProduction();
  return (
    <fieldset className={`${paper.productionChecklist} ${paper.configuration}`}>
      <legend>LeaseMagnets configuration</legend>
      <p>First year included. Select services to see your monthly price if you renew.</p>
      <label>
        <input type="checkbox" checked={software} disabled={signed} onChange={e => setSoftware(e.target.checked)} />
        <span>LeaseMagnets video tour and leasing agent<small>Includes {monthlyAdViews} video ad views per month.</small></span>
        <b>{dollars(monthlyPrices.software)}/mo</b>
      </label>
      {showPreview && <TourBubblePreview />}
      <label>
        <input type="checkbox" checked={website} disabled={signed} onChange={e => setWebsite(e.target.checked)} />
        <span>LeaseMagnets website</span><b>{dollars(monthlyPrices.website)}/mo</b>
      </label>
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
