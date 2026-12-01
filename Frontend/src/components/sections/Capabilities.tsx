import { CORE_CAPABILITIES } from '../../data/solutions';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceCard } from '../ui/ServiceCard';

export function Capabilities() {
  return (
    <section
      className="section section--white section--bordered-bottom"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Engineering capabilities across critical operations"
          description="Multidisciplinary execution across instrumentation, automation, electrical, and laboratory systems."
          headingId="capabilities-heading"
        />
        <div className="grid-3">
          {CORE_CAPABILITIES.map((item) => (
            <ServiceCard
              key={item.id}
              title={item.title}
              description={item.summary}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
