import { PERSONAL_INFO } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <p className="hero-kicker">Developer Portfolio</p>
          <h1 id="hero-heading" className="hero-title">
            {PERSONAL_INFO.name}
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
        </div>

        <div className="hero-photo-frame">
          <img
            src={PERSONAL_INFO.profileImage}
            alt={PERSONAL_INFO.profileImageAlt}
            width="180"
            height="202"
          />
        </div>
      </div>
    </section>
  );
}
