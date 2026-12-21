import { featuredTechnologies } from "../../data/portfolio.js";

export default function SkillsTicker() {
  return (
    <div
      aria-label={featuredTechnologies.join(", ")}
      className="overflow-hidden border-y border-white/[0.07] bg-[#101117] py-[18px]"
    >
      <div className="marquee-track flex w-max items-center gap-7">
        {[...featuredTechnologies, ...featuredTechnologies].map((skill, index) => (
          <span
            aria-hidden={index >= featuredTechnologies.length}
            className="flex items-center gap-7 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60 sm:text-[11px]"
            key={`${skill}-${index}`}
          >
            {skill}
            <span className="text-lilac/70">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
