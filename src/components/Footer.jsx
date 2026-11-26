import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-copy">
            &copy; {currentYear} {PERSONAL_INFO.name}
          </p>
          <p className="footer-meta">
            {PERSONAL_INFO.title} &bull; {PERSONAL_INFO.location}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="footer-nav">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${PERSONAL_INFO.email}`}>Email</a>
            </li>
            <li>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
