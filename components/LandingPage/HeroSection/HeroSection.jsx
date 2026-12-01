"use client";

import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
import css from "./HeroSection.module.css";

const display = Playfair_Display({
  weight: "500",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

function ArrowIcon() {
  return (
    <svg className={css.arrow} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3.2 10.8L10.8 3.2M10.8 3.2H5.4M10.8 3.2V8.6"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export default function HeroSection() {
  const googleFormBtn = () => {
    console.log("google form btn");
  };
  return (
    <section className={css.hero} aria-label="Introduction">
      <Container className={css.inner}>
        <div className={css.top}>
          <div className={css.contactPill} onClick={googleFormBtn}>
            <span className={css.dot} aria-hidden="true" />
            <span>Booking projects for Jan 2027</span>
          </div>

          <p className={css.disciplines}>Branding · Design · Development</p>

          {/* Hover panel is reserved for Mohali places — images later */}
          <div className={css.location}>
            <p className={css.locationLabel}>Mohali, IN — Worldwide</p>
            <div className={css.locationPanel} aria-hidden="true" />
          </div>
        </div>

        <div className={css.headline}>
          <h1 className={classNames(display.className, css.title)}>
            <span className={css.brands}>Brands</span>

            <span className={css.peopleRow}>
              <span className={css.people}>People</span>
              <span className={css.studio}>
                An independent studio for brand identity, shoots, social media and websites.
              </span>
            </span>

            <span className={css.remember}>Remember.</span>
          </h1>
        </div>

        <div className={css.bottom}>
          <div className={css.copy}>
            <p className={css.lead}>
              One creative team that thinks, shoots, designs and builds — so your logo, your feed
              and your website finally feel like the same brand.
            </p>
            <div className={css.actions}>
              <a className={css.connect} href="#contact">
                Connect with us
                <ArrowIcon />
              </a>
              <a className={css.work} href="#work">
                See our work
                <ArrowIcon />
              </a>
            </div>
          </div>

          <div className={css.frames}>
            <div className={css.frame} aria-hidden="true" />
            <div className={css.frame} aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
