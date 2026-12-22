import { skillsForProject, type Project } from "@/lib/data";
import { ArrowOut } from "./Icons";

export function ProjectText({ project: p }: { project: Project }) {
  return (
    <div className="project-text">
      <h3>{p.name}</h3>
      <p className="project-line">{p.headline}</p>
      <p>{p.story}</p>
      <p className="project-part">{p.part}</p>
      <ul className="project-facts">
        {p.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
        <li>
          {p.clientHref ? (
            <a href={p.clientHref} target="_blank" rel="noreferrer">
              {p.client}
            </a>
          ) : (
            p.client
          )}
        </li>
      </ul>
      <p className="project-stack">
        <span className="sr-only">Built with </span>
        {skillsForProject(p.id)
          .map((s) => s.label)
          .join(", ")}
      </p>
      <div className="project-links">
        {p.links.map((l) => (
          <a key={l.href} className="btn btn-line" href={l.href} target="_blank" rel="noreferrer">
            {l.label} <ArrowOut />
          </a>
        ))}
      </div>
    </div>
  );
}
