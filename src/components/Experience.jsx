import { motion } from 'framer-motion';
import { FiBriefcase, FiClock } from 'react-icons/fi';
import { experienceContent } from '../data/content';
import SectionTitle from './SectionTitle';
import styles from './Experience.module.css';

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={experienceContent.eyebrow}
          title={experienceContent.title}
          subtitle={experienceContent.subtitle}
        />

        <div className={styles.timeline}>
          {experienceContent.items.map((item, index) => (
            <motion.article
              key={item.id}
              className={`glass-card ${styles.card}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={styles.header}>
                <div className={styles.roleWrap}>
                  <div className={styles.iconBox}>
                    <FiBriefcase size={22} />
                  </div>
                  <div>
                    <h3 className={styles.role}>{item.role}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>
                </div>

                <div className={styles.metaRight}>
                  <span className="placeholder-badge">
                    <FiClock size={13} />
                    {item.statusBadge}
                  </span>
                  <span className={styles.duration}>{item.duration}</span>
                </div>
              </div>

              <div className={styles.columns}>
                <div className={styles.block}>
                  <h4 className={styles.blockTitle}>Responsibilities</h4>
                  <ul className={styles.list}>
                    {item.responsibilities.map((entry, idx) => (
                      <li key={idx} className={styles.listItem}>
                        <span className={styles.dot} aria-hidden="true" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.block}>
                  <h4 className={styles.blockTitle}>Key Learnings</h4>
                  <ul className={styles.list}>
                    {item.learnings.map((entry, idx) => (
                      <li key={idx} className={styles.listItem}>
                        <span className={styles.dot} aria-hidden="true" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
