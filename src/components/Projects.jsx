import { projectsContent } from '../data/content';
import ProjectCard from './ProjectCard';
import SectionTitle from './SectionTitle';
import styles from './Projects.module.css';

function Projects() {
  const isSingle = projectsContent.items.length === 1;

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={projectsContent.eyebrow}
          title={projectsContent.title}
          subtitle={projectsContent.subtitle}
        />

        <div className={`${styles.grid} ${isSingle ? styles.singleGrid : ''}`}>
          {projectsContent.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
