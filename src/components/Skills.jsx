import { motion } from 'framer-motion';
import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJava,
  FaPython,
} from 'react-icons/fa';
import { skillsContent } from '../data/content';
import SectionTitle from './SectionTitle';
import styles from './Skills.module.css';

const skillIconMap = {
  c: { Icon: FaCode, accent: '#60a5fa' },
  java: { Icon: FaJava, accent: '#f97316' },
  python: { Icon: FaPython, accent: '#a855f7' },
  html: { Icon: FaHtml5, accent: '#fb7185' },
  css: { Icon: FaCss3Alt, accent: '#38bdf8' },
  sql: { Icon: FaDatabase, accent: '#34d399' },
};

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={skillsContent.eyebrow}
          title={skillsContent.title}
          subtitle={skillsContent.subtitle}
        />

        <div className={styles.grid}>
          {skillsContent.items.map((skill, index) => {
            const config = skillIconMap[skill.id] || {
              Icon: FaCode,
              accent: '#a855f7',
            };
            const Icon = config.Icon;

            return (
              <motion.article
                key={skill.id}
                className={`glass-card ${styles.card}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                whileHover={{ y: -6, scale: 1.015 }}
              >
                <div className={styles.cardHeader}>
                  <div
                    className={styles.iconWrap}
                    style={{
                      borderColor: `${config.accent}44`,
                      background: `${config.accent}18`,
                      color: config.accent,
                    }}
                  >
                    <Icon size={26} />
                  </div>
                  <span className={styles.category}>{skill.category}</span>
                </div>

                <h3 className={styles.name}>{skill.name}</h3>
                <p className={styles.description}>{skill.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
