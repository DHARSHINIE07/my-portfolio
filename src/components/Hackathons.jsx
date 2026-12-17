import { motion } from 'framer-motion';
import { FiAlertCircle, FiCode, FiFlag } from 'react-icons/fi';
import { hackathonsContent } from '../data/content';
import SectionTitle from './SectionTitle';
import styles from './Hackathons.module.css';

function Hackathons() {
  return (
    <section id="hackathons" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={hackathonsContent.eyebrow}
          title={hackathonsContent.title}
          subtitle={hackathonsContent.subtitle}
        />

        <div className={styles.list}>
          {hackathonsContent.items.map((item, index) => {
            const isTodoNotice =
              typeof item.todoNotice === 'string' &&
              item.todoNotice.trim().toUpperCase().startsWith('TODO');

            return (
              <motion.article
                key={item.id}
                className={`glass-card ${styles.card}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className={styles.header}>
                  <div className={styles.titleRow}>
                    <div className={styles.iconBox}>
                      <FiFlag size={22} />
                    </div>
                    <div>
                      <span className={styles.roleBadge}>{item.role}</span>
                      <h3 className={styles.name}>{item.name}</h3>
                    </div>
                  </div>

                  {isTodoNotice && (
                    <span className="placeholder-badge">
                      <FiAlertCircle size={13} />
                      {item.todoNotice}
                    </span>
                  )}
                </div>

                {item.todoNotice && !isTodoNotice && (
                  <p className={styles.summary}>{item.todoNotice}</p>
                )}

                {item.projectRef && (
                  <div className={styles.projectTag}>
                    <FiCode size={15} />
                    <span>Associated Project: {item.projectRef}</span>
                  </div>
                )}

                <ul className={styles.detailList}>
                  {item.details.map((detail, detailIdx) => (
                    <li key={detailIdx} className={styles.detailItem}>
                      <span className={styles.bullet} aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Hackathons;
