export default function ProjectArtwork({ project, compact = false }) {
  return (
    <div
      aria-label={`${project.name} preview`}
      className={`project-art ${project.visual} relative flex ${
        compact ? "aspect-[1.65]" : "aspect-[1.5]"
      } items-center justify-center overflow-hidden rounded-xl border border-white/[0.06]`}
      role="img"
    >
      <div className="project-grid absolute inset-0" />
      {project.visual === "fieldnotes" && (
        <>
          <div className="field-note note-a">
            <span className="note-dot" />
            {project.category}
            <span className="note-line" />
            <span className="note-line short" />
          </div>
          <div className="field-note note-b">
            <span className="font-mono text-[9px] text-[#c5b6ff]">
              PROJECT / {project.year}
            </span>
            <span className="mt-3 block text-[13px] font-medium">
              {project.name}
            </span>
            <span className="mt-2 block text-[10px] leading-5 text-white/40">
              {project.summary}
            </span>
          </div>
          <span className="project-wordmark field-wordmark">GI.</span>
        </>
      )}
      {project.visual === "goodwell" && (
        <>
          <div className="well-orbit orbit-one" />
          <div className="well-orbit orbit-two" />
          <div className="well-sun" />
          <div className="well-card">
            <span className="font-mono text-[9px] tracking-[0.15em] text-[#57734e]">
              {project.category.toUpperCase()}
            </span>
            <span className="mt-3 block text-[14px] font-medium tracking-tight text-[#233723]">
              {project.name}
            </span>
            <span className="well-cta">{project.year} &nbsp; ↗</span>
          </div>
          <span className="project-wordmark goodwell-wordmark">
            {project.stats[0]?.value || "GI"}
          </span>
        </>
      )}
      {project.visual === "northstar" && (
        <>
          <div className="north-chart">
            {[34, 50, 42, 66, 57, 78, 64, 88, 75, 96, 83, 110].map(
              (height, index) => (
                <span
                  className={`north-bar ${index > 8 ? "bright" : ""}`}
                  key={index}
                  style={{ height }}
                />
              ),
            )}
          </div>
          <div className="north-label">
            <span>{project.category.toUpperCase()}</span>
            <strong>{project.stats[0]?.value || project.year}</strong>
            <small>{project.name}</small>
          </div>
          <span className="project-wordmark north-wordmark">GI.</span>
        </>
      )}
      <span className="art-caption">{project.name}</span>
    </div>
  );
}
