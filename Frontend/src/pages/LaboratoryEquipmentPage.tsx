import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, RevealGroup, RevealItem } from '../components/motion/Reveal';
import { SideTag } from '../components/ui/BannerTitle';
import { ContactBand } from '../components/ui/ContactBand';
import { PageHero } from '../components/ui/PageHero';
import { EQUIPMENT_CATEGORIES } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const DESCRIPTION =
  'Laboratory equipment for water analysis, oil analysis, bacteriology labs and coal analysis from ABHYSHIV Engineering & Projects Pvt. Ltd.';

export function LaboratoryEquipmentPage() {
  usePageMeta('Laboratory Equipment', DESCRIPTION, '/laboratory-equipment');

  return (
    <>
      <PageHero
        title="Laboratory Equipment"
        lead="Water Analysis · Oil Analysis · Bacteriology Lab · Coal Analysis"
        image="/images/brochure/lab-instr.webp"
      />

      <nav className="chip-nav" aria-label="Equipment categories">
        <div className="container chip-nav__inner">
          {EQUIPMENT_CATEGORIES.map((category) => (
            <a key={category.id} href={`#${category.id}`} className="chip">
              {category.title}
            </a>
          ))}
        </div>
      </nav>

      {EQUIPMENT_CATEGORIES.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`section equipment-section ${index % 2 === 1 ? 'section--tint equipment-section--flip' : ''}`}
          aria-labelledby={`${category.id}-title`}
        >
          <div className="container equipment-section__inner">
            <Reveal className="equipment-section__media">
              <img src={category.image} alt={category.imageAlt} loading="lazy" />
              <SideTag>{category.title}</SideTag>
            </Reveal>
            <div>
              <Reveal>
                <h2 id={`${category.id}-title`} className="h2">
                  {category.title}
                </h2>
              </Reveal>
              <RevealGroup as="ul" className="item-list">
                {category.items.map((item) => (
                  <RevealItem as="li" key={item}>
                    {item}
                  </RevealItem>
                ))}
              </RevealGroup>
              <Reveal>
                <Link to={`/contact?topic=Laboratory%20Equipment`} className="text-link">
                  Enquire about {category.title.toLowerCase()} equipment <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <ContactBand />
    </>
  );
}
