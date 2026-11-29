import classNames from "classnames";
import css from "./Services.module.css";
import Image from "next/image";
import React from "react";

const data = [
  {
    img: "",
    class: "shoot",
    number: "01 — Shoot",
    title: "Product Shoots",
    info: "Product, food and fashion photography with a cinematic eye — lit, styled and shot on location across the Tricity.",
    work: ["Product", "stills", "Food styling", "Lookbooks", "Behind-the-scenes"],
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
    number: "04 - Reach",
    class: "reach",
    title: "Campaigns & Discoverability",
    info: "Campaign ideas and storytelling that get your brand noticed, shared and remembered.",
    work: ["Concepts", "Launch campaigns", "Collabs", "Ads creative"],
  },
];

export default function Services() {
  return (
    <section className={css.services} id="services" aria-labelledby="services-title">
      <div className={classNames(css.inner, "container-fluid mx-auto xl:container")}>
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
          {data.map((i, index) => {
            return (
              <React.Fragment key={index}>
                <div
                  className={classNames(
                    "relative rounded-3xl bg-[#F4F1E9] p-4 xl:rounded-4xl",
                    css[i.class]
                  )}
                >
                  {/* img */}
                  <div className="relative h-[220px] w-full overflow-hidden rounded-2xl xl:h-[320px] xl:rounded-3xl">
                    <Image
                      alt=""
                      src={i.img || `https://picsum.photos/seed/${i.class}/960/640`}
                      fill
                      sizes="(min-width: 1280px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Content Contianer */}
                  <div>
                    <span>{i.number}</span>
                    <div>
                      <h4>{i.title}</h4>
                      <p>{i.info} </p>
                    </div>

                    <ul className="align-center m-0 mt-4 flex list-disc gap-4 border-t border-[var(--hui_black)] px-0">
                      {i.work.map((item) => (
                        <li key={item} className="ml-4 pl-0">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
