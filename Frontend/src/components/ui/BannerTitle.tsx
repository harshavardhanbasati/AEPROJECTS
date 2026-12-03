import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface BannerTitleProps {
  children: ReactNode;
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
}

/**
 * Section heading: a short yellow-to-amber accent bar over gradient-filled
 * type. The bar draws in from the left the first time it scrolls into view.
 */
export function BannerTitle({ children, as = 'h2', id, className = '' }: BannerTitleProps) {
  const Heading = as;
  return (
    <Heading id={id} className={`banner-title ${className}`}>
      <motion.span
        className="banner-title__band"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <span className="banner-title__text">{children}</span>
    </Heading>
  );
}

/** Glass label laid over a photograph (e.g. "WATER ANALYSIS"). */
export function SideTag({ children }: { children: ReactNode }) {
  return <span className="side-tag">{children}</span>;
}
