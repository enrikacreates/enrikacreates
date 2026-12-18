/**
 * Story services: what Enrika offers in story strategy.
 *
 * Kept out of the site menu on purpose. People arrive by link (the gift
 * one-pagers she sends point here), while the rest of the site speaks to
 * people looking at her product work.
 */

import type { Metadata } from "next";

import s from "./story-services.module.css";

const BOOK_URL = "https://tidycal.com/enrika/30-minute-meeting";
const DESCRIPTION =
  "I help leaders and teams find their stories, shape them and share them. Story systems, workshops and one-on-one story coaching.";

export const metadata: Metadata = {
  title: "Story Services | Enrika Greathouse",
  description: DESCRIPTION,
  alternates: { canonical: "/story-services" },
  openGraph: {
    type: "website",
    url: "/story-services",
    siteName: "Enrika Creates",
    title: "Tell stories that matter",
    description: DESCRIPTION,
    images: ["/assets/hero/share.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tell stories that matter",
    description: DESCRIPTION,
    images: ["/assets/hero/share.jpg"],
  },
};

type Offer = {
  title: string;
  text: string;
  note?: string;
  path: string;
  spot: [number, number, number];
};

const STEPS: Offer[] = [
  {
    title: "1. Audit",
    text: "We look at how stories move through your team today, where they show up and where they get lost.",
    path: "M21 8C13.500 8 8 13.500 8 21C8 28.500 13.500 34 21 34C28.500 34 34 28.500 34 21C34 13.500 28.500 8 21 8ZM30.500 30.500L42 42M15 18H27M15 24H23",
    spot: [21, 21, 13],
  },
  {
    title: "2. Tech + implementation",
    text: "I design your system, set it up and help your people start using it.",
    path: "M6 10H42V33H6ZM18 41H30M24 33V41M14 18L19 22L14 26M23 26H31",
    spot: [24, 21, 12],
  },
  {
    title: "3. Integration",
    text: "It connects with the tools you already use, so story isn’t one more thing to do.",
    path: "M17 31L12.500 35.500C9.500 38.500 4.500 33.500 7.500 30.500L16 22C19 19 23 20.500 24 24M31 17L35.500 12.500C38.500 9.500 43.500 14.500 40.500 17.500L32 26C29 29 25 27.500 24 24",
    spot: [24, 24, 12],
  },
];

const WORKSHOPS: Offer[] = [
  {
    title: "Brand Story DNA Map",
    text: "Find the stories already all around you, then gather them into one shared map your whole team can use.",
    path: "M6 11L18 7L30 11L42 7V37L30 41L18 37L6 41ZM18 7V37M30 11V41M24 20C20 16.500 22 13 24 15.500C26 13 28 16.500 24 20",
    spot: [24, 19, 11],
  },
  {
    title: "Anatomy of a Story",
    text: "Take your story apart and put it back together, so you know what makes people care.",
    note: "With thanks to Bernadette Jiwa, whose Story Scaffold is part of this one.",
    path: "M24 41C6 29 5 18 10 12C15 7 22 9 24 15C26 9 33 7 38 12C43 18 42 29 24 41ZM9 25H17L20 19L25 31L28 25H39",
    spot: [24, 24, 13],
  },
  {
    title: "Story Craft",
    text: "Hands-on time with a real talk, pitch or letter you’re about to share.",
    path: "M7 41L10.500 30L32 8.500L39.500 16L18 37.500ZM27 13.500L34.500 21M10.500 30L18 37.500M27 41H42",
    spot: [30, 18, 12],
  },
];

const GOOD_FOR = [
  "A talk you’re about to give",
  "A pitch, letter or donor story that isn’t landing yet",
  "Your own story, when you’re too close to see it",
];

function OfferCard({ offer }: { offer: Offer }) {
  const [cx, cy, r] = offer.spot;
  return (
    <div className={s.card}>
      <svg className={s.icon} viewBox="0 0 48 48" aria-hidden="true">
        <circle cx={cx} cy={cy} r={r} />
        <path d={offer.path} />
      </svg>
      <h3>{offer.title}</h3>
      <p>{offer.text}</p>
      {offer.note && <p className={s.note}>{offer.note}</p>}
    </div>
  );
}

function BookLink({ children, soft }: { children: string; soft?: boolean }) {
  return (
    <a
      href={BOOK_URL}
      target="_blank"
      rel="noopener"
      className={soft ? `${s.btn} ${s.soft}` : s.btn}
    >
      {children}
    </a>
  );
}

export default function StoryServicesPage() {
  return (
    <main className={s.page}>
      {/* The site loads upright Playfair only; these headings need true italics. */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500&display=swap"
      />

      <div className={s.top}>
        <header className={s.wrap}>
          <a href="/" className={s.logo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/enrikamark2.svg" alt="Enrika" width={104} height={43} />
          </a>
          <nav aria-label="Breadcrumb" className={s.crumbs}>
            <a href="/">Home</a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">Story services</span>
          </nav>
        </header>

        <section className={`${s.wrap} ${s.hero}`}>
          <p className={s.kicker}>Story services</p>
          <h1>Tell stories that matter.</h1>
          <p className={s.lead}>
            Stories are how we connect. Let’s find yours, shape it and share it
            with the people who need to hear it.
          </p>
          <div className={s.actions}>
            <BookLink>Book a call</BookLink>
            <a href="#ways" className={`${s.btn} ${s.soft}`}>
              See how it works
            </a>
          </div>
        </section>
        {/* The last frame of the home page reveal, so this page grows from the same garden. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.garden}
          src="/assets/hero/garden-open.webp"
          alt="Enrika smiling in a collage garden of big green leaves, with a typewriter, a camera, a sewing machine and a hummingbird"
          width={1280}
          height={720}
        />
      </div>

      <section id="ways" className={`${s.wrap} ${s.section}`}>
        <div className={s.intro}>
          <p className={s.eyebrow}>For your whole team</p>
          <h2>A Simple Story System</h2>
          <p>
            A way to find, capture and share stories every week, built into how
            you already work.
          </p>
        </div>
        <div className={s.grid}>
          {STEPS.map((o) => (
            <OfferCard key={o.title} offer={o} />
          ))}
        </div>
        <p className={s.after}>
          Every system is made for the team using it, so it starts with the
          audit. You’ll see a plan before we build anything.
        </p>
      </section>

      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.intro}>
          <p className={s.eyebrow}>For leaders and small groups</p>
          <h2>Three story workshops</h2>
          <p>Take one or all three. Each one stands on its own.</p>
        </div>
        <div className={s.grid}>
          {WORKSHOPS.map((o) => (
            <OfferCard key={o.title} offer={o} />
          ))}
        </div>
      </section>

      <section className={s.wrap}>
        <div className={s.coaching}>
          <div className={s.coachingText}>
            <p className={s.eyebrow}>À la carte</p>
            <h2>Story coaching</h2>
            <p>
              Bring one story you’re working on. We’ll spend the hour on it
              together, just the two of us.
            </p>
            <ul>
              {GOOD_FOR.map((t) => (
                <li key={t}>
                  <svg viewBox="0 0 26 26" aria-hidden="true">
                    <path d="M13 2L16 10L24 13L16 16L13 24L10 16L2 13L10 10Z" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className={s.price}>
            <p className={s.amount}>
              <strong>$250</strong> <span>an hour</span>
            </p>
            <p>Book one hour, or come back whenever you need another.</p>
            <BookLink soft>Ask about coaching</BookLink>
          </div>
        </div>
      </section>

      <p className={`${s.wrap} ${s.line}`}>
        The story creates the connection, not the packaging around how it’s
        sent.
      </p>

      <section className={`${s.wrap} ${s.close}`}>
        <h2>Not sure where to start?</h2>
        <p>Tell me what you’re working on, and we’ll find what fits.</p>
        <BookLink>Book a call</BookLink>
      </section>
    </main>
  );
}
