"use client";

import { useEffect, useState } from "react";
import { Playfair_Display } from "next/font/google";
import classNames from "classnames";
import Container from "@/components/common/Container/Container";
import css from "./MoodBoards.module.css";

const display = Playfair_Display({
  weight: "500",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const tabs = [
  { id: "all", label: "All" },
  { id: "shoots", label: "Shoots" },
  { id: "branding", label: "Branding" },
  { id: "social", label: "Social" },
  { id: "campaigns", label: "Campaigns" },
];

const works = [
  {
    id: "matcha",
    title: "Matcha café identity",
    category: "branding",
    span: "spanHalf",
    h: "hLg",
    featured: true,
  },
  {
    id: "skincare",
    title: "Skincare packaging",
    category: "shoots",
    span: "spanHalf",
    h: "hLg",
    featured: true,
  },
  {
    id: "studio",
    title: "Studio gear",
    category: "shoots",
    span: "spanThird",
    h: "hMd",
    featured: true,
  },
  {
    id: "faces",
    title: "Every face tells a story",
    category: "social",
    span: "spanThird",
    h: "hSm",
    featured: true,
  },
  {
    id: "retention",
    title: "Audience retention",
    category: "campaigns",
    span: "spanThird",
    h: "hMd",
    featured: true,
  },
  {
    id: "lookbook",
    title: "Summer lookbook",
    category: "shoots",
    span: "spanThird",
    h: "hSm",
    featured: false,
  },
  {
    id: "marks",
    title: "Colour & mark system",
    category: "branding",
    span: "spanThird",
    h: "hMd",
    featured: false,
  },
  {
    id: "reel",
    title: "Reel covers",
    category: "social",
    span: "spanHalf",
    h: "hLg",
    featured: false,
  },
  {
    id: "launch",
    title: "Launch weekend",
    category: "campaigns",
    span: "spanHalf",
    h: "hLg",
    featured: false,
  },
];

const heightWeight = { hSm: 1, hMd: 1.28, hLg: 1.6 };

const skins = {
  matcha: "bg-transparent",
  skincare: "bg-[#b7e6f8]",
  studio: "bg-[#1a0c09]",
  faces: "bg-[#141414]",
  retention: "bg-[#c5e6f6]",
  lookbook: "bg-[#e6d3c2]",
  marks: "bg-[#f3efe6]",
  reel: "bg-[#111111]",
  launch: "bg-[#c8f36a]",
};

function useColumnCount() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setCount(width < 700 ? 1 : width < 1100 ? 2 : 3);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
}

function pack(items, count) {
  const size = Math.max(1, Math.min(count, items.length));
  const columns = Array.from({ length: size }, () => []);

  items.forEach((item) => {
    let target = 0;
    for (let index = 1; index < columns.length; index += 1) {
      if (columnWeight(columns[index]) < columnWeight(columns[target])) target = index;
    }
    columns[target].push(item);
  });

  return columns;
}

function columnWeight(column) {
  return column.reduce((sum, item) => sum + (heightWeight[item.h] || 1), 0);
}

function BoardCard({ work, span, varied }) {
  return (
    <article className={classNames(css.card, css[span])}>
      <div className={classNames(css.frame, skins[work.id], varied && css[work.h])}>
        <BoardArt id={work.id} />
      </div>
      <h3 className="m-0 text-[12px] leading-none font-medium tracking-[0.14em] text-[#f3f0e8] uppercase">
        {work.title}
      </h3>
    </article>
  );
}

function BoardArt({ id }) {
  switch (id) {
    case "matcha":
      return <MatchaArt />;
    case "skincare":
      return <SkincareArt />;
    case "studio":
      return <StudioArt />;
    case "faces":
      return <FacesArt />;
    case "retention":
      return <RetentionArt />;
    case "lookbook":
      return <LookbookArt />;
    case "marks":
      return <MarksArt />;
    case "reel":
      return <ReelArt />;
    case "launch":
      return <LaunchArt />;
    default:
      return null;
  }
}

function MatchaArt() {
  return (
    <div className={classNames(css.art, css.collage)} aria-hidden="true">
      <div className={css.mosaicRow}>
        <div className={css.tile}>
          <CupTile />
        </div>
        <div className={classNames(css.tile, css.wordTile)}>
          <span className={display.className}>
            mote
            <br />
            matcha
          </span>
        </div>
        <div className={css.tile}>
          <SipTile />
        </div>
      </div>
      <div className={css.mosaicRow}>
        <div className={css.tile}>
          <PourTile />
        </div>
        <div className={css.tile}>
          <BagTile />
        </div>
        <div className={css.tile}>
          <ShopTile />
        </div>
      </div>
    </div>
  );
}

function CupTile() {
  return (
    <svg className={css.tileSvg} viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="220" fill="#f4f0e6" />
      <rect x="62" y="58" width="76" height="124" rx="7" fill="#fbfaf7" />
      <ellipse cx="100" cy="58" rx="44" ry="11" fill="#ffffff" />
      <rect x="94" y="34" width="12" height="22" rx="3" fill="#f7f4ee" />
      <circle cx="100" cy="118" r="24" fill="#c6e34e" />
      <text
        x="100"
        y="122"
        textAnchor="middle"
        fill="#1d3312"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="11"
        fontWeight="700"
      >
        mote
      </text>
    </svg>
  );
}

function SipTile() {
  return (
    <svg className={css.tileSvg} viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="220" fill="#c6e34c" />
      <ellipse cx="104" cy="118" rx="52" ry="58" fill="#1b140f" />
      <ellipse cx="100" cy="132" rx="40" ry="46" fill="#c68642" />
      <path
        d="M58 112c8-40 28-62 46-62 16 0 34 18 42 52-16-10-28-8-42-4-16 4-32 2-46 14z"
        fill="#1b140f"
      />
      <ellipse cx="84" cy="132" rx="3.2" ry="3.8" fill="#1b140f" />
      <ellipse cx="114" cy="132" rx="3.2" ry="3.8" fill="#1b140f" />
      <path
        d="M90 154q12 10 24 0"
        stroke="#8a4632"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="118" y="156" width="34" height="42" rx="5" fill="#f7f4ee" />
      <circle cx="135" cy="172" r="7" fill="#c6e34c" />
      <rect
        x="128"
        y="78"
        width="5"
        height="86"
        rx="2.5"
        fill="#f6f3ea"
        transform="rotate(8 130 120)"
      />
    </svg>
  );
}

function PourTile() {
  return (
    <svg className={css.tileSvg} viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="220" fill="#143226" />
      <g transform="rotate(-28 78 78)">
        <rect x="46" y="34" width="68" height="92" rx="6" fill="#f6f3ea" />
        <ellipse cx="80" cy="34" rx="36" ry="9" fill="#ffffff" />
        <circle cx="80" cy="78" r="16" fill="#c6e34e" />
      </g>
      <rect x="112" y="92" width="9" height="62" rx="4" fill="#d4ee5c" />
      <rect x="92" y="148" width="62" height="46" rx="6" fill="#f7f4ee" />
      <circle cx="123" cy="168" r="10" fill="#c6e34e" />
    </svg>
  );
}

function BagTile() {
  return (
    <svg className={css.tileSvg} viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="220" fill="#d7f06a" />
      <path d="M74 104V78q26-30 52 0v26" fill="none" stroke="#1d3310" strokeWidth="6" />
      <rect x="48" y="100" width="104" height="96" rx="10" fill="#eaf7b0" />
      <text
        x="100"
        y="142"
        textAnchor="middle"
        fill="#1d3310"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="20"
      >
        mote
      </text>
      <text
        x="100"
        y="166"
        textAnchor="middle"
        fill="#1d3310"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="20"
      >
        matcha
      </text>
    </svg>
  );
}

function ShopTile() {
  return (
    <svg className={css.tileSvg} viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="220" fill="#d5d0c4" />
      <rect width="200" height="86" fill="#8eaa96" />
      <text
        x="100"
        y="58"
        textAnchor="middle"
        fill="#1d3310"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="13"
        fontWeight="700"
      >
        mote matcha
      </text>
      <rect x="22" y="78" width="156" height="142" fill="#f7f3ea" />
      <defs>
        <pattern id="matcha-awning" width="18" height="24" patternUnits="userSpaceOnUse">
          <rect width="9" height="24" fill="#1d3310" />
          <rect x="9" width="9" height="24" fill="#d7f06a" />
        </pattern>
      </defs>
      <rect x="22" y="78" width="156" height="24" fill="url(#matcha-awning)" />
      <rect
        x="46"
        y="122"
        width="108"
        height="68"
        fill="#c5d7b0"
        stroke="#1d3310"
        strokeWidth="4"
      />
      <path d="M100 122v68" stroke="#1d3310" strokeWidth="3" />
    </svg>
  );
}

function SkincareArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg, display.className)}
      viewBox="0 0 640 390"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sk-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8ecff2" />
          <stop offset="48%" stopColor="#e7f7ff" />
          <stop offset="100%" stopColor="#b5e4f8" />
        </linearGradient>
        <linearGradient id="sk-jar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8edfc" />
          <stop offset="100%" stopColor="#5ebfe6" />
        </linearGradient>
        <linearGradient id="sk-pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc0d8" />
          <stop offset="100%" stopColor="#ff7eae" />
        </linearGradient>
        <linearGradient id="sk-lilac" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3ecff" />
          <stop offset="100%" stopColor="#b7a4ee" />
        </linearGradient>
      </defs>
      <rect width="640" height="390" fill="url(#sk-sky)" />
      <ellipse cx="500" cy="118" rx="58" ry="58" fill="none" stroke="#d5f8d8" strokeWidth="16" />
      <g transform="rotate(-16 188 120)">
        <rect x="156" y="36" width="64" height="168" rx="32" fill="url(#sk-pink)" />
        <text
          x="188"
          y="124"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize="22"
          fontStyle="italic"
          transform="rotate(-90 188 124)"
        >
          milo
        </text>
      </g>
      <g transform="rotate(16 513 189)">
        <rect x="476" y="64" width="74" height="250" rx="37" fill="url(#sk-lilac)" />
        <text
          x="513"
          y="200"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize="26"
          fontStyle="italic"
          transform="rotate(-90 513 200)"
        >
          milo
        </text>
      </g>
      <rect
        x="36"
        y="228"
        width="176"
        height="112"
        rx="28"
        fill="#f6a8c6"
        transform="rotate(-8 124 284)"
      />
      <ellipse cx="250" cy="318" rx="108" ry="16" fill="#2a6e88" opacity="0.16" />
      <rect x="156" y="132" width="188" height="162" rx="26" fill="url(#sk-jar)" />
      <ellipse cx="250" cy="136" rx="102" ry="26" fill="#e9f8ff" />
      <ellipse cx="250" cy="292" rx="96" ry="18" fill="#49b4d8" />
      <text x="250" y="214" textAnchor="middle" fill="#fff" fontSize="54" fontStyle="italic">
        milo
      </text>
      <text
        x="250"
        y="240"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="12"
        style={{ letterSpacing: "1.5px" }}
      >
        GEL CREAM
      </text>
      <ellipse cx="318" cy="338" rx="74" ry="24" fill="#b7e4f6" />
      <ellipse cx="312" cy="332" rx="36" ry="12" fill="#f4fbff" />
      <g transform="rotate(-22 430 318)">
        <rect x="406" y="268" width="48" height="104" rx="24" fill="#d4c6f6" />
      </g>
    </svg>
  );
}

function StudioArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg)}
      viewBox="0 0 640 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="st-glow" cx="30%" cy="82%" r="70%">
          <stop offset="0%" stopColor="#ffb15a" />
          <stop offset="26%" stopColor="#ff6a1a" />
          <stop offset="58%" stopColor="#7a2610" />
          <stop offset="100%" stopColor="#120c0a" />
        </radialGradient>
      </defs>
      <rect width="640" height="460" fill="url(#st-glow)" />
      <g transform="translate(132 108)">
        <rect x="78" y="8" width="96" height="40" rx="7" fill="#1a1a1a" />
        <rect x="24" y="40" width="320" height="196" rx="20" fill="#141414" />
        <rect
          x="24"
          y="40"
          width="320"
          height="196"
          rx="20"
          fill="none"
          stroke="#2c2c2c"
          strokeWidth="4"
        />
        <circle cx="176" cy="140" r="68" fill="#0c0c0c" />
        <circle cx="176" cy="140" r="50" fill="#1c2830" />
        <circle cx="176" cy="140" r="28" fill="#0d1418" />
        <circle cx="160" cy="124" r="9" fill="#ffffff" opacity="0.4" />
        <rect x="328" y="86" width="40" height="74" rx="7" fill="#0c0c0c" />
        <circle cx="52" cy="72" r="7" fill="#3a3a3a" />
      </g>
    </svg>
  );
}

function FacesArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg, display.className)}
      viewBox="0 0 640 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fa-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c3c3c" />
          <stop offset="100%" stopColor="#121212" />
        </linearGradient>
      </defs>
      <rect width="640" height="460" fill="url(#fa-bg)" />
      <g stroke="#ffffff" strokeOpacity="0.16" fill="none">
        <path d="M0 78 H640" strokeWidth="3" />
        <path d="M0 132 H640" strokeWidth="2" />
        <path d="M0 188 H640" strokeWidth="1.5" />
      </g>
      <g transform="translate(48 168)">
        <ellipse cx="78" cy="62" rx="34" ry="40" fill="#6d6864" />
        <path d="M18 108c18-16 42-22 64-16 20 6 36 8 52 20l18 150H0Z" fill="#3a3836" />
      </g>
      <g transform="translate(250 150)">
        <ellipse cx="130" cy="70" rx="40" ry="46" fill="#8c8680" />
        <path d="M36 124c28-22 70-30 104-18 28 10 48 16 70 34l22 170H16Z" fill="#d9d4cc" />
        <path d="M78 150c20 28 58 30 86 4l10 156H70Z" fill="#b7b1a9" />
      </g>
      <circle cx="392" cy="214" r="96" fill="#e10600" />
      <text
        x="392"
        y="188"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="16"
      >
        Every
      </text>
      <text
        x="392"
        y="210"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="16"
      >
        face tells a
      </text>
      <text x="392" y="246" textAnchor="middle" fill="#fff" fontSize="32" fontStyle="italic">
        Story.
      </text>
    </svg>
  );
}

function RetentionArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg)}
      viewBox="0 0 640 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="re-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7f1fb" />
          <stop offset="100%" stopColor="#8ec8ea" />
        </linearGradient>
      </defs>
      <rect width="640" height="460" fill="url(#re-sky)" />
      <g fill="#ffffff" opacity="0.92">
        <ellipse cx="120" cy="300" rx="90" ry="32" />
        <ellipse cx="180" cy="286" rx="54" ry="26" />
        <ellipse cx="430" cy="250" rx="100" ry="34" />
        <ellipse cx="500" cy="236" rx="60" ry="26" />
        <ellipse cx="300" cy="340" rx="80" ry="26" />
      </g>
      <text
        x="36"
        y="78"
        fill="#1b2430"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="28"
        fontWeight="700"
      >
        Audience Retention:
      </text>
      <text
        x="36"
        y="114"
        fill="#1b2430"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="28"
        fontWeight="700"
      >
        the Ranking Tweak!
      </text>
      <path
        d="M36 390 C 140 382, 180 300, 230 286 S 340 210, 410 176 S 520 110, 600 86"
        fill="none"
        stroke="#1c2430"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g fill="#1c2430" fontFamily="Arial, Helvetica, sans-serif" fontSize="14">
        <circle cx="230" cy="286" r="6" />
        <text x="242" y="282">
          Week 1
        </text>
        <circle cx="410" cy="176" r="6" />
        <text x="422" y="172">
          Week 2
        </text>
        <circle cx="548" cy="108" r="6" />
        <text x="500" y="96">
          Week 3
        </text>
      </g>
      <rect x="548" y="36" width="56" height="38" rx="10" fill="#ff2b2b" />
      <polygon points="568,48 568,64 586,56" fill="#fff" />
    </svg>
  );
}

function LookbookArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg, display.className)}
      viewBox="0 0 640 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="640" height="460" fill="#e7d5c3" />
      <rect width="360" height="460" fill="#2a211c" />
      <path
        d="M150 150c40-20 70-10 78 24 20 70 8 150-6 210H86c-8-70-18-140 0-190 10-28 28-52 64-44z"
        fill="#c9845a"
      />
      <path
        d="M112 168c18-48 52-70 78-46 8 8 10 20 6 34-22-6-48 4-62 28-8 14-14 8-22-16z"
        fill="#1a120e"
      />
      <path d="M118 250h90l18 160H96Z" fill="#f4efe6" />
      <text
        x="430"
        y="200"
        fill="#2a211c"
        fontSize="22"
        fontFamily="Arial, Helvetica, sans-serif"
        style={{ letterSpacing: "3px" }}
      >
        LOOK
      </text>
      <text x="414" y="290" fill="#2a211c" fontSize="92" fontStyle="italic">
        07
      </text>
    </svg>
  );
}

function MarksArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg, display.className)}
      viewBox="0 0 640 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="640" height="460" fill="#f3efe6" />
      <text x="48" y="210" fill="#171717" fontSize="120" fontStyle="italic">
        Aa
      </text>
      <circle cx="360" cy="300" r="36" fill="#171717" />
      <circle cx="450" cy="300" r="36" fill="#c8f36a" />
      <circle cx="540" cy="300" r="36" fill="#f3efe6" stroke="#171717" strokeWidth="3" />
      <text
        x="48"
        y="360"
        fill="#171717"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="14"
        style={{ letterSpacing: "3px" }}
      >
        PRIMARY PALETTE
      </text>
    </svg>
  );
}

function ReelArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg)}
      viewBox="0 0 640 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="640" height="420" fill="#141414" />
      <rect
        x="250"
        y="36"
        width="140"
        height="300"
        rx="24"
        fill="#0e0e0e"
        stroke="#f4f1ea"
        strokeWidth="3"
      />
      <rect x="262" y="58" width="116" height="230" rx="8" fill="#c8f36a" />
      <text
        x="320"
        y="150"
        textAnchor="middle"
        fill="#171717"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="18"
        fontWeight="700"
      >
        NEW
      </text>
      <polygon points="308,176 308,210 338,193" fill="#171717" />
      <circle cx="320" cy="312" r="6" fill="#f4f1ea" />
      <text
        x="48"
        y="220"
        fill="#f4f1ea"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="28"
        fontWeight="700"
      >
        01 / REEL
      </text>
    </svg>
  );
}

function LaunchArt() {
  return (
    <svg
      className={classNames(css.art, css.fillSvg, display.className)}
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="640" height="400" fill="#c8f36a" />
      <text x="48" y="180" fill="#171717" fontSize="92" fontStyle="italic">
        Open
      </text>
      <text x="48" y="250" fill="#171717" fontSize="42">
        this weekend
      </text>
      <rect x="430" y="150" width="150" height="54" rx="27" fill="#171717" />
      <text
        x="505"
        y="184"
        textAnchor="middle"
        fill="#c8f36a"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="16"
        fontWeight="700"
        style={{ letterSpacing: "1.5px" }}
      >
        SAT 12
      </text>
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path
        d="M3.2 10.8 10.8 3.2M10.8 3.2H5.2M10.8 3.2V8.8"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export default function MoodBoards() {
  const [active, setActive] = useState("all");
  const columnCount = useColumnCount();
  const visible = works.filter((work) =>
    active === "all" ? work.featured : work.category === active
  );
  const columns = pack(visible, columnCount);

  const onTabKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === active);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(index + direction + tabs.length) % tabs.length];
    setActive(next.id);
    document.getElementById(`mood-tab-${next.id}`)?.focus();
  };

  return (
    <section className={css.section} id="work" aria-labelledby="moodboards-title">
      <Container className={css.inner}>
        <header className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <p className="mb-5 text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">
              Selected work
            </p>
            <h2
              id="moodboards-title"
              className={classNames(
                display.className,
                "m-0 max-w-[680px] text-[clamp(42px,4.7vw,76px)] leading-[0.9] font-medium tracking-[-0.03em] text-[var(--hui_green)] uppercase"
              )}
            >
              Moodboards
              <br />
              to moments.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter selected work"
            className="flex flex-wrap gap-2 lg:max-w-[520px] lg:justify-end"
            onKeyDown={onTabKeyDown}
          >
            {tabs.map((tab) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`mood-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls="mood-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  className={classNames(
                    "cursor-pointer rounded-full border px-3.5 py-2 text-[13px] leading-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hui_green)]",
                    selected
                      ? "border-[var(--hui_green)] bg-[var(--hui_green)] font-semibold text-[#171717]"
                      : "border-white/30 bg-transparent text-[#f4f1ea] hover:border-white/70"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {active === "all" ? (
          <div
            id="mood-panel"
            role="tabpanel"
            aria-labelledby="mood-tab-all"
            key={active}
            className={classNames(css.board, css.boardAll)}
          >
            <p className="sr-only">{visible.length} projects</p>
            {visible.map((work) => (
              <BoardCard key={work.id} work={work} span={work.span} />
            ))}
          </div>
        ) : (
          <div
            id="mood-panel"
            role="tabpanel"
            aria-labelledby={`mood-tab-${active}`}
            key={active}
            className={classNames(css.pins, columns.length === 1 && css.pinsSingle)}
          >
            <p className="sr-only">{visible.length} projects</p>
            {columns.map((column, index) => (
              <div className={css.pinCol} key={`${active}-${index}`}>
                {column.map((work) => (
                  <BoardCard key={work.id} work={work} span="pin" varied />
                ))}
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setActive("all")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/35 px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#f4f1ea] uppercase transition-colors duration-200 hover:border-[var(--hui_green)] hover:text-[var(--hui_green)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--hui_green)]"
          >
            View all work
            <ArrowIcon />
          </button>
        </div>
      </Container>
    </section>
  );
}
