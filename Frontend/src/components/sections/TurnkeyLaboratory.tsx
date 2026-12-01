import { CheckCircle2 } from 'lucide-react';
import { TURNKEY_FEATURES } from '../../data/solutions';
import { Button } from '../ui/Button';

export function TurnkeyLaboratory() {
  return (
    <section
      className="section section--white section--bordered-bottom"
      aria-labelledby="turnkey-heading"
    >
      <div className="container grid-2">
        <div>
          <div className="media-frame media-16x9">
            <img
              src="/images/laboratory-overview.webp"
              alt="Illustrative turnkey industrial laboratory interior with analytical benches, microscopes, and testing stations"
              width={1400}
              height={803}
              style={{ objectPosition: 'center center' }}
              loading="lazy"
            />
          </div>
          <p className="media-caption">
            Illustrative turnkey laboratory layout showing central testing
            island and analytical workstations.
          </p>
        </div>

        <div>
          <span className="eyebrow" style={{ marginBottom: '12px' }}>
            Turnkey Laboratory Solutions
          </span>
          <h2 id="turnkey-heading" className="h2" style={{ marginBottom: '16px' }}>
            Integrated laboratory solutions, from setup to support
          </h2>
          <p className="body-md" style={{ marginBottom: '20px' }}>
            From complete stationary laboratories and mobile testing vans to
            automation works, SWAS panels, and quality analysis systems, our
            engineering scope brings equipment supply and site integration
            together.
          </p>

          <ul className="check-list" style={{ marginBottom: '28px' }}>
            {TURNKEY_FEATURES.map((feature) => (
              <li key={feature} className="check-list__item">
                <CheckCircle2
                  size={18}
                  strokeWidth={1.75}
                  className="check-list__icon"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Button to="/solutions#turnkey-laboratories" variant="secondary">
            Explore Turnkey Scope
          </Button>
        </div>
      </div>
    </section>
  );
}
