import type { ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';

/**
 * Restrained scroll-reveal primitives. Elements fade and rise once as they
 * enter the viewport. MotionConfig (reducedMotion="user") in App disables the
 * movement for visitors who prefer reduced motion.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

// Elements rise and fold forward slightly in 3D as they appear.
const revealVariants: Variants = {
  hidden: { opacity: 0, y: 26, rotateX: 9, transformPerspective: 900 },
  visible: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 900, transition: { duration: 0.7, ease: EASE } },
};

type Tag = 'div' | 'section' | 'article' | 'li' | 'ul' | 'ol' | 'header';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={revealVariants}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

export function RevealGroup({ children, className, as = 'div' }: Omit<RevealProps, 'delay'>) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={groupVariants}
    >
      {children}
    </Component>
  );
}

export function RevealItem({ children, className, as = 'div' }: Omit<RevealProps, 'delay'>) {
  const Component = motion[as];
  return (
    <Component className={className} variants={revealVariants}>
      {children}
    </Component>
  );
}
