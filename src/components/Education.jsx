import { EDUCATION_LIST } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Academic Background</p>
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
        </div>

        <ol className="education-timeline">
          {EDUCATION_LIST.map((entry) => (
            <li key={entry.id} className="education-item">
              <div className="education-marker" aria-hidden="true" />
              <div className="education-card">
                <div className="education-top">
                  <h3 className="education-degree">{entry.degree}</h3>
                  {entry.period && <span className="education-period">{entry.period}</span>}
                </div>
                <p className="education-institution">{entry.institution}</p>
                <p className="education-location">{entry.location}</p>
                {entry.details && <p className="education-details">{entry.details}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
