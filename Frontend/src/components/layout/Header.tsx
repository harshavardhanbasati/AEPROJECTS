import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { COMPANY } from '../../data/company';
import { PRIMARY_NAV } from '../../data/navigation';
import { Button } from '../ui/Button';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          to="/"
          className="site-logo"
          aria-label={`${COMPANY.legalName} — Home`}
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/brand/abhyshiv-logo.svg"
            alt={`${COMPANY.legalName} logo`}
            width={240}
            height={42}
          />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Button to="/contact" size="sm" className="header-cta-desktop">
            Request an Enquiry
          </Button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}
