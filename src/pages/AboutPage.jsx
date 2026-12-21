import { Link } from "react-router-dom";
import PageMeta from "../components/ui/PageMeta.jsx";
import ResumeButton from "../components/ui/ResumeButton.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import { experience, profile, skillGroups } from "../data/portfolio.js";

export default function AboutPage() {
  return (
    <>
      <PageMeta
        description={`${profile.name} is a backend-focused software engineer with 4+ years of experience building APIs, SaaS products, and automation systems.`}
        title={`About ${profile.name} — Software Engineer`}
      />
      <section className="page-intro px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <SectionLabel className="mb-5">ABOUT ME</SectionLabel>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 className="page-title">
                I&apos;m {profile.name.split(" ")[0]}.
                <br />
                <span className="text-lilac">I make software work.</span>
              </h1>
              <p className="mt-6 max-w-[720px] text-[16px] leading-8 text-muted">
                {profile.introduction}
              </p>
            </div>
            <ResumeButton className="justify-self-start" />
          </div>
        </div>
      </section>

      <section className="section-space border-y border-white/[0.06] bg-[#0f1016] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <SectionLabel className="mb-4">EXPERIENCE</SectionLabel>
            <h2 className="section-title max-w-[430px]">
              Building useful systems,{" "}
              <span className="text-paper/45">one team at a time.</span>
            </h2>
            <p className="mt-5 max-w-[380px] text-[14px] leading-7 text-muted">
              {profile.yearsExperience} years of experience across product teams,
              consulting, and independent engineering.
            </p>
          </div>
          <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {experience.map((job) => (
              <li
                className="grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:gap-6"
                key={`${job.company}-${job.period}`}
              >
                <div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.035em] text-paper">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-[12px] text-lilac">{job.role}</p>
                  <p className="mt-3 max-w-[620px] text-[13px] leading-6 text-muted">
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
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/40 sm:pt-1">
                  {job.period}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <SectionLabel className="mb-4">TOOLS OF THE TRADE</SectionLabel>
          <div className="section-heading mb-10">
            <h2 className="section-title">Skills & technologies</h2>
            <p className="max-w-[360px] text-[13px] leading-6 text-muted">
              A practical toolkit shaped by shipping and supporting real
              production applications.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                className="rounded-2xl border border-white/[0.08] bg-panel/60 p-5 sm:p-6"
                key={group.name}
              >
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
            ))}
          </div>
          <Link
            className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium text-paper transition-colors hover:text-lilac"
            to="/projects"
          >
            Explore project details <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
