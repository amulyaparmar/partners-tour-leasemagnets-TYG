"use client";

import { Signatory } from "../../forum/launch-video/proposal";
import styles from "../../forum/launch-video/proposal.module.css";
import paper from "./agreement.module.css";

export function ScopeApproval() {
  return <section className={paper.approval} aria-labelledby="approval-title">
    <h3 id="approval-title">Scope approval</h3>
    <p>By signing below, each representative approves the filming scope. The production fee and dates remain subject to written approval.</p>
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
