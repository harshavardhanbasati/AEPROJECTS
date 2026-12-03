import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, OFFICES } from '../../data/site';
import { Reveal, RevealGroup, RevealItem } from '../motion/Reveal';
import { BannerTitle } from './BannerTitle';
import { Button } from './Button';

/** Closing contact section, following the brochure's back page. */
export function ContactBand() {
  return (
    <section className="section contact-band" aria-labelledby="contact-band-title">
      <div className="container">
        <Reveal className="section-head">
          <BannerTitle id="contact-band-title">Contact Us</BannerTitle>
          <Button to="/contact">
            Send an enquiry <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </Reveal>
        <RevealGroup as="ul" className="office-grid">
          {OFFICES.map((office) => (
            <RevealItem as="li" key={office.id} className="office-card">
              <h3>{office.region}</h3>
              <a href={office.phoneHref}>
                <Phone size={16} aria-hidden="true" />
                {office.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY.email}`}>
                <Mail size={16} aria-hidden="true" />
                {COMPANY.email}
              </a>
              <span>
                <MapPin size={16} aria-hidden="true" />
                {office.location}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
