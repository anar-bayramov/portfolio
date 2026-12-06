import './Project.css'
import { projectData } from './ProjectData';

export default function Project() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="portfolio-title">
        <h2>Layihələrim</h2>
      </div>

      <div className="project-cards">
        {projectData.map((project) => (
          <div key={project.id} className="project-container">
            <div className="project-title">{project.title}</div>
            <div className="project-image">
              <img src={project.photo} alt={project.title} />
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech} className="technologies">
                  {tech}
                </span>
              ))}
            </div>
            <div className="project-url">
              <a href={project.url} target="_blank" rel="noreferrer">
                Github
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Canlı
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
