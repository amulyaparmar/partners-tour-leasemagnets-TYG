"use client";

import { useRef, useState } from "react";
import { Signatory } from "../../forum/launch-video/proposal";
import formStyles from "../../forum/launch-video/proposal.module.css";
import styles from "./proposal.module.css";

const basePrice = 1299;
const previousVideographerRate = 1500;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type Upgrade = { id: string; label: string; price: number; previousPrice?: number; sample?: boolean };
const upgrades: Upgrade[] = [
  { id: "interviews", label: "Optional interview lighting & mics", price: 150, previousPrice: 350 },
  { id: "documentary", label: "Optional More Premium documentary edit", price: 100, previousPrice: 800, sample: true },
  { id: "reel", label: "Optional professional reel edit (40–60 seconds)", price: 150, sample: true },
];

export function EventQuote() {
  const [selected, setSelected] = useState<string[]>([]);
  const [signed, setSigned] = useState(false);
  const sampleDialog = useRef<HTMLDialogElement>(null);
  const [sampleOpen, setSampleOpen] = useState(false);
  const total = upgrades.reduce((sum, option) => selected.includes(option.id) ? sum + option.price : sum, basePrice);

  function sampleLink(label: string) {
    return (
      <a
        href="https://vimeo.com/926839356/74949a395d?fl=pl&fe=sh"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
        aria-label={label + " — watch documentary sample"}
        aria-haspopup="dialog"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !sampleDialog.current) return;
          event.preventDefault();
          sampleDialog.current.showModal();
          setSampleOpen(true);
        }}
      >
        {label}
      </a>
    );
  }

  const samplePlayer = (
    <dialog ref={sampleDialog} className={formStyles.filmDialog} aria-labelledby="documentary-sample-title"
      onClose={() => setSampleOpen(false)}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className={formStyles.filmPanel}>
        <header>
          <h2 id="documentary-sample-title">Documentary film sample</h2>
          <button type="button" onClick={() => sampleDialog.current?.close()}>Close</button>
        </header>
        {sampleOpen && <iframe className="block aspect-video w-full" title="Documentary film sample"
          src="https://player.vimeo.com/video/926839356?h=74949a395d&autoplay=1"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />}
      </div>
    </dialog>
  );

  return (
    <section className={styles.quote} id="quote" aria-labelledby="quote-title">
      <h2 id="quote-title">Christmas party quote</h2>
      <p>Pricing covers one December 2026 party. Lauren and LeaseMagnets will confirm the date, venue, filming hours and delivery schedule before booking.</p>
      <a className={styles.workLink} href="#creative-work">See work filmed and co-edited by the suggested videographer ↓</a>
      <dl className={styles.rates}>
        <div>
          <dt>{sampleLink("Premier documentary videographer")} + base reel edit</dt>
          <dd>
            <span className="sr-only">Previous videographer rate </span><del>{currency.format(previousVideographerRate)}</del>
            <span className="sr-only"> Proposed base price </span>{currency.format(basePrice)}
          </dd>
        </div>
        {upgrades.map(option => <div key={option.id}>
          <dt>{option.sample ? sampleLink(option.label) : option.label}</dt>
          <dd>
            {option.previousPrice !== undefined && <>
              <span className="sr-only">Previously </span><del>+{currency.format(option.previousPrice)}</del>
              <span className="sr-only"> Now </span>
            </>}
            +{currency.format(option.price)}
          </dd>
        </div>)}
      </dl>
      <p className={styles.conference}>The original quote listed on-site filming at $1,200 and the standard party recap edit at $800.</p>
      {samplePlayer}
      {upgrades.map(option => <label key={option.id} className={styles.addOn}>
        <input type="checkbox" checked={selected.includes(option.id)} disabled={signed} onChange={event => {
          const checked = event.currentTarget.checked;
          setSelected(previous => checked ? [...previous, option.id] : previous.filter(id => id !== option.id));
        }} />
        {option.label} (+{currency.format(option.price)})
      </label>)}
      <div className={styles.total}>
        <span>Christmas party total</span>
        <strong aria-live="polite">{currency.format(total)}</strong>
      </div>
      <p className={styles.conference}>We’ll quote the March Legacy Conference separately.</p>
      <h2 className={styles.signHeading}>Signatures</h2>
      <p>By signing, each party approves the Christmas party scope and selected total above. Print or save a PDF to keep a copy with the signatures entered on this device.</p>
      <div className={formStyles.signGrid}>
        <Signatory provider onSign={() => setSigned(true)} />
        <Signatory provider={false} customer="Campus Life & Style" onSign={() => setSigned(true)} />
      </div>
      <button className={formStyles.button} type="button" onClick={() => window.print()}>Print or save PDF</button>
    </section>
  );
}
