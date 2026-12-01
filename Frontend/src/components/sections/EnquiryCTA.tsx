import { Mail, Phone } from 'lucide-react';
import { COMPANY, OFFICE_CONTACTS, buildMailtoHref } from '../../data/company';
import { Button } from '../ui/Button';

export function EnquiryCTA() {
  const mailHref = buildMailtoHref(
    'Engineering Requirement Enquiry — AE Projects'
  );

  return (
    <section
      className="section section--white"
      aria-labelledby="enquiry-cta-heading"
    >
      <div className="container">
        <div
          className="card"
          style={{
            padding: 'clamp(28px, 4vw, 48px)',
            backgroundColor: 'var(--color-bg-warm)',
            display: 'grid',
            gap: '28px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            alignItems: 'center',
          }}
        >
          <div>
            <span className="eyebrow" style={{ marginBottom: '12px' }}>
              Project &amp; Equipment Enquiries
            </span>
            <h2
              id="enquiry-cta-heading"
              className="h2"
              style={{ marginBottom: '12px' }}
            >
              Have an engineering requirement?
            </h2>
            <p className="body-md">
              Share your plant application, laboratory scope, or equipment list
              with our team via email or regional contact numbers.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Button to="/contact" variant="primary">
                Request an Enquiry
              </Button>
              <Button href={mailHref} variant="secondary">
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                {COMPANY.email}
              </Button>
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px 20px',
                fontSize: '14px',
                color: 'var(--color-body)',
              }}
            >
              {OFFICE_CONTACTS.map((office) => (
                <a
                  key={office.id}
                  href={office.phoneHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    minHeight: '36px',
                  }}
                >
                  <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {office.region}: {office.phoneDisplay}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
