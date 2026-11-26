import { PERSONAL_INFO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            BIT Student &bull; Open to IT Internships
          </p>

          <h1 id="hero-heading" className="hero-title">
            Hi, I&apos;m {PERSONAL_INFO.name}
          </h1>

          <p className="hero-subtitle">{PERSONAL_INFO.title}</p>
          <p className="hero-description">{PERSONAL_INFO.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials" aria-label="Social profiles">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero-photo-wrapper">
          <div className="hero-photo-frame">
            <img
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.profileImageAlt}
              width="240"
              height="270"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
