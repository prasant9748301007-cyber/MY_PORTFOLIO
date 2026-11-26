import { PROJECTS } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading" className="section-title">
          Projects
        </h2>

        <div className="projects-list">
          {PROJECTS.map((project) => {
            const isInProgress = project.status.toLowerCase() === 'in progress';

            return (
              <article key={project.id} className="project-card">
                <div className="project-header">
                  <h3 className="project-title">{project.name}</h3>
                  <span
                    className={`project-status ${
                      isInProgress ? 'project-status--in-progress' : ''
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="project-description">{project.description}</p>

                <ul className="project-tech" aria-label={`Technologies used in ${project.name}`}>
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    GitHub Repository
                  </a>

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
