import { SOCIAL_LINKS } from '../data/portfolio';
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons';

const ICON_BY_ID = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
};

/**
 * Renders the portfolio's external social profile links as consistent icon links.
 */
export default function SocialLinks({
  className = 'social-links',
  iconSize = 18,
  ariaLabel = 'Social media profiles',
}) {
  return (
    <div className={className} aria-label={ariaLabel}>
      {SOCIAL_LINKS.map((item) => {
        const Icon = ICON_BY_ID[item.id];
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label={item.ariaLabel}
            title={item.label}
          >
            {Icon && <Icon size={iconSize} />}
          </a>
        );
      })}
    </div>
  );
}
