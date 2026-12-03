import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/** Gear outline matching the logo: 10 teeth, drawn in a 600 x 600 box. */
function gearPath(cx = 300, cy = 300, rIn = 252, rRoot = 276, rTip = 298, teeth = 10) {
  const halfRoot = (8.6 * Math.PI) / 180;
  const halfTip = (6.4 * Math.PI) / 180;
  const pt = (r: number, t: number) =>
    `${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`;
  let d = '';
  for (let i = 0; i < teeth; i += 1) {
    const c = Math.PI / 2 + (i * 2 * Math.PI) / teeth;
    const next = Math.PI / 2 + ((i + 1) * 2 * Math.PI) / teeth - halfRoot;
    d += `${i === 0 ? 'M' : 'L'}${pt(rRoot, c - halfRoot)}`;
    d += `L${pt(rTip, c - halfTip)}A${rTip} ${rTip} 0 0 1 ${pt(rTip, c + halfTip)}`;
    d += `L${pt(rRoot, c + halfRoot)}A${rRoot} ${rRoot} 0 0 1 ${pt(rRoot, next)}`;
  }
  d += 'Z';
  d += `M${cx + rIn} ${cy}A${rIn} ${rIn} 0 1 0 ${cx - rIn} ${cy}A${rIn} ${rIn} 0 1 0 ${cx + rIn} ${cy}Z`;
  return d;
}

const GEAR_D = gearPath();
const SLIDE_MS = 5500;

const SLIDES = [
  { src: '/images/photos/lab-setup.webp', label: 'Complete Laboratory Setup', alt: 'Fully equipped analytical laboratory' },
  { src: '/images/photos/automation.webp', label: 'Automation Works', alt: 'Wired automation control panel' },
  { src: '/images/photos/online-plant.webp', label: 'Online Analyzers', alt: 'Water treatment plant with online analyzer panels' },
  { src: '/images/photos/swas.webp', label: 'SWAS Systems', alt: 'Steam and water analysis system panel' },
  { src: '/images/photos/water-lab.webp', label: 'Water Analysis', alt: 'Water analysis instruments on a laboratory bench' },
  { src: '/images/photos/qas.webp', label: 'Quality Analysis Systems', alt: 'Online quality analysis panels at a power plant' },
];

/**
 * Home hero visual: full-resolution project photographs crossfading inside the
 * logo's gear while the gear turns slowly. Images stay sharp (no 3D transforms
 * on the photographs). Slides only advance while the hero is on screen, and not
 * at all for visitors who prefer reduced motion.
 */
export function HeroGear() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || !onScreen) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, onScreen]);

  return (
    <motion.div
      ref={wrapRef}
      className="hero-gear"
      initial={{ opacity: 0, scale: 0.94, rotate: -14 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-gear__float">
        <div className="hero-gear__screen">
          {SLIDES.map((slide, index) => (
            <img
              key={slide.src}
              className={`hero-gear__slide ${index === active ? 'is-active' : ''}`}
              src={slide.src}
              alt={index === active ? slide.alt : ''}
              aria-hidden={index === active ? undefined : true}
              width={1440}
              height={1080}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
          ))}
        </div>
        <svg className="hero-gear__gear" viewBox="0 0 600 600" aria-hidden="true">
          <defs>
            <linearGradient id="gear-face" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3a4cc0" />
              <stop offset="0.5" stopColor="#1b2d78" />
              <stop offset="1" stopColor="#0d1b45" />
            </linearGradient>
            <linearGradient id="gear-rim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffe36e" />
              <stop offset="0.55" stopColor="#f5ce0a" />
              <stop offset="1" stopColor="#ff9f1c" />
            </linearGradient>
          </defs>
          <path d={GEAR_D} fillRule="evenodd" />
          <circle cx="300" cy="300" r="247" className="hero-gear__rim" />
        </svg>
        <p className="hero-gear__caption" aria-hidden="true">
          {SLIDES[active].label}
        </p>
      </div>
    </motion.div>
  );
}
