import { motion } from 'motion/react';
import { BannerTitle } from './BannerTitle';

interface PageHeroProps {
  title: string;
  lead?: string;
  image?: string;
}

/** Inner-page header: brochure banner title over a softly drifting photograph. */
export function PageHero({ title, lead, image }: PageHeroProps) {
  return (
    <section className={`page-hero ${image ? 'page-hero--image' : ''}`}>
      {image && (
        <motion.div
          className="page-hero__bg"
          aria-hidden="true"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundImage: `url(${image})` }}
        />
      )}
      <div className="container page-hero__inner">
        <BannerTitle as="h1">{title}</BannerTitle>
        {lead && (
          <motion.p
            className="page-hero__lead"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {lead}
          </motion.p>
        )}
      </div>
    </section>
  );
}
