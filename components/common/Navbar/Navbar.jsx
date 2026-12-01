"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
import css from "./Navbar.module.css";

const menuLinks = [
  { index: "01", label: "Work", href: "#work" },
  { index: "02", label: "Studio", href: "#studio" },
  { index: "03", label: "Services", href: "#services" },
  { index: "04", label: "Process", href: "#process" },
  { index: "05", label: "Contact", href: "#contact" },
];

function ArrowIcon() {
  return (
    <svg className={css.arrow} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4 14L14 4M14 4H6.5M14 4V11.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);

  openRef.current = open;

  useEffect(() => {
    let lastY = window.scrollY;
    let accum = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      if (openRef.current || y <= 8) {
        accum = 0;
        setHidden(false);
        return;
      }

      if ((accum > 0 && delta < 0) || (accum < 0 && delta > 0)) accum = 0;
      accum += delta;

      if (accum > 16) setHidden(true);
      else if (accum < -16) setHidden(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = open ? "hidden" : "";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggleMenu = () => {
    setHidden(false);
    setOpen((value) => !value);
  };

  const closeMenu = () => setOpen(false);

  return (
    <>
      <div className={css.navSpace} aria-hidden="true" />

      <header className={classNames(css.bar, hidden && !open && css.barHidden)}>
        <Container className={css.pill} padded={false}>
          <button
            type="button"
            className={classNames(css.burger, open && css.burgerOpen)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>

          <a href="/" className={css.logo}>
            <Image src="/logo.svg" alt="HUI Labs" width={74} height={40} priority />
          </a>

          <div className={css.actions}>
            <a className={classNames("primaryBtn", "smallBtn", css.reach)} href="#contact">
              Reach Us
            </a>
            <a className={css.hire} href="#contact">
              Hire Us
            </a>
          </div>
        </Container>
      </header>

      <div
        id="site-menu"
        className={classNames(css.menu, open && css.menuOpen)}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className={css.menuInner}>
          <div className={css.menuGrid}>
            <nav aria-label="Primary">
              <ul className={css.linkList}>
                {menuLinks.map((link) => (
                  <li key={link.href}>
                    <a className={css.link} href={link.href} onClick={closeMenu}>
                      <span className={css.index}>{link.index}</span>
                      <span className={css.label}>{link.label}</span>
                      <ArrowIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <aside className={css.aside}>
              <p className={css.kicker}>
                <span className={css.dot} aria-hidden="true" />
                Booking projects for Jan 2027
              </p>
              <p className={css.asideTitle}>
                Brands people <em>remember.</em>
              </p>
              <p className={css.asideCopy}>
                An independent studio for brand identity, shoots, social media and websites.
              </p>
            </aside>
          </div>

          <div className={css.menuFoot}>
            <span>Mohali, IN — Worldwide</span>
            <span>Art · Design · Code</span>
            <a href="#contact" onClick={closeMenu}>
              Start a project
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
