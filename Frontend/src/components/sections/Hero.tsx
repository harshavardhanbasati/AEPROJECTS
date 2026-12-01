import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow">Industrial &amp; Laboratory Engineering</span>
          <h1 id="hero-heading" className="h1">
            Engineering solutions built around precision.
          </h1>
          <p className="hero__copy">
            Instrumentation, automation, laboratory systems, and integrated
            engineering support for industrial operations.
          </p>
          <div className="hero__actions">
            <Button to="/contact" variant="primary">
              Discuss Your Requirement
            </Button>
            <Button to="/solutions" variant="ghost">
              Explore Our Solutions
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
          <p className="hero__tagline">
            {COMPANY.legalName} &mdash; {COMPANY.tagline}
          </p>
        </div>

        <div className="hero__visual">
          <div className="media-frame hero__media">
            <img
              src="/images/hero-industrial-laboratory.webp"
              alt="Industrial analytical laboratory bench with wall-mounted process instrumentation and control cabinet"
              width={1376}
              height={768}
              style={{ objectPosition: '72% center' }}
              fetchPriority="high"
            />
          </div>
          <p className="media-caption">
            Illustrative laboratory and instrumentation environment representing
            AE Projects engineering scope.
          </p>
        </div>
      </div>
    </section>
  );
}
