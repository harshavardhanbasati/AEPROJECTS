import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { Button } from '../ui/Button';

export function AboutPreview() {
  return (
    <section
      className="section section--light section--bordered-bottom"
      aria-labelledby="about-preview-heading"
    >
      <div className="container grid-2">
        <div>
          <span className="eyebrow" style={{ marginBottom: '12px' }}>
            About ABHYSHIV
          </span>
          <h2 id="about-preview-heading" className="h2" style={{ marginBottom: '18px' }}>
            Multidisciplinary engineering with turnkey accountability
          </h2>
          <p className="body-lg" style={{ marginBottom: '16px' }}>
            {COMPANY.overview}
          </p>
          <p className="body-md" style={{ marginBottom: '26px' }}>
            Backed by <strong>{COMPANY.experienceStatement}</strong>, our team
            supports projects from engineering design and equipment supply
            through installation, calibration, commissioning, and after-sales
            maintenance.
          </p>
          <Button to="/about" variant="secondary">
            About Our Company
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <div>
          <div className="media-frame media-3x2">
            <img
              src="/images/engineering-team.webp"
              alt="Illustrative engineering team reviewing an industrial water monitoring control panel"
              width={1200}
              height={756}
              style={{ objectPosition: 'center 25%' }}
              loading="lazy"
            />
          </div>
          <p className="media-caption">
            Illustrative industrial field inspection scene depicting process
            monitoring and instrumentation commissioning.
          </p>
        </div>
      </div>
    </section>
  );
}
