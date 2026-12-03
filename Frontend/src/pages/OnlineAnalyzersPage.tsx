import { ArrowRight } from 'lucide-react';
import { Reveal, RevealGroup, RevealItem } from '../components/motion/Reveal';
import { Button } from '../components/ui/Button';
import { ContactBand } from '../components/ui/ContactBand';
import { PageHero } from '../components/ui/PageHero';
import { ONLINE_ANALYZERS } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const DESCRIPTION =
  'Online analyzers and sensors for power plants, water treatment plants, STP / ETP effluent treatment and environmental discharge monitoring.';

export function OnlineAnalyzersPage() {
  usePageMeta('Online Analyzers', DESCRIPTION, '/online-analyzers');

  return (
    <>
      <PageHero
        title="Online Analyzers"
        lead="Online parameters and sensors by application and plant."
        image="/images/brochure/online-plant.webp"
      />

      <section className="section" aria-labelledby="analyzer-table-title">
        <div className="container">
          <Reveal>
            <h2 id="analyzer-table-title" className="visually-hidden">
              Application / plant and online parameters / sensors
            </h2>
            <div className="analyzer-table__head" aria-hidden="true">
              <span>Application / Plant</span>
              <span>Online Parameters / Sensors</span>
            </div>
          </Reveal>
          <RevealGroup as="ul" className="analyzer-table">
            {ONLINE_ANALYZERS.map((row) => (
              <RevealItem as="li" key={row.plant} className="analyzer-row">
                <h3 className="analyzer-row__plant">{row.plant}</h3>
                <p className="analyzer-row__params">
                  <span className="visually-hidden">Online parameters / sensors: </span>
                  {row.parameters}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="center-action">
            <Button to="/contact?topic=Online%20Analyzers">
              Enquire about online analyzers <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
