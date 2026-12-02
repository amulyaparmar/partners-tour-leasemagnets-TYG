import type { Metadata } from "next";
import Image from "next/image";
import { SampleFilms } from "../../forum/launch-video/proposal";
import { EventQuote } from "./event-quote";
import holidayLogo from "./holiday-logo.png";
import styles from "./proposal.module.css";

type Film = { title: string; id: string; hash?: string; favorite?: boolean };

const montessori = { title: "Montessori x Washington DC", id: "1185269698", hash: "9a07cb6db1" };

const featuredFilms: Film[] = [
  montessori,
  { title: "Coachella", id: "1102625123", hash: "0f28213a8e" },
  { title: "TECHTALIA 2025", id: "1164004635", hash: "1b4b75584f" },
  { title: "Tomorrowland", id: "1102626031", hash: "1cc1068d05" },
];

const creativeFilms: Film[] = [
  { title: "BRUNS", id: "926839356", hash: "74949a395d" },
  { title: "N+1", id: "955212251" },
  montessori,
  { title: "Aermec SpA", id: "926839306", hash: "0a3c80d6d0" },
  { title: "MANGO", id: "926933476", hash: "2453e11941", favorite: true },
];

export const metadata: Metadata = {
  title: "CLS Christmas Party · Event film proposal",
  description: "Event filming, editing and optional interview coverage for Campus Life & Style.",
};

function FilmGrid({ films }: { films: Film[] }) {
  return (
    <div className={styles.filmGrid}>
      {films.map(({ title, id, hash, favorite }) => (
        <figure key={id}>
          <iframe
            title={title + " — Vimeo player"}
            src={`https://player.vimeo.com/video/${id}${hash ? "?h=" + hash : ""}`}
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <figcaption>
            <a href={`https://vimeo.com/${id}${hash ? "/" + hash : ""}`} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
            {favorite && <span>♥ A favorite</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function ClsEventProposal() {
  return (
    <main className={styles.page}>
      <div className={styles.cover}>
        <div className={styles.wrap}>
          <header className={styles.header}>
            <Image src={holidayLogo} alt="Tour and LeaseMagnets" width={138} priority />
            <a href="#quote">Review pricing</a>
          </header>
          <section className={styles.hero}>
            <p>Prepared for Campus Life &amp; Style</p>
            <h1>CLS Christmas Party<span aria-hidden="true" className={styles.tree}>&nbsp;🎄</span></h1>
            <p className={styles.intro}>A film of the December celebration, from the first arrivals to the last toast, for colleagues across Campus Life &amp; Style.</p>
          </section>
        </div>
      </div>
      <div className={styles.wrap}>
        <section className={styles.featuredFilms} id="featured-films" aria-labelledby="featured-films-title">
          <h2 id="featured-films-title">Featured films</h2>
          <FilmGrid films={featuredFilms} />
        </section>
        <section className={styles.content} aria-labelledby="coverage-title">
          <div>
            <h2 id="coverage-title">Filming the December party</h2>
            <article className={styles.option}>
              <h3>On the night</h3>
              <p>We’ll film the room before guests arrive, then capture greetings, candid moments and the toasts Lauren flags on the evening’s schedule.</p>
            </article>
            <article className={styles.option}>
              <h3>The party film</h3>
              <p>The standard edit brings the evening’s highlights together in a party recap. With the optional documentary edit, we’ll build the film around the team’s own words, weaving audio from the toasts through candid scenes. With the interview add-on, guests can also share a year-end reflection on camera.</p>
            </article>
          </div>
          <aside className={styles.sample} aria-labelledby="sample-title">
            <h2 id="sample-title">Previous work with CLS</h2>
            <SampleFilms clsOnly />
          </aside>
        </section>
        <EventQuote />
        <section className={styles.creativeWork} id="creative-work" aria-labelledby="creative-work-title">
          <h2 id="creative-work-title">Filmed and co-edited by the suggested videographer</h2>
          <FilmGrid films={creativeFilms} />
          <a href="#quote">Back to the quote ↑</a>
        </section>
      </div>
    </main>
  );
}
