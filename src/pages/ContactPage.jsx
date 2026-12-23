import PageMeta from "../components/ui/PageMeta.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import ResumeButton from "../components/ui/ResumeButton.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import { profile } from "../data/portfolio.js";

export default function ContactPage() {
  return (
    <>
      <PageMeta
        description={`Get in touch with ${profile.name} about software engineering, backend development, or product work.`}
        title={`Contact — ${profile.name}`}
      />
      <section className="px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12">
        <div className="contact-panel relative mx-auto max-w-[1240px] overflow-hidden rounded-[24px] border border-lilac/20 px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-[76px]">
          <div className="contact-glow pointer-events-none absolute -right-20 -top-56 h-[520px] w-[520px] rounded-full blur-[100px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_0.7fr] lg:gap-20">
            <Reveal variant="fromLeft">
              <SectionLabel className="mb-5">CONTACT</SectionLabel>
              <h1 className="page-title">
                Let&apos;s make
                <br />
                <span className="text-lilac">something useful.</span>
              </h1>
              <p className="mt-6 max-w-[540px] text-[15px] leading-7 text-muted">
                Have a product to build, an integration to untangle, or a
                production system to improve? Send a note and tell me a little
                about it.
              </p>
              <a
                className="button-primary mt-8"
                href={`mailto:${profile.email}?subject=Let%27s%20work%20together`}
              >
                Email me <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
            <Reveal className="space-y-6 self-end" variant="fromRight">
              <ContactLink href={`mailto:${profile.email}`} label="EMAIL">
                {profile.email}
              </ContactLink>
              <ContactLink href={`tel:${profile.phone}`} label="PHONE">
                {profile.phone}
              </ContactLink>
              <ContactLink href={profile.github} label="GITHUB" external>
                {profile.github.replace("https://", "")}
              </ContactLink>
              <ContactLink href={profile.linkedIn} label="LINKEDIN" external>
                {profile.linkedIn.replace("https://", "")}
              </ContactLink>
              <ResumeButton className="mt-3" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactLink({ children, external = false, href, label }) {
  return (
    <div>
      <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.15em] text-paper/40">
        {label}
      </span>
      <a
        className="text-[13px] text-paper/85 transition-colors hover:text-lilac"
        href={href}
        rel={external ? "noreferrer" : undefined}
        target={external ? "_blank" : undefined}
      >
        {children} <span className="ml-1 text-lilac">↗</span>
      </a>
    </div>
  );
}
