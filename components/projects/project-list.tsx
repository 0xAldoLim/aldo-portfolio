import Link from "next/link";
import type { Project } from "@/types/portfolio";
import { getGitHubMetadata } from "@/lib/github";
import { formatDate } from "@/lib/utils";

export async function ProjectList({ items }: { items: readonly Project[] }) {
  const metadata = await Promise.all(items.map((project) => project.repository ? getGitHubMetadata(project.repository.owner, project.repository.name) : null));

  return (
    <div className="project-list">
      {items.map((project, index) => {
        const live = metadata[index];
        return (
          <Link className="project-row" href={`/projects/${project.slug}`} key={project.slug}>
            <span className="project-kind">{project.securityProject ? "Security" : "Software"}</span>
            <div className="project-main">
              <h3><span className="marker-text">{project.title}</span></h3>
              <p>{project.summary}</p>
            </div>
            <div className="project-meta">
              <div className="project-role">{project.role}</div>
              <ul className="chip-list" aria-label="Technologies">
                {project.technologies.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              {live ? (
                <div className="project-live" aria-label="Repository details from GitHub">
                  {live.language ? <span>{live.language}</span> : null}
                  <span>Updated {formatDate(live.updatedAt)}</span>
                </div>
              ) : null}
              <span className="project-open" aria-hidden="true">Read case study</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
