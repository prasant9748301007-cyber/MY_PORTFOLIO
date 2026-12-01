import { useRef, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  getEmailJsConfig,
  getRemainingCooldownSeconds,
  recordSentTimestamp,
} from '../utils/contact';
import { validateContactForm } from '../utils/validation';
import { MailIcon, MapPinIcon, PhoneIcon } from './Icons';
import SocialLinks from './SocialLinks';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const isSubmittingRef = useRef(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (statusMessage) {
      setStatusMessage(null);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmittingRef.current || isSending) {
      return;
    }

    // Honeypot check: ignore automated bot submissions without faking success.
    if (values.website.trim() !== '') {
      setStatusMessage({
        type: 'error',
        text: `Unable to send your message automatically. Please email ${PERSONAL_INFO.email} directly.`,
      });
      return;
    }

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage(null);
      return;
    }

    const remainingCooldown = getRemainingCooldownSeconds();
    if (remainingCooldown > 0) {
      setStatusMessage({
        type: 'error',
        text: `Please wait ${remainingCooldown} second${remainingCooldown === 1 ? '' : 's'} before sending another message.`,
      });
      return;
    }

    const config = getEmailJsConfig();
    if (!config.isConfigured) {
      setStatusMessage({
        type: 'error',
        text: `Email sending is not configured yet. Please email me directly at ${PERSONAL_INFO.email}.`,
      });
      return;
    }

    const cleaned = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    setErrors({});
    setStatusMessage(null);
    setIsSending(true);
    isSubmittingRef.current = true;

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      const response = await emailjs.send(
        config.serviceId,
        config.templateId,
        {
          name: cleaned.name,
          email: cleaned.email,
          title: cleaned.subject,
          from_name: cleaned.name,
          from_email: cleaned.email,
          reply_to: cleaned.email,
          subject: cleaned.subject,
          message: cleaned.message,
          to_name: PERSONAL_INFO.name,
          to_email: PERSONAL_INFO.email,
        },
        { publicKey: config.publicKey }
      );

      if (response?.status && response.status >= 200 && response.status < 300) {
        recordSentTimestamp();
        setValues(INITIAL_VALUES);
        setStatusMessage({
          type: 'success',
          text: `Thank you, ${cleaned.name}. Your message has been sent to ${PERSONAL_INFO.email}.`,
        });
      } else {
        setStatusMessage({
          type: 'error',
          text: `Something went wrong while sending your message. Please try again or email ${PERSONAL_INFO.email}.`,
        });
      }
    } catch (error) {
      const detail =
        typeof error?.text === 'string' && error.text.trim()
          ? ` (${error.text.trim()})`
          : '';
      setStatusMessage({
        type: 'error',
        text: `Failed to send your message${detail}. Please try again or email me directly at ${PERSONAL_INFO.email}.`,
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSending(false);
    }
  }

  return (
    <section id="contact" className="section section--tinted" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Get In Touch</p>
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>
          <p className="section-subtitle">
            I am currently looking for IT internship opportunities where I can learn, contribute, and gain practical industry experience.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-details">
            <ul className="contact-list">
              <li className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <MailIcon size={18} />
                </span>
                <div>
                  <span className="contact-label">Email</span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="contact-value-link"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </li>

              <li className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <PhoneIcon size={18} />
                </span>
                <div>
                  <span className="contact-label">Phone</span>
                  <a href={PERSONAL_INFO.phoneHref} className="contact-value-link">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <MapPinIcon size={18} />
                </span>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{PERSONAL_INFO.location}</span>
                </div>
              </li>

              <li className="contact-card contact-card--social">
                <div>
                  <span className="contact-label">Social Profiles</span>
                  <SocialLinks
                    className="contact-socials"
                    iconSize={18}
                    ariaLabel="Contact social media profiles"
                  />
                </div>
              </li>
            </ul>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
          >
            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                disabled={isSending}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your name"
                required
              />
              {errors.name && (
                <p id="contact-name-error" className="form-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                disabled={isSending}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                required
              />
              {errors.email && (
                <p id="contact-email-error" className="form-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                disabled={isSending}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Internship opportunity or project inquiry"
                required
              />
              {errors.subject && (
                <p id="contact-subject-error" className="form-error" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={values.message}
                onChange={handleChange}
                disabled={isSending}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                placeholder="Write a brief message..."
                required
              />
              {errors.message && (
                <p id="contact-message-error" className="form-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSending}
                aria-busy={isSending}
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
              <p className="form-note">
                Messages are sent directly to {PERSONAL_INFO.email}.
              </p>
            </div>

            {statusMessage && (
              <p
                className={`form-status ${
                  statusMessage.type === 'error' ? 'form-status--error' : ''
                }`}
                role={statusMessage.type === 'error' ? 'alert' : 'status'}
              >
                {statusMessage.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
