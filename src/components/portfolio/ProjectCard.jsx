import { Link } from "react-router-dom";
import ArrowIcon from "../icons/ArrowIcon.jsx";
import ProjectArtwork from "./ProjectArtwork.jsx";

export default function ProjectCard({ project }) {
  return (
    <article className="group">
      <Link aria-label={`Read about ${project.name}`} className="block" to={`/projects/${project.slug}`}>
        <ProjectArtwork compact project={project} />
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.13em] text-paper/40">
              {project.category} <span className="mx-1.5 text-lilac/60">/</span>
              {project.year}
            </p>
            <h3 className="text-[22px] font-semibold tracking-[-0.05em] text-paper transition-colors group-hover:text-lilac sm:text-[25px]">
              {project.name}
            </h3>
            <p className="mt-1 max-w-[460px] text-[13px] leading-6 text-muted">
              {project.summary}
            </p>
          </div>
          <span className="mt-2 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-paper/50 transition-all group-hover:border-lilac/40 group-hover:bg-lilac group-hover:text-ink">
            <ArrowIcon className="h-4 w-4 -rotate-45" />
          </span>
        </div>
      </Link>
    </article>
  );
}
