import { motion } from 'framer-motion';
import { FiAward, FiPlusCircle } from 'react-icons/fi';
import { certificationsContent } from '../data/content';
import SectionTitle from './SectionTitle';
import styles from './Certifications.module.css';

function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={certificationsContent.eyebrow}
          title={certificationsContent.title}
          subtitle={certificationsContent.subtitle}
        />

        <div className={styles.grid}>
          {certificationsContent.items.map((cert, index) => {
            const isPlaceholder = Boolean(cert.isPlaceholder);

            return (
              <motion.article
                key={cert.id}
                className={`glass-card ${styles.card} ${
                  isPlaceholder ? styles.placeholderCard : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <div className={styles.topRow}>
                  <div
                    className={`${styles.iconBox} ${
                      isPlaceholder ? styles.placeholderIcon : ''
                    }`}
                  >
                    {isPlaceholder ? <FiPlusCircle size={22} /> : <FiAward size={22} />}
                  </div>

                  <span
                    className={
                      isPlaceholder ? 'placeholder-badge' : styles.categoryPill
                    }
                  >
                    {cert.category}
                  </span>
                </div>

                <div>
                  <span className={styles.issuer}>{cert.issuer}</span>
                  <h3 className={styles.title}>{cert.title}</h3>
                </div>

                <p className={styles.note}>{cert.note}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
