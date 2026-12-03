import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Tilt3D } from '../motion/Tilt3D';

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
/** Stacked copies behind the front face give the gear its machined thickness. */
const DEPTH_LAYERS = [1, 2, 3, 4, 5, 6, 7, 8];

/**
 * Hero visual based on the brochure cover: project footage framed by a slowly
 * turning gear. The video only plays while visible, never for visitors who
 * prefer reduced motion, and can be paused.
 */
export function GearVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const paused = !playing;

  // Play only while on screen; never autoplay for reduced-motion visitors.
  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;
    if (reduceMotion || userPaused) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.2 }
    );
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [reduceMotion, userPaused]);

  const toggle = () => {
    if (paused) {
      setUserPaused(false);
      videoRef.current?.play().catch(() => undefined);
    } else {
      setUserPaused(true);
    }
  };

  return (
    <motion.div
      ref={wrapRef}
      className={`gear-video ${paused ? 'gear-video--paused' : ''}`}
      initial={{ opacity: 0, scale: 0.94, rotate: -18 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tilt3D className="gear-video__stage" max={12}>
        <div className="gear-video__depth">
          <div className="gear-video__screen">
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="metadata"
              poster="/media/hero-poster.jpg"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="Footage of laboratory setups, automation works, treatment plants and SWAS panels"
            >
              <source src="/media/hero-loop.webm" type="video/webm" />
              <source src="/media/hero-loop.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="gear-video__spin" aria-hidden="true">
            {DEPTH_LAYERS.map((layer) => (
              <svg
                key={layer}
                className={`gear-video__layer ${layer === DEPTH_LAYERS.length ? 'gear-video__layer--back' : ''}`}
                viewBox="0 0 600 600"
                style={{
                  transform: `translateZ(${-layer * 3.5}px)`,
                  fill: `hsl(226 ${58 - layer * 2}% ${30 - layer * 2.4}%)`,
                }}
              >
                <path d={GEAR_D} fillRule="evenodd" />
              </svg>
            ))}
            <svg className="gear-video__gear" viewBox="0 0 600 600">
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
              <circle cx="300" cy="300" r="247" className="gear-video__rim" />
            </svg>
          </div>
        </div>
      </Tilt3D>
      {!reduceMotion && (
        <button
          type="button"
          className="gear-video__toggle"
          onClick={toggle}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
        >
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </motion.div>
  );
}
