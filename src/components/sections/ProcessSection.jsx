import { processSteps } from "../../data/portfolio.js";
import Reveal from "../ui/Reveal.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

export default function ProcessSection() {
  return (
    <section className="section-space px-5 sm:px-8 lg:px-12" id="approach">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal variant="fromLeft">
          <SectionLabel className="mb-4">HOW I WORK</SectionLabel>
          <h2 className="section-title max-w-[430px]">
            Thoughtful from{" "}
            <span className="text-paper/45">first sketch to launch.</span>
          </h2>
          <p className="mt-5 max-w-[395px] text-[14px] leading-[1.85] text-muted">
            I keep decisions visible, progress reviewable, and communication
            straightforward—so the result is something your team can own.
          </p>
        </Reveal>
        <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {processSteps.map((step, index) => (
            <Reveal
              as="li"
              className="grid gap-3 py-5 sm:grid-cols-[55px_1fr_1.15fr] sm:items-start sm:gap-5 sm:py-6"
              delay={index * 110}
              key={step.number}
              variant={index % 2 === 0 ? "fromRight" : "fade"}
            >
              <span className="pt-1 font-mono text-[10px] text-lilac">
                {step.number} /
              </span>
              <h3 className="text-[16px] font-semibold tracking-[-0.03em] text-paper">
                {step.title}
              </h3>
              <p className="text-[13px] leading-6 text-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
