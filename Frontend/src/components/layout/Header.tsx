import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COMPANY, PRIMARY_NAV } from '../../data/site';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8));

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link
          to="/"
          className="site-logo"
          aria-label={`${COMPANY.legalName}, home`}
          onClick={() => setMobileOpen(false)}
        >
          <img src="/brand/abhyshiv-logo.svg" alt="" width={240} height={60} />
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.to);
            const isContact = item.to === '/contact';
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={`nav-link ${isContact ? 'nav-link--cta' : ''} ${active ? 'nav-link--active' : ''}`}
              >
                {item.label}
                {active && !isContact && (
                  <motion.span
                    layoutId="nav-underline"
                    className="nav-link__bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <MobileNavigation isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
