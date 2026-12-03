import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Reveal, RevealGroup, RevealItem } from '../components/motion/Reveal';
import { Tilt3D } from '../components/motion/Tilt3D';
import { BannerTitle, SideTag } from '../components/ui/BannerTitle';
import { BrandStrip } from '../components/ui/BrandStrip';
import { Button } from '../components/ui/Button';
import { GearVideo } from '../components/ui/GearVideo';
import { ContactBand } from '../components/ui/ContactBand';
import {
  ABOUT,
  COMPANY,
  CORE_COMPETENCIES,
  DISCIPLINES,
  EQUIPMENT_CATEGORIES,
  ONLINE_ANALYZERS,
  TURNKEY_PROJECTS,
} from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const heroText = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const heroLine = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function HomePage() {
  usePageMeta('', ABOUT.intro, '/');

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <motion.div className="hero__copy" initial="hidden" animate="visible" variants={heroText}>
            <motion.p className="hero__disciplines" variants={heroLine}>
              {DISCIPLINES.join(' · ')}
            </motion.p>
            <motion.h1 className="hero__title" variants={heroLine}>
              {COMPANY.name}
              <span>{COMPANY.subName}</span>
            </motion.h1>
            <motion.p className="hero__tagline" variants={heroLine}>
              {COMPANY.tagline}
            </motion.p>
            <motion.p className="hero__lead" variants={heroLine}>
              {ABOUT.intro}
            </motion.p>
            <motion.div className="hero__actions" variants={heroLine}>
              <Button to="/laboratory-equipment">
                Laboratory Equipment <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary">
                <Mail size={16} aria-hidden="true" /> Contact Us
              </Button>
            </motion.div>
          </motion.div>
          <div className="hero__visual">
            <GearVideo />
          </div>
        </div>
      </section>

      <BrandStrip />

      <section className="section" aria-labelledby="home-about">
        <div className="container split">
          <Reveal>
            <BannerTitle id="home-about">About Us</BannerTitle>
            <p className="lead">{ABOUT.services}</p>
            <Link to="/about" className="text-link">
              More about us <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="team-card">
            <p className="team-card__figure">
              25 <span>years of combined expertise</span>
            </p>
            <h3 className="team-card__title">Experienced Team</h3>
            <p>{ABOUT.team}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="home-competencies">
        <div className="container">
          <Reveal>
            <BannerTitle id="home-competencies">Our Core Competencies</BannerTitle>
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

      <section className="section" aria-labelledby="home-equipment">
        <div className="container">
          <Reveal className="section-head">
            <BannerTitle id="home-equipment">Laboratory Equipment</BannerTitle>
            <Link to="/laboratory-equipment" className="text-link">
              View all equipment <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <RevealGroup className="equipment-grid">
            {EQUIPMENT_CATEGORIES.map((category) => (
              <RevealItem key={category.id}>
                <Tilt3D className="tilt-fill" max={7} lift={14}>
                  <Link to={`/laboratory-equipment#${category.id}`} className="photo-card">
                    <div className="photo-card__media">
                      <img src={category.image} alt={category.imageAlt} loading="lazy" />
                      <SideTag>{category.title}</SideTag>
                    </div>
                    <div className="photo-card__body">
                      <h3>{category.title}</h3>
                      <p>{category.items.slice(0, 4).join(' · ')}</p>
                      <span className="photo-card__more">
                        {category.items.length} items <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Tilt3D>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="home-analyzers">
        <div className="container">
          <Reveal className="section-head">
            <BannerTitle id="home-analyzers">Online Analyzers</BannerTitle>
            <Link to="/online-analyzers" className="text-link text-link--light">
              Parameters by plant <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="analyzer-preview">
            <Reveal className="analyzer-preview__media">
              <img
                src="/images/brochure/online-plant.webp"
                alt="Water treatment and power plant installation with online analyzer panels"
                loading="lazy"
              />
            </Reveal>
            <RevealGroup as="ul" className="analyzer-preview__list">
              {ONLINE_ANALYZERS.map((row) => (
                <RevealItem as="li" key={row.plant}>
                  {row.plant}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-turnkey">
        <div className="container">
          <Reveal className="section-head">
            <BannerTitle id="home-turnkey">Turnkey Projects</BannerTitle>
            <Link to="/turnkey-projects" className="text-link">
              View projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <RevealGroup className="project-mosaic">
            {TURNKEY_PROJECTS.map((project) => (
              <RevealItem key={project.id} className="project-tile">
                <Tilt3D className="tilt-fill" max={4} lift={10}>
                  <Link to={`/turnkey-projects#${project.id}`}>
                    <img src={project.images[0].src} alt={project.images[0].alt} loading="lazy" />
                    <span className="project-tile__label">{project.title}</span>
                  </Link>
                </Tilt3D>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
