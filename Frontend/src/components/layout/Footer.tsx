import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY, OFFICES, PRIMARY_NAV } from '../../data/site';

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__slogan">
        <div className="container">
          <p>&ldquo;{COMPANY.slogan}&rdquo;</p>
        </div>
      </div>

      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img src="/brand/abhyshiv-logo-light.svg" alt={COMPANY.legalName} width={240} height={60} />
          <p className="site-footer__tagline">{COMPANY.tagline}</p>
          <ul className="site-footer__direct">
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </li>
            <li>
              <Globe size={16} aria-hidden="true" />
              <a href={COMPANY.siteUrl}>{COMPANY.website}</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="site-footer__heading">Explore</h2>
          <ul className="site-footer__links">
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__offices">
          <h2 className="site-footer__heading">Contact Us</h2>
          <ul>
            {OFFICES.map((office) => (
              <li key={office.id}>
                <strong>{office.region}</strong>
                <a href={office.phoneHref}>
                  <Phone size={14} aria-hidden="true" />
                  {office.phoneDisplay}
                </a>
                <span>
                  <MapPin size={14} aria-hidden="true" />
                  {office.location}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container site-footer__base">
        <p>
          &copy; {YEAR} {COMPANY.legalName} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
