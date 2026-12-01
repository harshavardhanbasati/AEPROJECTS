import { ArrowRight } from 'lucide-react';
import { PROJECT_CAPABILITY_AREAS, WORKING_PROCESS } from '../../data/solutions';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

export function ProjectCapabilities() {
  return (
    <section
      className="section section--light section--bordered-bottom"
      aria-labelledby="project-capabilities-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Project Capabilities"
          title="Equipped for industrial, utility, and laboratory execution"
          description="Scope areas supported across power generation, water and wastewater treatment, pharmaceutical facilities, and process industries."
          headingId="project-capabilities-heading"
        />

        <div className="grid-3" style={{ marginBottom: '48px' }}>
          {PROJECT_CAPABILITY_AREAS.map((area) => (
            <article key={area.id} className="card service-card">
              <span className="category-card__meta">{area.category}</span>
              <h3 className="h3">{area.title}</h3>
              <p className="service-card__desc">{area.description}</p>
            </article>
          ))}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <span className="eyebrow" style={{ marginBottom: '10px' }}>
            How We Work
          </span>
          <h3 className="h2" style={{ fontSize: 'clamp(1.375rem, 2vw, 1.75rem)' }}>
            Structured engineering delivery from requirement to AMC
          </h3>
        </div>

        <div className="process-grid" style={{ marginBottom: '32px' }}>
          {WORKING_PROCESS.map((stage) => (
            <div key={stage.step} className="card process-step">
              <span className="process-step__num">STEP {stage.step}</span>
              <h4 className="h3" style={{ marginBottom: '8px' }}>
                {stage.title}
              </h4>
              <p className="service-card__desc">{stage.description}</p>
            </div>
          ))}
        </div>

        <Button to="/projects" variant="secondary">
          View All Project Capabilities
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
