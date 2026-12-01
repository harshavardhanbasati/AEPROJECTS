import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EnquiryCTA } from '../components/sections/EnquiryCTA';
import { Button } from '../components/ui/Button';
import { COMPANY } from '../data/company';
import {
  PROJECT_CAPABILITY_AREAS,
  WORKING_PROCESS,
} from '../data/solutions';

export function ProjectsPage() {
  useEffect(() => {
    document.title = `Project Capabilities | ${COMPANY.shortName} — ${COMPANY.legalName}`;
  }, []);

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner__inner">
          <span className="eyebrow">Project Capabilities</span>
          <h1 className="h1">
            Turnkey execution across industrial plants and laboratories.
          </h1>
          <p className="body-lg">
            AE Projects undertakes multidisciplinary instrumentation,
            automation, electrical, mechanical, and laboratory setup projects
            across power, water treatment, pharmaceutical, and process sectors.
          </p>
        </div>
      </section>

      <section className="section section--warm section--bordered-bottom">
        <div className="container grid-2" style={{ marginBottom: '48px' }}>
          <div>
            <div className="media-frame media-16x9">
              <img
                src="/images/laboratory-overview.webp"
                alt="Illustrative turnkey laboratory workspace equipped with analytical instruments"
                width={1400}
                height={803}
                style={{ objectPosition: 'center center' }}
                loading="lazy"
              />
            </div>
            <p className="media-caption">
              Illustrative laboratory setup visual. Verified project case
              studies and site photographs will be published upon client
              approval.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="eyebrow">Scope Overview</span>
            <h2 className="h2">Equipped for single-point turnkey delivery</h2>
            <p className="body-md">
              Our project capabilities cover design support, equipment
              selection and supply, installation, calibration, commissioning,
              and post-handover maintenance across industrial facilities and
              testing laboratories.
            </p>
            <div>
              <Button to="/contact?topic=Turnkey%20Project%20Enquiry" variant="primary">
                Discuss a Project Scope
              </Button>
            </div>
          </div>
        </div>

        <div className="container grid-3">
          {PROJECT_CAPABILITY_AREAS.map((area) => (
            <article
              key={area.id}
              className="card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <span className="category-card__meta">{area.category}</span>
              <h2 className="h3">{area.title}</h2>
              <p className="service-card__desc">{area.description}</p>
              <ul className="check-list" style={{ marginTop: '4px' }}>
                {area.highlights.map((item) => (
                  <li key={item} className="check-list__item" style={{ fontSize: '14px' }}>
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.75}
                      className="check-list__icon"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--white section--bordered-bottom">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Execution Sequence</span>
            <h2 className="h2">From technical scoping to AMC support</h2>
          </div>

          <div className="process-grid">
            {WORKING_PROCESS.map((stage) => (
              <div key={stage.step} className="card process-step">
                <span className="process-step__num">STEP {stage.step}</span>
                <h3 className="h3" style={{ marginBottom: '8px' }}>
                  {stage.title}
                </h3>
                <p className="service-card__desc">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
