import { PERSONAL_INFO } from '../data/portfolio';
import SocialLinks from './SocialLinks';

function resolvePublicAsset(path) {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const base = import.meta.env?.BASE_URL || '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export default function Hero() {
  const profileSrc = resolvePublicAsset(PERSONAL_INFO.profileImage);

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            BIT Student &bull; Open to IT Internships
          </p>

          <h1 id="hero-heading" className="hero-title">
            Hi, I&apos;m {PERSONAL_INFO.name}.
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

          <SocialLinks
            className="hero-socials"
            iconSize={18}
            ariaLabel="Hero social media profiles"
          />
        </div>

        <div className="hero-photo-wrapper">
          <div className="hero-photo-frame">
            <img
              src={profileSrc}
              alt={PERSONAL_INFO.profileImageAlt}
              width="1448"
              height="1086"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
