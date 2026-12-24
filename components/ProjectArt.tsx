import type { Project } from "@/data/projects";

/** The project's drawing inside a browser frame, a phone frame, or both. */
export default function ProjectArt({ project }: { project: Project }) {
  const drawing = (
    <svg viewBox="0 0 100 100">
      <path fillRule="evenodd" d={project.art} fill={project.fg} />
    </svg>
  );
  return (
    <div className="art" aria-hidden="true">
      {project.kind !== "Mobile app" && (
        <div className="art-web" style={{ background: project.bg }}>{drawing}</div>
      )}
      {project.kind !== "Website" && (
        <div className="art-phone" style={{ background: project.bg }}>{drawing}</div>
      )}
    </div>
  );
}
