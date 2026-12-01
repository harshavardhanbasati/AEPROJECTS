import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SOLUTIONS_LIST } from '../../data/solutions';
import { SectionHeading } from '../ui/SectionHeading';

export function Solutions() {
  return (
    <section
      className="section section--white section--bordered-bottom"
      aria-labelledby="solutions-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Solutions &amp; Services"
          title="From design and supply to commissioning and AMC"
          description="Practical industrial and laboratory engineering services built around safety, measurement accuracy, and operational continuity."
          headingId="solutions-heading"
        />

        <div className="editorial-list">
          {SOLUTIONS_LIST.map((solution) => (
            <article key={solution.id} className="editorial-row">
              <div className="editorial-row__title-wrap">
                <span className="editorial-row__rule" aria-hidden="true" />
                <h3 className="h3">{solution.title}</h3>
              </div>
              <p className="body-md">{solution.summary}</p>
              <Link
                to={`/solutions#${solution.id}`}
                className="text-link"
                aria-label={`View details for ${solution.title}`}
              >
                View scope
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
