import { SKILL_CATEGORIES } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Capabilities</p>
          <h2 id="skills-heading" className="section-title">
            Technical Skills
          </h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and tools I work with across web, backend, and software projects.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.category} className="skill-group">
              <h3 className="skill-group-title">{group.category}</h3>
              <ul className="skill-list">
                {group.items.map((skill) => (
                  <li key={skill} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
