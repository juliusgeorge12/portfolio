import PageMeta from "../components/ui/PageMeta.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import ProjectCard from "../components/portfolio/ProjectCard.jsx";
import { profile, projects } from "../data/portfolio.js";

export default function ProjectsPage() {
  return (
    <>
      <PageMeta
        description={`Selected software engineering projects by ${profile.name}, spanning backend systems, automation, and applied AI.`}
        title={`Projects — ${profile.name}`}
      />
      <section className="page-intro px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <SectionLabel className="mb-5">SELECTED WORK</SectionLabel>
          <h1 className="page-title">
            Building systems that
            <br />
            <span className="text-lilac">solve real problems.</span>
          </h1>
          <p className="mt-6 max-w-[660px] text-[15px] leading-7 text-muted">
            A selection of backend, automation, open-source, and AI projects.
            Each one starts with a real workflow and ends with something people
            can rely on.
          </p>
        </div>
      </section>
      <section className="section-space border-t border-white/[0.06] bg-[#0f1016] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-x-5 gap-y-12 md:grid-cols-2 lg:gap-x-6 lg:gap-y-14">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
