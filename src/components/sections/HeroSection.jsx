import { Link } from "react-router-dom";
import {
  engineeringStages,
  homeMetrics,
  profile,
} from "../../data/portfolio.js";
import ArrowIcon from "../icons/ArrowIcon.jsx";
import ResumeButton from "../ui/ResumeButton.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-[72px] sm:px-8 sm:pb-24 sm:pt-[92px] lg:px-12 lg:pb-32 lg:pt-[108px]">
      <div className="hero-orb pointer-events-none absolute -right-52 top-24 h-[600px] w-[600px] rounded-full opacity-50 blur-[130px]" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="relative z-10">
          <Reveal delay={0} duration={0.75} variant="fade">
            <SectionLabel className="mb-6 flex items-center gap-3 sm:mb-8">
              <span className="h-px w-9 bg-lilac" />
              {profile.title.toUpperCase()}
            </SectionLabel>
          </Reveal>
          <Reveal delay={100} duration={1}>
            <h1 className="max-w-[740px] text-[clamp(2.85rem,7.3vw,6.45rem)] font-semibold leading-[0.99] tracking-[-0.075em] text-paper">
              I build{" "}
              <span className="hero-highlight relative inline-block text-lilac">
                reliable software
              </span>{" "}
              for ambitious ideas.
            </h1>
          </Reveal>
          <Reveal delay={230} duration={0.95}>
            <p className="mt-7 max-w-[560px] text-[16px] leading-[1.8] text-muted sm:mt-8 sm:text-[18px]">
              {profile.summary}
            </p>
          </Reveal>
          <Reveal delay={360} duration={0.85} variant="scale">
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <Link className="button-primary" to="/contact">
                Let&apos;s work together <ArrowIcon className="h-[18px] w-[18px]" />
              </Link>
              <Link className="button-secondary" to="/projects">
                Explore my work
              </Link>
            </div>
          </Reveal>
          <Reveal delay={500} duration={0.85} variant="fromLeft">
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 sm:mt-14">
              {homeMetrics.map((metric, index) => (
                <div className="flex items-center gap-6" key={metric.label}>
                  {index > 0 && <span className="h-8 w-px bg-white/10" />}
                  <div>
                    <span className="block text-[22px] font-semibold tracking-[-0.06em] text-paper">
                      {metric.value}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-paper/40">
                      {metric.label}
                    </span>
                  </div>
                </div>
              ))}
              <span className="h-8 w-px bg-white/10" />
              <ResumeButton className="min-h-10 px-4 text-[11px]" />
            </div>
          </Reveal>
        </div>
        <Reveal
          className="relative lg:pl-3"
          delay={240}
          duration={1.05}
          variant="scale"
        >
          <BuildDiagram />
          <div className="absolute -bottom-5 left-5 rounded-full border border-white/10 bg-[#15161d] px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.13em] text-paper/50 shadow-xl sm:-left-5 sm:bottom-8">
            <span className="mr-2 text-lilac">✳</span>From requirements to production
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BuildDiagram() {
  return (
    <div
      aria-label="Understand the requirements, design the system, build and test, then deploy."
      className="process-diagram relative mx-auto aspect-[1.08] w-full max-w-[490px] overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#101117] p-5 sm:p-8"
      role="img"
    >
      <div className="diagram-glow absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:34px_34px]" />
      <div className="relative flex items-center justify-between">
        <SectionLabel className="!text-[9px] !tracking-[0.13em]">
          END-TO-END ENGINEERING
        </SectionLabel>
        <span className="font-mono text-[10px] text-paper/30">001 — 004</span>
      </div>
      <div className="relative mx-auto mt-8 grid max-w-[360px] grid-cols-2 gap-3 sm:mt-12 sm:gap-4">
        {engineeringStages.map(({ number, label, icon }, index) => (
          <div
            className={`diagram-node group flex min-h-[92px] flex-col justify-between rounded-xl border border-white/[0.09] bg-[#14151d]/90 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-lilac/50 sm:min-h-[110px] sm:p-4 ${index === 3 ? "border-lilac/30 bg-lilac/[0.08]" : ""}`}
            key={number}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-[9px] tracking-wide text-paper/35">
                {number}
              </span>
              <span className="font-mono text-lg leading-none text-lilac">
                {icon}
              </span>
            </div>
            <span className="text-[12px] font-medium tracking-[-0.02em] text-paper/85 sm:text-[13px]">
              {label}
            </span>
          </div>
        ))}
      </div>
      <div className="relative mx-auto mt-3 flex max-w-[360px] items-center justify-center gap-3 rounded-xl border border-lilac/25 bg-lilac/[0.07] px-4 py-3.5 sm:mt-4 sm:py-4">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-lilac text-[11px] font-bold text-ink">
          {profile.initials}
        </span>
        <div className="flex-1">
          <span className="block text-xs font-semibold text-paper">
            Production-ready systems
          </span>
          <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-paper/40">
            Secure · Tested · Maintainable
          </span>
        </div>
        <span className="text-lilac">✳</span>
      </div>
      <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[9px] uppercase tracking-[0.11em] text-paper/35">
        <span>Good foundations</span>
        <span className="text-lilac/70">→</span>
        <span>Useful outcomes</span>
      </div>
    </div>
  );
}
