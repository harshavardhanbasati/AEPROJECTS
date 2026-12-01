import { useEffect } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { EnquiryCTA } from '../components/sections/EnquiryCTA';
import { Button } from '../components/ui/Button';
import { COMPANY, buildMailtoHref } from '../data/company';
import { PRODUCT_CATEGORIES } from '../data/productCategories';
import { SOLUTIONS_LIST } from '../data/solutions';

export function SolutionsPage() {
  useEffect(() => {
    document.title = `Solutions | ${COMPANY.shortName} — ${COMPANY.legalName}`;
  }, []);

  const onlineCategory = PRODUCT_CATEGORIES.find(
    (item) => item.id === 'online-analyzers'
  );

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner__inner">
          <span className="eyebrow">Solutions &amp; Services</span>
          <h1 className="h1">
            Industrial engineering, automation, and turnkey laboratory services.
          </h1>
          <p className="body-lg">
            End-to-end engineering support covering design, supply,
            installation, commissioning, calibration, and annual maintenance.
          </p>
        </div>
      </section>

      <section className="section section--warm section--bordered-bottom">
        <div className="container grid" style={{ gap: '24px' }}>
          {SOLUTIONS_LIST.map((solution, index) => (
            <article
              key={solution.id}
              id={solution.id}
              className="card"
              style={{
                padding: 'clamp(24px, 3vw, 36px)',
                scrollMarginTop: '96px',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gap: '24px',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  alignItems: 'start',
                }}
              >
                <div>
                  <span
                    className="process-step__num"
                    style={{ marginBottom: '10px' }}
                  >
                    0{index + 1}
                  </span>
                  <h2 className="h2" style={{ fontSize: 'clamp(1.375rem, 2vw, 1.75rem)', marginBottom: '12px' }}>
                    {solution.title}
                  </h2>
                  <p className="body-md" style={{ marginBottom: '20px' }}>
                    {solution.summary}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    <Button
                      to={`/contact?topic=${encodeURIComponent(solution.title)}`}
                      variant="primary"
                      size="sm"
                    >
                      Discuss Requirement
                    </Button>
                    <Button
                      href={buildMailtoHref(solution.enquirySubject)}
                      variant="secondary"
                      size="sm"
                    >
                      <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                      Email Enquiry
                    </Button>
                  </div>
                </div>

                <ul className="check-list" style={{ paddingTop: '6px' }}>
                  {solution.scopePoints.map((point) => (
                    <li key={point} className="check-list__item">
                      <CheckCircle2
                        size={18}
                        strokeWidth={1.75}
                        className="check-list__icon"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {onlineCategory?.applications && (
        <section className="section section--white section--bordered-bottom">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Online Analyzers</span>
              <h2 className="h2">Application areas &amp; monitored parameters</h2>
              <p className="body-md">
                Continuous online monitoring configurations outlined in the
                company brochure for power, water, wastewater, and discharge
                compliance.
              </p>
            </div>

            <div className="grid-2" style={{ alignItems: 'stretch' }}>
              {onlineCategory.applications.map((row) => (
                <article
                  key={row.application}
                  className="card"
                  style={{ padding: '24px' }}
                >
                  <h3 className="h3" style={{ marginBottom: '10px' }}>
                    {row.application}
                  </h3>
                  <p className="service-card__desc">{row.parameters}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquiryCTA />
    </>
  );
}
