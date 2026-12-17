import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUp, FiMail } from 'react-icons/fi';
import { contactContent, navLinks, siteMeta } from '../data/content';
import styles from './Footer.module.css';

function Footer() {
  const linkedin = contactContent.directLinks.find((item) => item.id === 'linkedin');
  const github = contactContent.directLinks.find((item) => item.id === 'github');
  const email = contactContent.directLinks.find((item) => item.id === 'email');

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandBlock}>
          <span className={`${styles.brandName} gradient-text`}>
            {siteMeta.brandName}
          </span>
          <p className={styles.tagline}>{siteMeta.tagline}</p>
        </div>

        <ul className={styles.quickLinks} aria-label="Footer Quick Links">
          {navLinks.slice(0, 5).map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={styles.quickLink}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
          )}
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label={github.isPlaceholder ? 'GitHub (Placeholder)' : 'GitHub'}
              title={github.isPlaceholder ? 'GitHub Placeholder' : 'GitHub'}
            >
              <FaGithub size={18} />
            </a>
          )}
          {email && (
            <a
              href={email.href}
              className={styles.socialBtn}
              aria-label="Email (Placeholder)"
              title="Email Placeholder"
            >
              <FiMail size={18} />
            </a>
          )}
          <a
            href="#home"
            className={styles.topBtn}
            aria-label="Back to top"
            title="Back to top"
          >
            <FiArrowUp size={18} />
          </a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {siteMeta.brandName}. {siteMeta.footerNote}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
