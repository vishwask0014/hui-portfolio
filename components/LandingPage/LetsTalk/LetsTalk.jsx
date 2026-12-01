"use client";

import { useState } from "react";
import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
import css from "./LetsTalk.module.css";

const display = Playfair_Display({
  weight: "500",
  style: "normal",
  subsets: ["latin"],
  display: "swap",
});

function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3.2 10.8L10.8 3.2M10.8 3.2H5.4M10.8 3.2V8.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const fields = [
  {
    name: "name",
    label: "Your name",
    type: "text",
    placeholder: "Full name",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "you@brand.com",
    autoComplete: "email",
  },
  {
    name: "brand",
    label: "Brand / Instagram",
    type: "text",
    placeholder: "@yourbrand",
    autoComplete: "organization",
  },
];

export default function LetsTalk() {
  const [sent, setSent] = useState(false);
  const [joined, setJoined] = useState(false);

  return (
    <section className={css.section} id="contact" aria-labelledby="lets-talk-title">
      <Container className={css.inner}>
        <div className={css.top}>
          <div className={css.copy}>
            <p className={css.kicker}>Let&apos;s talk</p>
            <h2 id="lets-talk-title" className={classNames(display.className, css.title)}>
              Got a
              <br />
              brand?
              <br />
              Let&apos;s talk.
            </h2>
            <p className={css.lead}>
              Tell us about your brand — we&apos;ll come back within 24 hours with ideas, a plan and a
              quote.
            </p>
            <div className={css.contacts}>
              <a href="mailto:hello@huilabs.in">Hello@huilabs.in (placeholder)</a>
              <a href="https://wa.me/910000000000">Whatsapp +91 00000 00000 (placeholder)</a>
            </div>
          </div>

          <form
            className={css.card}
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <h3 className={classNames(display.className, css.cardTitle)}>Start a project</h3>
            {fields.map((field) => (
              <label className={css.field} key={field.name}>
                <span>{field.label}</span>
                <input
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  required
                />
              </label>
            ))}
            <button className={css.submit} type="submit">
              <span>{sent ? "Enquiry sent" : "Send enquiry"}</span>
              <ArrowIcon />
            </button>
          </form>
        </div>

        <div className={css.rule} />

        <form
          className={css.letter}
          onSubmit={(event) => {
            event.preventDefault();
            setJoined(true);
          }}
        >
          <div className={css.letterCopy}>
            <h3 className={classNames(display.className, css.letterTitle)}>The Hui Letter</h3>
            <p>One email a month: brand ideas, shoot BTS and new work. No spam. (Placeholder)</p>
          </div>
          <label className={css.subscribe}>
            <span className={css.srOnly}>Email address</span>
            <input type="email" name="letter" placeholder="Your email" autoComplete="email" required />
            <button type="submit">
              <span>{joined ? "Subscribed" : "Subscribe"}</span>
              <ArrowIcon />
            </button>
          </label>
        </form>
      </Container>
    </section>
  );
}
