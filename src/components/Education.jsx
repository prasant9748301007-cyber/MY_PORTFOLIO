import { EDUCATION_INFO } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <h2 id="education-heading" className="section-title">
          Education
        </h2>

        <div className="education-card">
          <h3 className="education-degree">{EDUCATION_INFO.degree}</h3>
          <p className="education-description">{EDUCATION_INFO.description}</p>
        </div>
      </div>
    </section>
  );
}
