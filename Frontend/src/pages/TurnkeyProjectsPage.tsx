import { Reveal, RevealGroup, RevealItem } from '../components/motion/Reveal';
import { BannerTitle } from '../components/ui/BannerTitle';
import { ContactBand } from '../components/ui/ContactBand';
import { PageHero } from '../components/ui/PageHero';
import { DISCIPLINES, PROJECT_SECTORS, TURNKEY_PROJECTS } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const DESCRIPTION =
  'Turnkey projects: complete laboratory setup, mobile laboratory, automation works, SWAS systems and quality analysis systems for pharma, power, STP, ETP and WTP.';

export function TurnkeyProjectsPage() {
  usePageMeta('Turnkey Projects', DESCRIPTION, '/turnkey-projects');

  return (
    <>
      <PageHero
        title="Turnkey Projects"
        lead="Complete Laboratory Setup · Mobile Laboratory · Automation Works · SWAS Systems · Quality Analysis Systems"
        image="/images/brochure/lab-setup.webp"
      />

      {TURNKEY_PROJECTS.map((project, index) => (
        <section
          key={project.id}
          id={project.id}
          className={`section project-section ${index % 2 === 1 ? 'section--tint' : ''}`}
          aria-labelledby={`${project.id}-title`}
        >
          <div className="container">
            <Reveal>
              <BannerTitle id={`${project.id}-title`}>{project.title}</BannerTitle>
            </Reveal>
            <RevealGroup className={`gallery gallery--${project.images.length}`}>
              {project.images.map((image) => (
                <RevealItem key={image.src} className="gallery__item">
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      ))}

      <section className="section section--navy" aria-labelledby="sectors-title">
        <div className="container">
          <Reveal>
            <BannerTitle id="sectors-title">{DISCIPLINES.join(' / ')}</BannerTitle>
          </Reveal>
          <RevealGroup as="ul" className="sector-grid">
            {PROJECT_SECTORS.map((sector) => (
              <RevealItem as="li" key={sector} className="sector-card">
                <span>{sector}</span>
              </RevealItem>
            ))}
            <RevealItem as="li" className="sector-card sector-card--more">
              <span>More projects</span>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
