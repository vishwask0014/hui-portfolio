"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import css from "./Ribbon.module.css";
import classNames from "classnames";

const words = [
  "Reels & Content",
  "Social Media",
  "Product Shoots",
  "Positing",
  "Strategy",
  "Branding",
  "Websites & UI",
  "Ranking",
];
const loop = Array.from({ length: 4 }, () => words).flat();

function RibbonGroup({ hidden }) {
  return (
    <ul className={css.group} aria-hidden={hidden || undefined}>
      {loop.map((word, index) => (
        <li className={css.item} key={`${word}-${index}`}>
          <span className={classNames(css.word)}>{word}</span>
          <span className={css.mark} aria-hidden="true">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 0C16.9 9.2 22.8 15.1 32 16C22.8 16.9 16.9 22.8 16 32C15.1 22.8 9.2 16.9 0 16C9.2 15.1 15.1 9.2 16 0Z"
                fill="#171717"
              />
            </svg>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Ribbon() {
  const reduce = useReducedMotion();
  const [play, setPlay] = useState(false);

  useEffect(() => {
    setPlay(!reduce);
  }, [reduce]);

  return (
    <section className={css.ribbon} aria-label="Art, design, code, motion, strategy, identity">
      <motion.div
        className={css.track}
        animate={play ? { x: ["0%", "-50%"] } : { x: "0%" }}
        transition={play ? { duration: 64, ease: "linear", repeat: Infinity } : { duration: 0 }}
      >
        <RibbonGroup />
        <RibbonGroup hidden />
      </motion.div>
    </section>
  );
}
