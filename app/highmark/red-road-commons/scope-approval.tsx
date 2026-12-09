"use client";

import { Signatory } from "../../forum/launch-video/proposal";
import styles from "../../forum/launch-video/proposal.module.css";
import paper from "./agreement.module.css";

export function ScopeApproval({ productionFee, proProductionFee, actorFee }: {
  productionFee: string;
  proProductionFee: string;
  actorFee: string;
}) {
  return <section className={paper.approval} aria-labelledby="approval-title">
    <h3 id="approval-title">Agreement approval</h3>
    <p>By signing below, both parties approve the selected production option and the terms above.</p>
    <fieldset className="mb-5">
      <legend className="mb-2 font-semibold">One-time production fee</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <label><input type="radio" name="production-tier" value="standard" /> Standard · {productionFee}</label>
        <label><input type="radio" name="production-tier" value="pro" /> Pro · {proProductionFee}</label>
      </div>
      <label className="mt-3 block"><input type="checkbox" name="professional-actor" /> Add a professional actor · +{actorFee}</label>
    </fieldset>
    <div className={styles.signGrid}>
      <Signatory provider={false} customer="Highmark Residential" />
      <Signatory provider />
    </div>
    <div className={paper.save}>
      <button type="button" className={styles.button} onClick={() => window.print()}>Print or save PDF</button>
      <span>Save a copy before closing this page to keep your signatures.</span>
    </div>
  </section>;
}
