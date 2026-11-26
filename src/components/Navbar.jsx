import { useEffect, useState } from 'react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';
import { CloseIcon, MenuIcon } from './Icons';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container nav-bar">
        <a href="#home" className="nav-brand">
          <span className="brand-mark" aria-hidden="true">
            {PERSONAL_INFO.initials}
          </span>
          <span>{PERSONAL_INFO.name}</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
        </button>

        <nav aria-label="Primary navigation">
          <ul
            id="primary-navigation"
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
