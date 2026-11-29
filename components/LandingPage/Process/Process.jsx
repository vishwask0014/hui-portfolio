import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import css from "./Process.module.css";

const display = Playfair_Display({
  weight: "500",
  style: "normal",
  subsets: ["latin"],
  display: "swap",
});

const steps = [
  {
    index: "01",
    title: "Discover",
    copy: "What the brand is, who it is for, and what has to change.",
  },
  {
    index: "02",
    title: "Define",
    copy: "One idea, then the identity everything else has to follow.",
  },
  {
    index: "03",
    title: "Make",
    copy: "Pictures, the feed, and the site, built against that idea.",
  },
  {
    index: "04",
    title: "Release",
    copy: "A system you can keep using, not a folder of loose files.",
  },
];

export default function Process() {
  return (
    <section className={css.process} id="process" aria-labelledby="process-title">
      <div className={css.inner}>
        <div className={css.intro}>
          <p className={css.kicker}>Process</p>
          <h2 id="process-title" className={classNames(display.className, css.title)}>
            From first conversation to launch.
          </h2>
          <p className={css.lead}>
            Same team the whole way. Nothing gets handed to a stranger halfway through.
          </p>
        </div>

        <ol className={css.steps}>
          {steps.map((step) => (
            <li className={css.step} key={step.index}>
              <span className={css.index}>{step.index}</span>
              <h3 className={css.name}>{step.title}</h3>
              <p className={css.copy}>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
