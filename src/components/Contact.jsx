import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';
import { validateContactForm } from '../utils/validation';

const INITIAL_VALUES = {
  name: '',
  email: '',
  message: '',
};

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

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

    if (submittedPayload) {
      setSubmittedPayload(null);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    const cleaned = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    setErrors({});
    setSubmittedPayload(cleaned);
    setValues(INITIAL_VALUES);
  }

  const mailtoHref = submittedPayload
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${submittedPayload.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedPayload.name}\nReply-To: ${submittedPayload.email}\n\n${submittedPayload.message}`
      )}`
    : null;

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading" className="section-title">
          Contact
        </h2>

        <div className="contact-grid">
          <div className="contact-details">
            <p className="contact-intro">
              I am actively looking for IT internship opportunities and entry-level
              developer roles. Feel free to reach out via email, GitHub, or the form.
            </p>

            <ul className="contact-list">
              <li>
                <span className="contact-label">Email</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="contact-value-link"
                >
                  {PERSONAL_INFO.email}
                </a>
              </li>

              <li>
                <span className="contact-label">GitHub</span>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value-link"
                >
                  github.com/{PERSONAL_INFO.githubHandle}
                </a>
              </li>
            </ul>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
          >
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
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
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={values.message}
                onChange={handleChange}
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

            <div>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </div>

            {submittedPayload && (
              <p className="form-status" role="status">
                Thanks, {submittedPayload.name}. Your message has been validated.
                Since this is a static site, you can also{' '}
                <a href={mailtoHref}>open it in your email client</a> to send
                directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
