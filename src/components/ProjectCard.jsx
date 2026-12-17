import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiAlertCircle, FiExternalLink, FiLayers } from 'react-icons/fi';
import styles from './ProjectCard.module.css';

function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      className={`glass-card ${styles.card}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <div className={styles.topRow}>
        <div className={styles.titleBlock}>
          <div className={styles.iconBadge}>
            <FiLayers size={20} />
          </div>
          <div>
            {project.eventTag && (
              <span className={styles.eventTag}>{project.eventTag}</span>
            )}
            <h3 className={styles.title}>{project.title}</h3>
          </div>
        </div>

        {project.placeholderNote && (
          <span className="placeholder-badge">
            <FiAlertCircle size={13} />
            Placeholder
          </span>
        )}
      </div>

      <p className={styles.description}>{project.description}</p>

      {project.placeholderNote && (
        <p className={styles.placeholderBox}>{project.placeholderNote}</p>
      )}

      <div className={styles.stackWrap}>
        <span className={styles.stackLabel}>Tech Stack</span>
        <ul className={styles.stackList}>
          {project.techStack.map((tech) => (
            <li key={tech} className={styles.techPill}>
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.footer}>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubLink}
        >
          <FaGithub size={18} />
          <span>
            {project.isGithubPlaceholder
              ? 'GitHub Repository (Placeholder)'
              : 'View on GitHub'}
          </span>
          <FiExternalLink size={14} />
        </a>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
