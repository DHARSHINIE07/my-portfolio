import { motion } from 'framer-motion';
import { FiBookOpen, FiCompass, FiCpu, FiAward } from 'react-icons/fi';
import { aboutContent } from '../data/content';
import SectionTitle from './SectionTitle';
import styles from './About.module.css';

const highlightIcons = [FiBookOpen, FiCompass, FiCpu, FiAward];

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.title}
          subtitle={aboutContent.subtitle}
        />

        <div className={styles.grid}>
          <motion.div
            className={`glass-card ${styles.bioCard}`}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <h3 className={styles.bioHeading}>Who I Am</h3>
            <div className={styles.paragraphs}>
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          <div className={styles.highlightsGrid}>
            {aboutContent.highlights.map((item, index) => {
              const Icon = highlightIcons[index % highlightIcons.length];
              return (
                <motion.div
                  key={item.label}
                  className={`glass-card ${styles.highlightCard}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <div className={styles.iconBox}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <span className={styles.highlightLabel}>{item.label}</span>
                    <p className={styles.highlightValue}>{item.value}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
