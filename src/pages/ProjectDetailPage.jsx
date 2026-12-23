import { Link, useParams } from "react-router-dom";
import PageMeta from "../components/ui/PageMeta.jsx";
import ProjectArtwork from "../components/portfolio/ProjectArtwork.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import { profile, projects } from "../data/portfolio.js";
import NotFoundPage from "./NotFoundPage.jsx";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageMeta
        description={project.summary}
        title={`${project.name} — Projects — ${profile.name}`}
      />
      <article>
        <header className="page-intro px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-16 lg:px-12">
          <Reveal className="mx-auto max-w-[1000px]" variant="fromLeft">
            <Link
              className="mb-10 inline-flex items-center gap-2 text-[12px] text-paper/50 transition-colors hover:text-lilac"
              to="/projects"
            >
              <span aria-hidden="true">←</span> All projects
            </Link>
            <SectionLabel className="mb-5">
              {project.category} <span className="mx-1.5">/</span> {project.year}
            </SectionLabel>
            <h1 className="page-title">{project.name}</h1>
            <p className="mt-6 max-w-[760px] text-[16px] leading-8 text-muted">
              {project.summary}
            </p>
          </Reveal>
        </header>
        <div className="px-5 pb-16 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-[1000px]" variant="scale">
            <ProjectArtwork project={project} />
          </Reveal>
        </div>
        <section className="section-space border-y border-white/[0.06] bg-[#0f1016] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1000px] gap-12 md:grid-cols-[1fr_0.7fr]">
            <Reveal variant="fromLeft">
              <SectionLabel className="mb-4">OVERVIEW</SectionLabel>
              <h2 className="mb-5 text-[24px] font-semibold tracking-[-0.05em] text-paper">
                The work
              </h2>
              <p className="text-[14px] leading-7 text-muted">
                {project.description}
              </p>
              <ul className="mt-6 space-y-3">
                {project.highlights.map((highlight) => (
                  <li
                    className="flex gap-3 text-[13px] leading-6 text-paper/70"
                    key={highlight}
                  >
                    <span className="text-lilac">↗</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="aside" className="space-y-8" variant="fromRight">
              {project.stats.length > 0 && (
                <div>
                  <SectionLabel className="mb-4">OUTCOMES</SectionLabel>
                  <div className="grid gap-3">
                    {project.stats.map((stat) => (
                      <div
                        className="rounded-xl border border-white/[0.08] bg-panel/60 p-5"
                        key={stat.label}
                      >
                        <strong className="block text-[30px] font-semibold tracking-[-0.07em] text-lilac">
                          {stat.value}
                        </strong>
                        <span className="text-[12px] text-muted">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <SectionLabel className="mb-4">TECHNOLOGIES</SectionLabel>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span className="skill-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </article>
    </>
  );
}
