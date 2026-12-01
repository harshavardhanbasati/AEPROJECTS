import { Link } from 'react-router-dom';
import { COMPANY, OFFICE_CONTACTS } from '../../data/company';
import { PRIMARY_NAV } from '../../data/navigation';
import { PRODUCT_CATEGORIES } from '../../data/productCategories';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label={`${COMPANY.legalName} — Home`}>
              <img
                src="/brand/abhyshiv-logo-light.svg"
                alt={`${COMPANY.legalName} logo`}
                width={240}
                height={42}
              />
            </Link>
            <p
              style={{
                fontSize: '14.5px',
                lineHeight: 1.65,
                color: '#CBD5E1',
                maxWidth: '340px',
                marginBottom: '14px',
              }}
            >
              Multidisciplinary engineering solutions in Instrumentation,
              Automation, Electrical, Mechanical works, and Turnkey Laboratory
              systems.
            </p>
            <p
              style={{
                fontSize: '13.5px',
                fontWeight: 600,
                color: '#E7BE22',
              }}
            >
              {COMPANY.tagline}
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-links">
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Equipment Categories</h2>
            <ul className="footer-links">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/products?category=${category.id}`}
                    className="footer-link"
                  >
                    {category.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Contact</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a
                href={`mailto:${COMPANY.email}`}
                className="footer-link"
                style={{ fontWeight: 600, color: '#FFFFFF' }}
              >
                {COMPANY.email}
              </a>
              {OFFICE_CONTACTS.map((office) => (
                <div
                  key={office.id}
                  style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#CBD5E1' }}
                >
                  <strong style={{ color: '#FFFFFF', fontWeight: 600 }}>
                    {office.locationLabel}:
                  </strong>{' '}
                  <a href={office.phoneHref} style={{ textDecoration: 'underline' }}>
                    {office.phoneDisplay}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {CURRENT_YEAR} {COMPANY.legalName} ({COMPANY.domain})
          </span>
          <span>{COMPANY.experienceStatement}</span>
        </div>
      </div>
    </footer>
  );
}
