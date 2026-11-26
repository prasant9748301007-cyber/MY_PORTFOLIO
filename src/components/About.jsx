import { ABOUT_INFO } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="section section--tinted" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Profile</p>
          <h2 id="about-heading" className="section-title">
            About Me
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            {ABOUT_INFO.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="highlights-grid">
            {ABOUT_INFO.highlights.map((item) => (
              <div key={item.label} className="highlight-item">
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
