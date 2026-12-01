import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EnquiryCTA } from '../components/sections/EnquiryCTA';
import { COMPANY } from '../data/company';
import { CORE_CAPABILITIES, WORKING_PROCESS } from '../data/solutions';

export function AboutPage() {
  useEffect(() => {
    document.title = `About | ${COMPANY.shortName} — ${COMPANY.legalName}`;
  }, []);

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner__inner">
          <span className="eyebrow">About Us</span>
          <h1 className="h1">
            Engineering with purpose across industrial and laboratory systems.
          </h1>
          <p className="body-lg">{COMPANY.overview}</p>
        </div>
      </section>

      <section className="section section--warm section--bordered-bottom">
        <div className="container grid-2">
          <div>
            <span className="eyebrow" style={{ marginBottom: '12px' }}>
              Company Overview
            </span>
            <h2 className="h2" style={{ marginBottom: '16px' }}>
              End-to-end engineering execution
            </h2>
            <p className="body-md" style={{ marginBottom: '16px' }}>
              {COMPANY.overviewExtended}
            </p>
            <p className="body-md">{COMPANY.teamDescription}</p>
          </div>

          <div>
            <div className="media-frame media-3x2">
              <img
                src="/images/engineering-team.webp"
                alt="Illustrative engineering specialists inspecting an industrial monitoring and automation panel"
                width={1200}
                height={756}
                style={{ objectPosition: 'center 25%' }}
                loading="lazy"
              />
            </div>
            <p className="media-caption">
              Illustrative engineering inspection scene. Backed by{' '}
              {COMPANY.experienceStatement}.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--white section--bordered-bottom">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            <article className="card" style={{ padding: '32px' }}>
              <span className="eyebrow" style={{ marginBottom: '12px' }}>
                Our Mission
              </span>
              <h2
                className="h3"
                style={{ fontSize: '22px', marginBottom: '12px' }}
              >
                Reliable performance and long-term client value
              </h2>
              <p className="body-md">{COMPANY.mission}</p>
            </article>

            <article className="card" style={{ padding: '32px' }}>
              <span className="eyebrow" style={{ marginBottom: '12px' }}>
                Our Vision
              </span>
              <h2
                className="h3"
                style={{ fontSize: '22px', marginBottom: '12px' }}
              >
                Trusted engineering partner for industrial and lab projects
              </h2>
              <p className="body-md">{COMPANY.vision}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--light section--bordered-bottom">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Core Competencies</span>
            <h2 className="h2">Six integrated engineering disciplines</h2>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <ul className="check-list">
              {CORE_CAPABILITIES.map((cap) => (
                <li
                  key={cap.id}
                  className="card"
                  style={{ padding: '18px 20px' }}
                >
                  <div className="check-list__item">
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.75}
                      className="check-list__icon"
                      aria-hidden="true"
                    />
                    <div>
                      <strong
                        style={{
                          display: 'block',
                          color: 'var(--color-ink)',
                          marginBottom: '4px',
                        }}
                      >
                        {cap.title}
                      </strong>
                      <span>{cap.summary}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="grid" style={{ gap: '16px' }}>
              {WORKING_PROCESS.map((stage) => (
                <div key={stage.step} className="card process-step">
                  <span className="process-step__num">STAGE {stage.step}</span>
                  <h3 className="h3" style={{ marginBottom: '6px' }}>
                    {stage.title}
                  </h3>
                  <p className="service-card__desc">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
