import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';
import { CloseIcon, MenuIcon } from './Icons';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const shouldRestoreFocusRef = useRef(false);

  const closeMenu = useCallback(({ restoreFocus = false } = {}) => {
    shouldRestoreFocusRef.current = restoreFocus;
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 769px)');

    function handleViewportChange(event) {
      if (event.matches) {
        shouldRestoreFocusRef.current = false;
        setMenuOpen(false);
      }
    }

    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      if (shouldRestoreFocusRef.current) {
        shouldRestoreFocusRef.current = false;
        toggleButtonRef.current?.focus();
      }
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu({ restoreFocus: true });
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) {
        return;
      }

      const focusableElements = Array.from(
        drawerRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      );
      if (focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === firstElement ||
          !drawerRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (
        document.activeElement === lastElement ||
        !drawerRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header className="site-header">
        <div className="container nav-bar">
          <a href="#home" className="nav-brand">
            <span className="brand-mark" aria-hidden="true">
              {PERSONAL_INFO.initials}
            </span>
            <span>{PERSONAL_INFO.name}</span>
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuIcon size={18} />
          </button>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <ul id="primary-navigation" className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => closeMenu({ restoreFocus: true })}
      />

      <aside
        ref={drawerRef}
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-drawer-header">
          <a
            href="#home"
            className="nav-brand"
            onClick={() => closeMenu({ restoreFocus: false })}
          >
            <span className="brand-mark" aria-hidden="true">
              {PERSONAL_INFO.initials}
            </span>
            <span>{PERSONAL_INFO.name}</span>
          </a>

          <button
            ref={closeButtonRef}
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => closeMenu({ restoreFocus: true })}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile navigation links">
          <ul className="mobile-drawer-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => closeMenu({ restoreFocus: false })}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
