"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Signatory } from "../../forum/launch-video/proposal";
import styles from "../../forum/launch-video/proposal.module.css";
import paper from "./agreement.module.css";
import { dollars, productionPrices } from "./production-prices";

function useQuoteState() {
  const [videographer, setVideographer] = useState(false);
  const [actor, setActor] = useState(false);
  const [signed, setSigned] = useState(false);
  const total = productionPrices.selfSetup
    + (videographer ? productionPrices.videographer : 0)
    + (actor ? productionPrices.actor : 0);
  return { videographer, setVideographer, actor, setActor, signed, setSigned, total };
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

export function ScopeApproval() {
  const { setSigned } = useProduction();
  return <section className={paper.approval} aria-labelledby="approval-title">
    <h3 id="approval-title">Agreement approval</h3>
    <p>By signing below, both parties approve the checked items and the terms above.</p>
    <ProductionChecklist />
    <p>One-time tour production total　<strong><ProductionTotal /></strong></p>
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
