import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  FiAlertCircle,
  FiCheckCircle,
  FiExternalLink,
  FiMail,
  FiSend,
} from 'react-icons/fi';
import { contactContent } from '../data/content';
import SectionTitle from './SectionTitle';
import styles from './Contact.module.css';

const linkIconMap = {
  linkedin: FaLinkedin,
  github: FaGithub,
  email: FiMail,
};

const initialFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const isConfiguredValue = (value, placeholderPrefix) =>
  Boolean(value && value.trim() && !value.trim().startsWith(placeholderPrefix));

function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const validate = (values) => {
    const nextErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim() || values.subject.trim().length < 2) {
      nextErrors.subject = 'Please enter a subject.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (
      !isConfiguredValue(serviceId, 'your_') ||
      !isConfiguredValue(templateId, 'your_') ||
      !isConfiguredValue(publicKey, 'your_')
    ) {
      setStatus({
        type: 'error',
        message:
          'EmailJS is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your .env file (see README.md).',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your message...' });

    try {
      await emailjs.send(
        serviceId.trim(),
        templateId.trim(),
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
        { publicKey: publicKey.trim() }
      );

      setFormData(initialFormState);
      setErrors({});
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch (error) {
      const errorDetail =
        error?.text || error?.message || 'Unable to send message right now.';
      setStatus({
        type: 'error',
        message: `Failed to send message: ${errorDetail}`,
      });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle
          eyebrow={contactContent.eyebrow}
          title={contactContent.title}
          subtitle={contactContent.subtitle}
        />

        <div className={styles.grid}>
          <motion.div
            className={styles.linksColumn}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className={`glass-card ${styles.linksCard}`}>
              <h3 className={styles.columnHeading}>Direct Links</h3>
              <p className={styles.columnText}>
                Connect via LinkedIn, or update the placeholder GitHub and email
                links in <code>src/data/content.js</code>.
              </p>

              <div className={styles.linkList}>
                {contactContent.directLinks.map((item) => {
                  const Icon = linkIconMap[item.id] || FiMail;
                  const isExternal = item.href.startsWith('http');

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className={styles.linkItem}
                    >
                      <div className={styles.linkIcon}>
                        <Icon size={20} />
                      </div>
                      <div className={styles.linkMeta}>
                        <div className={styles.labelRow}>
                          <span className={styles.linkLabel}>{item.label}</span>
                          {item.isPlaceholder && (
                            <span className="placeholder-badge">Placeholder</span>
                          )}
                        </div>
                        <span className={styles.linkValue}>{item.value}</span>
                      </div>
                      <FiExternalLink className={styles.externalIcon} size={15} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            className={`glass-card ${styles.formCard}`}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className={styles.columnHeading}>{contactContent.form.heading}</h3>
            <p className={styles.helperText}>{contactContent.form.helperText}</p>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.rowTwo}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className={styles.errorText}>
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className={styles.errorText}>
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject" className={styles.label}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className={`${styles.input} ${errors.subject ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className={styles.errorText}>
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className={styles.errorText}>
                    {errors.message}
                  </span>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`${styles.statusBox} ${
                    status.type === 'success'
                      ? styles.statusSuccess
                      : status.type === 'error'
                        ? styles.statusError
                        : styles.statusPending
                  }`}
                >
                  {status.type === 'success' ? (
                    <FiCheckCircle size={18} />
                  ) : (
                    <FiAlertCircle size={18} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={status.type === 'submitting'}
              >
                <FiSend size={17} />
                <span>
                  {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
