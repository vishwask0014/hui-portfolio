import classNames from "classnames";
import { Anton, Playfair_Display } from "next/font/google";
import Container from "@/components/common/Container/Container";
import css from "./Services.module.css";
import Image from "next/image";

const display = Playfair_Display({
  weight: "500",
  subsets: ["latin"],
  display: "swap",
});

const poster = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const digital = {
  number: "05 — Digital",
  title: ["Websites &", "Digital Products"],
  info: "Designed and engineered in-house by a UI engineer and developer — from Figma to production code, fast and pixel-true.",
  work: ["UI / UX", "Landing pages", "Webflow · Framer", "React · Next.js"],
  img: "https://picsum.photos/seed/digital/960/720",
};

const data = [
  {
    img: "",
    class: "shoot",
    number: "01 — Shoot",
    title: "Product Shoots",
    info: "Product, food and fashion photography with a cinematic eye — lit, styled and shot on location across the Tricity.",
    work: ["Product stills", "Food styling", "Lookbooks", "Behind-the-scenes"],
  },
  {
    img: "",
    class: "branding",
    number: "02 — Branding",
    title: "Brand Identity",
    info: "Logos, colour, type and packaging systems that make you instantly recognisable.",
    work: ["Logo", "Visual system", "Packaging", "Guidelines"],
  },
  {
    img: "",
    class: "presence",
    number: "03 — Presence",
    title: "Social Media",
    info: "Reels, content calendars and full Instagram management that grows a real community.",
    work: ["Reels", "Content calendar", "Community", "Reporting"],
  },
  {
    img: "",
    number: "04 — Reach",
    class: "reach",
    title: "Campaigns & Discoverability",
    info: "Campaign ideas and storytelling that get your brand noticed, shared and remembered.",
    work: ["Concepts", "Launch campaigns", "Collabs", "Ads creative"],
  },
];

export default function Services() {
  return (
    <section className={css.services} id="services" aria-labelledby="services-title">
      <Container className={css.inner}>
        <header className={css.head}>
          <div className={css.titleContainer}>
            <p className={css.kicker}>Services</p>
            <h2 id="services-title" className={classNames(css.title)}>
              All your brand needs to be seen.
            </h2>
          </div>

          <p className={css.intro}>
            Pick one service or bring us in end-to-end. Every project starts with your brand — not a
            template.
          </p>
        </header>
        <div className={css.gridContainer}>
          {data.map((item) => {
            return (
              <article className={classNames(css.card, css[item.class])} key={item.class}>
                <div className={css.media}>
                  <Image
                    alt=""
                    src={item.img || `https://picsum.photos/seed/${item.class}/960/640`}
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 700px) 55vw, 100vw"
                    className={css.photo}
                  />
                </div>

                <div className={css.body}>
                  <p className={css.number}>{item.number}</p>
                  <h3 className={classNames(display.className, css.cardTitle)}>{item.title}</h3>
                  <p className={css.info}>{item.info}</p>
                  <p className={css.work}>
                    {item.work.map((work, index) => (
                      <span key={work}>
                        {index > 0 ? <span className={css.dot} aria-hidden="true" /> : null}
                        {work}
                      </span>
                    ))}
                  </p>
                </div>
              </article>
            );
          })}


          <article className={css.bigInfoCard}>
            <div className={css.bigInfoCopy}>
              <p className={css.bigInfoNumber}>{digital.number}</p>
              <h3 className={classNames(display.className, css.bigInfoTitle)}>
                {digital.title[0]}
                <br />
                {digital.title[1]}
              </h3>
              <p className={css.bigInfoText}>{digital.info}</p>
              <ul className={css.pills}>
                {digital.work.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>

            <div className={css.bigInfoMedia}>
              <Image
                alt=""
                src={digital.img}
                fill
                sizes="(min-width: 900px) 38vw, 100vw"
                className={css.photo}
              />
              <div className={css.poster}>
                <p className={classNames(display.className, css.posterKicker)}>While Others</p>
                <p className={classNames(poster.className, css.posterBlur)}>Blur</p>
                <p className={css.posterLine}>
                  <span>We make</span>
                  <span>You clear</span>
                </p>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
