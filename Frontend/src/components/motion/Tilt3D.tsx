import { useEffect, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees at the element's edge. */
  max?: number;
  /** Lift towards the viewer while hovered, in px. */
  lift?: number;
}

const SPRING = { stiffness: 180, damping: 18, mass: 0.6 };

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return fine;
}

/**
 * Perspective tilt that follows the pointer. Only active for mouse/trackpad
 * users who have not asked for reduced motion; otherwise renders children flat.
 */
export function Tilt3D({ children, className = '', max = 6, lift = 0 }: Tilt3DProps) {
  const reduceMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const enabled = finePointer && !reduceMotion;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const hover = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), SPRING);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), SPRING);
  const z = useSpring(useTransform(hover, [0, 1], [0, lift]), SPRING);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
    hover.set(1);
  };
  const handleLeave = () => {
    px.set(0);
    py.set(0);
    hover.set(0);
  };

  // Always render the same element so children (e.g. a playing video) are never remounted.
  return (
    <motion.div
      className={`${enabled ? 'tilt-3d ' : ''}${className}`}
      onPointerMove={enabled ? handleMove : undefined}
      onPointerLeave={enabled ? handleLeave : undefined}
      style={enabled ? { rotateX, rotateY, z, transformPerspective: 1000 } : undefined}
    >
      {children}
    </motion.div>
  );
}
