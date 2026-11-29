import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';
import SocialLinks from './SocialLinks';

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
          </ul>
        </nav>

        <SocialLinks
          className="footer-socials"
          iconSize={18}
          ariaLabel="Footer social media links"
        />
      </div>
    </footer>
  );
}
