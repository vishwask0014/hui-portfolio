import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
import css from "./Manifesto.module.css";

const display = Playfair_Display({
  weight: "500",
  style: "normal",
  subsets: ["latin"],
  display: "swap",
});

const points = [
  {
    index: "01",
    title: "Identity",
    copy: "A system people recognize before they read the name.",
  },
  {
    index: "02",
    title: "Image",
    copy: "Pictures and motion that belong to the brand, not to a trend.",
  },
  {
    index: "03",
    title: "Interface",
    copy: "A site that behaves like the same idea, and is built to be used.",
  },
];

export default function Manifesto() {
  return (
    <section className={css.manifesto} id="studio" aria-labelledby="manifesto-title">
      <Container className={css.inner}>
        <div className={css.statement}>
          <p className={css.kicker}>Manifesto</p>
          <h2 id="manifesto-title" className={classNames(display.className, css.title)}>
          We believe a brand is a feeling people carry home. HUI Labs blends art, design and code to make that feeling visible — in a mark, a frame, a reel and a website that all speak the same language.
          </h2>
        </div>

        <ul className={css.points}>
          {points.map((point) => (
            <li className={css.point} key={point.index}>
              <span className={css.index}>{point.index}</span>
              <h3 className={css.name}>{point.title}</h3>
              <p className={css.copy}>{point.copy}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
