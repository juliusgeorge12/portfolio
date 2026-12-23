import { Link } from "react-router-dom";
import { projects } from "../../data/portfolio.js";
import ArrowIcon from "../icons/ArrowIcon.jsx";
import ProjectCard from "../portfolio/ProjectCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";

export default function FeaturedProjectsSection() {
  return (
    <section className="section-space border-y border-white/[0.06] bg-[#0f1016] px-5 sm:px-8 lg:px-12" id="work">
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="section-heading mb-10 sm:mb-14" variant="fromLeft">
          <div>
            <SectionLabel className="mb-4">SELECTED EXPERIENCE</SectionLabel>
            <h2 className="section-title">
              Work that makes a difference<span className="text-lilac">.</span>
            </h2>
          </div>
          <Link
            className="inline-flex items-center gap-2 text-[12px] font-medium text-paper/70 transition-colors hover:text-lilac"
            to="/projects"
          >
            All projects <ArrowIcon className="h-4 w-4 text-lilac" />
          </Link>
        </Reveal>
        <div className="grid gap-x-5 gap-y-10 md:grid-cols-2 lg:gap-x-6 lg:gap-y-12">
          {projects.slice(0, 4).map((project, index) => (
            <Reveal
              delay={(index % 2) * 140}
              key={project.slug}
              variant={index % 2 === 0 ? "fromLeft" : "fromRight"}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
