import { Link } from "react-router-dom";
import PageMeta from "../components/ui/PageMeta.jsx";
import ResumeButton from "../components/ui/ResumeButton.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import IntroVideo from "../components/sections/IntroVideo.jsx";
import { experience, profile, skillGroups } from "../data/portfolio.js";

export default function AboutPage() {
  return (
    <>
      <PageMeta
        description={`${profile.name} is a backend-focused software engineer with 4+ years of experience building APIs, SaaS products, and automation systems.`}
        title={`About ${profile.name} — Software Engineer`}
      />
      <section className="page-intro px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <div className="mx-auto max-w-310">
          <SectionLabel className="mb-5">ABOUT ME</SectionLabel>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-14">
            <Reveal variant="fromLeft">
              <h1 className="page-title">
                I&apos;m {profile.name.split(" ")[0]}.
                <br />
                <span className="text-lilac">I make software work.</span>
              </h1>
              <p className="mt-6 max-w-155 text-[16px] leading-8 text-muted">
                {profile.introduction}
              </p>
              <ResumeButton className="mt-7 justify-self-start" />
            </Reveal>
            <Reveal delay={120} variant="scale">
              <IntroVideo />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-white/6 bg-[#0f1016] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-310 gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal variant="fromLeft">
            <SectionLabel className="mb-4">EXPERIENCE</SectionLabel>
            <h2 className="section-title max-w-107.5">
              Building useful systems,{" "}
              <span className="text-paper/45">one team at a time.</span>
            </h2>
            <p className="mt-5 max-w-95 text-[14px] leading-7 text-muted">
              {profile.yearsExperience} years of experience across product teams,
              consulting, and independent engineering.
            </p>
          </Reveal>
          <ol className="divide-y divide-white/8 border-y border-white/8">
            {experience.map((job, index) => (
              <Reveal
                as="li"
                className="grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:gap-6"
                delay={index * 100}
                key={`${job.company}-${job.period}`}
                variant={index % 2 === 0 ? "fromRight" : "fade"}
              >
                <div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.035em] text-paper">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-[12px] text-lilac">{job.role}</p>
                  <p className="mt-3 max-w-155 text-[13px] leading-6 text-muted">
                    {job.summary}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {job.highlights.map((highlight) => (
                      <li
                        className="flex gap-2 text-[12px] leading-5 text-paper/60"
                        key={highlight}
                      >
                        <span className="text-lilac">—</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-paper/40 sm:pt-1">
                  {job.period}
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-310">
          <Reveal variant="fade">
            <SectionLabel className="mb-4">TOOLS OF THE TRADE</SectionLabel>
          </Reveal>
          <Reveal className="section-heading mb-10" variant="fromLeft">
            <h2 className="section-title">Skills & technologies</h2>
            <p className="max-w-90 text-[13px] leading-6 text-muted">
              A practical toolkit shaped by shipping and supporting real
              production applications.
            </p>
          </Reveal>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal
                delay={(index % 3) * 100}
                key={group.name}
                variant={index % 2 === 0 ? "rise" : "scale"}
              >
                <article className="rounded-2xl border border-white/8 bg-panel/60 p-5 sm:p-6">
                  <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.12em] text-lilac">
                    {group.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8" delay={100} variant="fade">
            <Link
              className="inline-flex items-center gap-2 text-[13px] font-medium text-paper transition-colors hover:text-lilac"
              to="/projects"
            >
              Explore project details <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
