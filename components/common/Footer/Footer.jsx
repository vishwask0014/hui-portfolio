"use client";

import { useState } from "react";
import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import css from "./Footer.module.css";

const display = Playfair_Display({
  weight: "500",
  style: "normal",
  subsets: ["latin"],
  display: "swap",
});

const columns = [
  {
    title: "Studio",
    links: [
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Faq", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Mohali, IN", href: "#contact" },
      { label: "Worldwide", href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "#contact" },
      { label: "LinkedIn", href: "#contact" },
    ],
  },
];

export default function Footer() {
  const [sent, setSent] = useState(false);
  const [joined, setJoined] = useState(false);

  return (
    <footer>
      <section className={css.cta} id="contact" aria-labelledby="contact-title">
        <div className={css.ctaInner}>
          <div>
            <p className={css.kicker}>Contact</p>
            <h2 id="contact-title" className={classNames(display.className, css.ctaTitle)}>
              Got a brand?
              <span>Let’s talk.</span>
            </h2>
            <p className={css.ctaLead}>
              Tell us what you are making. We reply with a clear next step, not a pitch deck.
            </p>
            <p className={css.place}>Mohali, IN — Worldwide</p>
          </div>

          <form
            className={css.form}
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Project
              <input name="project" type="text" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={3} required />
            </label>
            <button type="submit">{sent ? "Received" : "Send"}</button>
            {sent ? <p className={css.note}>Thanks. This stays in the browser for now.</p> : null}
          </form>
        </div>

        <form
          className={css.newsletter}
          onSubmit={(event) => {
            event.preventDefault();
            setJoined(true);
          }}
        >
          <label className={css.newsLabel}>
            <span className="sr-only">Email address</span>
            <input type="email" placeholder="Email address" autoComplete="email" required />
          </label>
          <button type="submit">{joined ? "Joined" : "Join"}</button>
        </form>
      </section>

      <div className={css.edge} aria-hidden="true" />

      <div className={css.base}>
        <a href="/" className={css.brand} aria-label="HUI Labs home">
          <img src="/logo-dark.svg" alt="" width={84} height={46} className={css.logo} />
        </a>
        <p className={css.tagline}>Art · Design · Code</p>

        <div className={css.columns}>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p>{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={css.legal}>
          <span>© 2026 HUI Labs</span>
          <span>Mohali, IN — Worldwide</span>
          <span>All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
