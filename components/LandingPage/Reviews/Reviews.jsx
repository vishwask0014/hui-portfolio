import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
import css from "./Reviews.module.css";

const display = Playfair_Display({
  weight: ["500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const featured = {
  quote:
    "“Sample quote — they turned a rough idea into a brand people actually stop scrolling for.”",
  name: "Client name",
  role: "Founder, Sample Brand",
};

const quotes = [
  {
    quote:
      "“Sample quote — the shoot day was calm, fast and the photos sold out our launch.”",
    name: "Client name",
    role: "Owner, Sample Café",
  },
  {
    quote: "“Sample quote — our Instagram finally looks like the brand we had in our heads.”",
    name: "Client name",
    role: "Co-founder, Sample Label",
  },
];

function Sparkle() {
  return (
    <svg className={css.spark} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 1.1c.32 3.9.78 6.15 2.26 7.64 1.49 1.48 3.74 1.94 7.64 2.26-3.9.32-6.15.78-7.64 2.26-1.48 1.49-1.94 3.74-2.26 7.64-.32-3.9-.78-6.15-2.26-7.64C8.25 11.82 6 11.36 2.1 11.04c3.9-.32 6.15-.78 7.64-2.26C11.22 7.25 11.68 5 12 1.1z"
      />
    </svg>
  );
}

function Person({ name, role, tone }) {
  return (
    <footer className={css.person}>
      <span className={classNames(css.avatar, tone === "lime" && css.avatarLime)} aria-hidden="true" />
      <span>
        <span className={css.name}>{name}</span>
        <span className={css.role}>{role}</span>
      </span>
    </footer>
  );
}

export default function Reviews() {
  return (
    <section className={css.reviews} id="reviews" aria-labelledby="reviews-title">
      <Container className={css.inner}>
        <header className={css.head}>
          <div className={css.intro}>
            <p className={css.kicker}>Kind words · Sample</p>
            <h2 id="reviews-title" className={classNames(display.className, css.title)}>
              Words from
              <br />
              the work.
            </h2>
          </div>
          <p className={css.note}>
            Sample testimonials for layout only — replace with real quotes from your clients.
          </p>
        </header>

        <div className={css.board}>
          <article className={css.featured}>
            <Sparkle />
            <blockquote className={classNames(display.className, css.quote, css.featuredQuote)}>
              {featured.quote}
            </blockquote>
            <Person name={featured.name} role={featured.role} tone="lime" />
          </article>

          <div className={css.stack}>
            {quotes.map((item) => (
              <article className={css.card} key={item.role}>
                <p className={css.label}>Sample testimonial</p>
                <blockquote className={classNames(display.className, css.quote, css.cardQuote)}>
                  {item.quote}
                </blockquote>
                <Person name={item.name} role={item.role} />
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
