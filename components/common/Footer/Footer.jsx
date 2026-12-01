import Container from "@/components/common/Container/Container";
import css from "./Footer.module.css";

const links = [
  { label: "About", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

function SparkIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0.4L9.15 6.85L15.6 8L9.15 9.15L8 15.6L6.85 9.15L0.4 8L6.85 6.85L8 0.4Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3.2 10.8L10.8 3.2M10.8 3.2H5.2M10.8 3.2V8.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SocialIcon({ name }) {
  if (name === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 19c-4 1.2-4-2-6-2m12 4v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.4 2.1 5.4 2.4 5.4 2.4a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 8.8c0 4.7 2.8 5.7 5.5 6a2.7 2.7 0 0 0-.8 2.1V21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 10.5V16.5M8 7.6v.1M12 16.5v-3.6a2 2 0 0 1 4 0v3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "X") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.orb} aria-hidden="true" />
      <Container className={css.inner}>
        <div className={css.top}>
          <div className={css.brand}>
            <span className={css.mark} aria-hidden="true">
              <SparkIcon />
            </span>
            <a href="/" aria-label="HUI Labs home">
              <img src="/logo-dark.svg" alt="" width={92} height={50} className={css.logo} />
            </a>
            <p className={css.statement}>
              Turning ideas into <span>impactful</span> digital experiences.
            </p>
            <p className={css.sub}>Design. Develop. Innovate.</p>
          </div>

          <div className={css.vRule} aria-hidden="true" />

          <nav className={css.explore} aria-label="Explore">
            <p>Explore</p>
            <ul>
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a className={css.prompt} href="#contact">
            <span className={css.spark} aria-hidden="true">
              <SparkIcon />
            </span>
            <span className={css.promptCopy}>
              <strong>Have a project in mind?</strong>
              <span>Let&apos;s build something amazing together.</span>
            </span>
            <span className={css.go} aria-hidden="true">
              <ArrowIcon />
            </span>
          </a>
        </div>

        <div className={css.line} aria-hidden="true" />

        <div className={css.bottom}>
          <p>© 2026 HUI Labs. All rights reserved.</p>
          <ul className={css.social}>
            {socials.map((item) => (
              <li key={item.label}>
                <a href={item.href} aria-label={item.label} target="_blank" rel="noreferrer">
                  <SocialIcon name={item.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
