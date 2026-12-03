import { Eye, Target } from 'lucide-react';
import { Reveal, RevealGroup, RevealItem } from '../components/motion/Reveal';
import { BannerTitle } from '../components/ui/BannerTitle';
import { ContactBand } from '../components/ui/ContactBand';
import { PageHero } from '../components/ui/PageHero';
import { ABOUT, CORE_COMPETENCIES, SERVICE_STAGES } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta('About Us', ABOUT.intro, '/about');

  return (
    <>
      <PageHero title="About Us" lead={ABOUT.intro} image="/images/brochure/power.webp" />

      <section className="section" aria-labelledby="about-services">
        <div className="container split">
          <Reveal>
            <h2 id="about-services" className="h2">
              End-to-end services
            </h2>
            <p className="lead">{ABOUT.services}</p>
          </Reveal>
          <RevealGroup as="ol" className="stage-list">
            {SERVICE_STAGES.map((stage, index) => (
              <RevealItem as="li" key={stage}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {stage}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="about-team">
        <div className="container split split--media">
          <Reveal className="framed-photo">
            <img src="/images/brochure/robots.webp" alt="Automated production line with robotic arms" loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <BannerTitle id="about-team">Experienced Team</BannerTitle>
            <p className="lead">{ABOUT.team}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="about-competencies">
        <div className="container">
          <Reveal>
            <BannerTitle id="about-competencies">Our Core Competencies</BannerTitle>
          </Reveal>
          <RevealGroup as="ul" className="competency-grid">
            {CORE_COMPETENCIES.map((item, index) => (
              <RevealItem as="li" key={item} className="competency">
                <span className="competency__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="competency__title">{item}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section section--navy" aria-label="Mission and vision">
        <div className="container mv-grid">
          <Reveal className="mv-card">
            <Target size={28} aria-hidden="true" />
            <h2>Our Mission</h2>
            <p>{ABOUT.mission}</p>
          </Reveal>
          <Reveal className="mv-card" delay={0.1}>
            <Eye size={28} aria-hidden="true" />
            <h2>Our Vision</h2>
            <p>{ABOUT.vision}</p>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
