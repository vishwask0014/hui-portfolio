"use client";

import { useState } from "react";
import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
import css from "./Faq.module.css";

const display = Playfair_Display({
  weight: "500",
  style: "normal",
  subsets: ["latin"],
  display: "swap",
});

const items = [
  {
    question: "How long does a project take?",
    answer:
      "A focused identity is usually a few weeks. A site, a shoot, and the feed together take longer, and we say so before we start.",
  },
  {
    question: "Do you work outside Mohali?",
    answer:
      "Yes. We are based in Mohali and work with people anywhere. Workshops and shoots can happen in person or remote.",
  },
  {
    question: "Can we hire you for one piece only?",
    answer:
      "Yes. A logo, a shoot, or a website can stand alone. The work is stronger when those pieces are allowed to match.",
  },
  {
    question: "What do you need from us to begin?",
    answer:
      "What you sell, who it is for, and any pictures or pages you already have. We will ask for the rest as we go.",
  },
  {
    question: "How do projects start?",
    answer:
      "A short call, then a written scope. We do not begin design until the idea and the edges of the work are agreed.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className={css.faq} id="faq" aria-labelledby="faq-title">
      <Container className={css.inner}>
        <div className={css.intro}>
          <p className={css.kicker}>Faq</p>
          <h2 id="faq-title" className={classNames(display.className, css.title)}>
            Good to know.
          </h2>
          <p className={css.lead}>A few things people ask before we start.</p>
          <a className={css.ask} href="#contact">
            Start a project
          </a>
        </div>

        <div className={css.list}>
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;

            return (
              <div className={css.item} key={item.question}>
                <button
                  type="button"
                  className={css.question}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <span className={classNames(css.icon, isOpen && css.iconOpen)} aria-hidden="true" />
                </button>
                <div id={panelId} className={classNames(css.answer, isOpen && css.answerOpen)} role="region">
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
