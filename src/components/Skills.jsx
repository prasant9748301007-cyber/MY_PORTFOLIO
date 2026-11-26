import { SKILL_CATEGORIES } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <h2 id="skills-heading" className="section-title">
          Skills
        </h2>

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
