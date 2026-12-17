import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiMail, FiTerminal } from 'react-icons/fi';
import { heroContent } from '../data/content';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.orbPurple} aria-hidden="true" />
      <div className={styles.orbBlue} aria-hidden="true" />
      <div className={styles.gridOverlay} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <motion.div
          className={styles.textBlock}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className={styles.badge}>
            <FiTerminal size={14} />
            <span>{heroContent.greeting}</span>
          </div>

          <h1 className={styles.name}>
            <span className="gradient-text">{heroContent.name}</span>
          </h1>

          <p className={styles.role}>{heroContent.role}</p>

          <p className={styles.intro}>{heroContent.intro}</p>

          <div className={styles.ctaGroup}>
            <a href={`#${heroContent.ctaPrimary.targetId}`} className="btn btn-primary">
              <span>{heroContent.ctaPrimary.label}</span>
              <FiArrowRight size={17} />
            </a>

            <a href={`#${heroContent.ctaSecondary.targetId}`} className="btn btn-secondary">
              <FiMail size={17} />
              <span>{heroContent.ctaSecondary.label}</span>
            </a>

            <a
              href={heroContent.resumeButton.href}
              download={heroContent.resumeButton.fileName}
              className="btn btn-outline"
              title={heroContent.resumeButton.placeholderHint}
            >
              <FiDownload size={17} />
              <span>{heroContent.resumeButton.label}</span>
            </a>
          </div>

          <ul className={styles.statusPills} aria-label="Academic Summary">
            {heroContent.quickStatus.map((item) => (
              <li key={item} className={styles.statusPill}>
                <span className={styles.dot} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className={styles.visualCardWrap}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <div className={`glass-card ${styles.visualCard}`}>
            <div className={styles.cardTopBar}>
              <span className={styles.windowDotRed} />
              <span className={styles.windowDotAmber} />
              <span className={styles.windowDotGreen} />
              <span className={styles.cardFileLabel}>profile.js</span>
            </div>

            <div className={styles.codeBody}>
              <p className={styles.codeLine}>
                <span className={styles.codeKeyword}>const</span>{' '}
                <span className={styles.codeVar}>student</span> = {'{'}
              </p>
              <p className={styles.codeLineIndent}>
                <span className={styles.codeProp}>name:</span>{' '}
                <span className={styles.codeString}>&quot;Dharshinie P&quot;</span>,
              </p>
              <p className={styles.codeLineIndent}>
                <span className={styles.codeProp}>degree:</span>{' '}
                <span className={styles.codeString}>&quot;B.E. CSE&quot;</span>,
              </p>
              <p className={styles.codeLineIndent}>
                <span className={styles.codeProp}>college:</span>{' '}
                <span className={styles.codeString}>
                  &quot;St. Joseph&apos;s Institute of Technology&quot;
                </span>
                ,
              </p>
              <p className={styles.codeLineIndent}>
                <span className={styles.codeProp}>interests:</span> [
                <span className={styles.codeString}>&quot;Software Dev&quot;</span>,{' '}
                <span className={styles.codeString}>&quot;AI&quot;</span>,{' '}
                <span className={styles.codeString}>&quot;Emerging Tech&quot;</span>],
              </p>
              <p className={styles.codeLineIndent}>
                <span className={styles.codeProp}>cgpa:</span>{' '}
                <span className={styles.codeNumber}>8.46</span>
              </p>
              <p className={styles.codeLine}>{'}'};</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
