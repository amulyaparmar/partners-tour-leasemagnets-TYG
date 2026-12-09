"use client";

import { Signatory } from "../../forum/launch-video/proposal";
import styles from "../../forum/launch-video/proposal.module.css";
import paper from "./agreement.module.css";

export function ScopeApproval({ packageFee }: { packageFee: string }) {
  return <section className={paper.approval} aria-labelledby="approval-title">
    <h3 id="approval-title">Agreement approval</h3>
    <p>By signing below, both parties approve the Red Road Commons launch package for {packageFee} one time. Highmark can decide on software continuation after the included first year.</p>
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
