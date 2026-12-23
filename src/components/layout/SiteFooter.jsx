import { Link } from "react-router-dom";
import { navigation, profile } from "../../data/portfolio.js";
import ArrowIcon from "../icons/ArrowIcon.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#0f1016] px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-310">
        <div className="grid gap-8 border-b border-white/8 py-9 sm:gap-9 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:gap-10 md:py-10 lg:gap-16">
          <Reveal variant="fromLeft">
            <Link
              aria-label={`${profile.name} home`}
              className="font-sans text-[17px] font-bold tracking-[-0.08em] text-paper"
              to="/"
            >
              {profile.initials}<span className="text-lilac">.</span>
            </Link>
            <h2 className="mt-3 text-[13px] font-medium text-paper/75">
              {profile.name}
            </h2>
            <p className="mt-2 max-w-75 text-[12px] leading-6 text-paper/45">
              {profile.footerNote}
            </p>
          </Reveal>

          <Reveal as="div" variant="rise">
            <nav aria-label="Footer navigation">
              <SectionLabel className="mb-4 text-[9px]!">NAVIGATION</SectionLabel>
              <ul className="flex flex-col items-start gap-3">
                {navigation.map((item) => (
                  <li key={item.to} className="text-[11px]">
                    <Link className="footer-link" to={item.to}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal variant="fromRight">
            <nav aria-label="Social links">
              <SectionLabel className="mb-4 text-[9px]!">SOCIAL</SectionLabel>
              <div className="flex flex-col items-start gap-3">
                <SocialLink href={profile.github} label="GitHub" />
                <SocialLink href={profile.linkedIn} label="LinkedIn" />
              </div>
            </nav>
          </Reveal>
        </div>

        <Reveal className="border-t border-white/8 py-6" variant="fade">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <Link
              aria-label={`${profile.name} home`}
              className="shrink-0 font-sans text-[17px] font-bold tracking-[-0.08em] text-paper"
              to="/"
            >
              {profile.initials}<span className="text-lilac">.</span>
            </Link>
            <p className="text-[11px] text-paper/40">
              Backend-focused. Full-stack capable. Product minded.
            </p>
            <a
              className="text-[11px] text-paper/50 transition-colors hover:text-lilac"
              href={`mailto:${profile.email}`}
            >
              {profile.email} <span className="ml-1 text-lilac">↗</span>
            </a>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-paper/30">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

function SocialLink({ href, label }) {
  return (
    <a
      className="inline-flex items-center gap-1.5 text-[11px] text-paper/55 transition-colors hover:text-lilac"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {label}
      <ArrowIcon className="h-3.5 w-3.5 -rotate-45" />
    </a>
  );
}
