import { motion } from 'framer-motion';
import { FiAward, FiBook } from 'react-icons/fi';
import { educationContent } from '../data/content';
import SectionTitle from './SectionTitle';
import styles from './Education.module.css';

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={educationContent.eyebrow}
          title={educationContent.title}
          subtitle={educationContent.subtitle}
        />

        <div className={styles.list}>
          {educationContent.items.map((item, index) => (
            <motion.article
              key={item.id}
              className={`glass-card ${styles.card}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={styles.header}>
                <div className={styles.titleBlock}>
                  <div className={styles.iconBox}>
                    <FiBook size={22} />
                  </div>
                  <div>
                    <h3 className={styles.degree}>{item.degree}</h3>
                    <p className={styles.institution}>{item.institution}</p>
                  </div>
                </div>

                <div className={styles.scoreBadge}>
                  <FiAward size={16} />
                  <span>{item.cgpa}</span>
                </div>
              </div>

              <div className={styles.metaRow}>
                <span className={styles.duration}>{item.duration}</span>
                <p className={styles.note}>{item.note}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
