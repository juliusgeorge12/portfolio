import { services } from "../../data/portfolio.js";
import Reveal from "../ui/Reveal.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

export default function ServicesSection() {
  return (
    <section className="section-space px-5 sm:px-8 lg:px-12" id="services">
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="section-heading mb-10 sm:mb-14" variant="fade">
          <div>
            <SectionLabel className="mb-4">WHAT I BRING</SectionLabel>
            <h2 className="section-title max-w-[660px]">
              Practical engineering,{" "}
              <span className="text-paper/45">built around the product.</span>
            </h2>
          </div>
          <p className="max-w-[320px] text-[14px] leading-7 text-muted sm:mb-1">
            From the database to the interface, I help teams ship dependable
            features and improve the systems behind them.
          </p>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal delay={index * 130} key={service.number} variant="rise">
              <article className="group flex min-h-[275px] flex-col rounded-2xl border border-white/[0.08] bg-panel/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lilac/25 hover:bg-panel sm:p-7">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-[10px] text-paper/35">
                  / {service.number}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 font-mono text-lg text-lilac transition-colors group-hover:border-lilac/30 group-hover:bg-lilac/10">
                  {service.icon}
                </span>
              </div>
              <h3 className="text-[19px] font-semibold tracking-[-0.045em] text-paper sm:text-[21px]">
                {service.title}
              </h3>
              <p className="mt-3 max-w-[340px] text-[13px] leading-[1.8] text-muted">
                {service.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {service.tags.map((tag) => (
                  <span
                    className="rounded-full border border-white/[0.09] px-2.5 py-1 font-mono text-[9px] text-paper/50"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
