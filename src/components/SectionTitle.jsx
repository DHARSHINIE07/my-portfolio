import { motion } from 'framer-motion';
import styles from './SectionTitle.module.css';

function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <motion.div
      className={`${styles.wrapper} ${align === 'left' ? styles.left : styles.center}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2 className={`${styles.title} gradient-text`}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <div className={styles.accentBar} aria-hidden="true" />
    </motion.div>
  );
}

export default SectionTitle;
