import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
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
    copy: "We dig into your brand, audience and competitors to find what makes you different.",
  },
  {
    index: "02",
    title: "Define",
    copy: "Identity, tone of voice and a content plan built around your goals.",
  },
  {
    index: "03",
    title: "Create",
    copy: "We design, shoot, edit and build – in person, on location, across the Tricity.",
  },
  {
    index: "04",
    title: "Grow",
    copy: "We post, manage and optimise every month, with clear reports you can read in two minutes.",
  },
];

function ArrowIcon() {
  return (
    <svg className={css.arrow} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3.2 10.8L10.8 3.2M10.8 3.2H5.4M10.8 3.2V8.6"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function Process() {
  return (
    <section className={css.process} id="process" aria-labelledby="process-title">
      <Container className={css.inner}>
        <div className={css.intro}>
          <p className={css.kicker}>Process</p>
          <h2 id="process-title" className={classNames(display.className, css.title)}>
            How we
            <br />
            work.
          </h2>
          <p className={css.lead}>
            Four clear steps, so you always know what&apos;s next – and what you&apos;re paying for.
          </p>
          <a className={css.cta} href="#contact">
            Book a discovery call
            <ArrowIcon />
          </a>
        </div>

        <ol className={css.steps}>
          {steps.map((step) => (
            <li className={css.step} key={step.index}>
              <span className={classNames(display.className, css.index)}>{step.index}</span>
              <div className={css.detail}>
                <h3 className={classNames(display.className, css.name)}>{step.title}</h3>
                <p className={css.copy}>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
