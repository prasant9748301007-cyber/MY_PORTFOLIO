import { PROJECTS } from '../data/portfolio';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

export default function Projects() {
  return (
    <section id="projects" className="section section--tinted" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Selected Work</p>
          <h2 id="projects-heading" className="section-title">
            Projects
          </h2>
          <p className="section-subtitle">
            Completed academic and personal software projects spanning web development, backend APIs, system utilities, and computer vision.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{project.name}</h3>
                <span className="project-status">{project.status}</span>
              </div>

              <p className="project-description">{project.description}</p>

              <ul className="project-tech" aria-label={`Technologies used in ${project.name}`}>
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              {(project.githubUrl || project.liveDemoUrl) && (
                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <GitHubIcon size={15} />
                      <span>GitHub Repository</span>
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <ExternalLinkIcon size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
