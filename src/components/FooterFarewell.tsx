import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowUp } from 'iconsax-reactjs';
import { IDENTITY } from '../data/portfolio';
import { EDITORIAL_EASE, prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

interface FooterFarewellProps {
  onBackToTop: () => void;
}

const LINE_A = 'THANK YOU';
const LINE_B = 'AND COME AGAIN.';

/**
 * FooterFarewell — Closing Anime.js v5 Sign-Off
 *
 * - Crimson rule draws smoothly across the footer top edge
 * - Per-letter staggered display wave unveils "THANK YOU / AND COME AGAIN."
 * - Rotating circular UF emblem seal replays the letter wave when clicked
 */
export function FooterFarewell({ onBackToTop }: FooterFarewellProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const topRuleRef = useRef<HTMLDivElement | null>(null);
  const lineARef = useRef<HTMLDivElement | null>(null);
  const lineBRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLButtonElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const playedRef = useRef(false);

  const playWave = () => {
    if (prefersReducedMotion()) return;

    if (badgeRef.current) {
      animate(badgeRef.current, {
        scale: [1, 1.12, 1],
        duration: 420,
        ease: EDITORIAL_EASE,
      });
    }

    if (lineARef.current && lineBRef.current) {
      const chars = [
        ...Array.from(lineARef.current.querySelectorAll('[data-f-char]')),
        ...Array.from(lineBRef.current.querySelectorAll('[data-f-char]')),
      ];
      animate(chars, {
        translateY: [0, -10, 0],
        duration: 460,
        delay: stagger(24),
        ease: EDITORIAL_EASE,
      });
    }
  };

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;

    let ringAnim: ReturnType<typeof animate> | null = null;

    const triggerEntrance = () => {
      if (playedRef.current) return;
      playedRef.current = true;

      if (topRuleRef.current) {
        animate(topRuleRef.current, {
          scaleX: [0, 1],
          duration: 780,
          ease: EDITORIAL_EASE,
        });
      }

      if (lineARef.current) {
        const charsA = lineARef.current.querySelectorAll('[data-f-char]');
        animate(charsA, {
          opacity: [0, 1],
          translateY: [32, 0],
          rotateX: [45, 0],
          duration: 620,
          delay: stagger(32, { start: 100 }),
          ease: EDITORIAL_EASE,
        });
      }

      if (lineBRef.current) {
        const charsB = lineBRef.current.querySelectorAll('[data-f-char]');
        animate(charsB, {
          opacity: [0, 1],
          translateY: [36, 0],
          rotateX: [45, 0],
          duration: 660,
          delay: stagger(30, { start: 260 }),
          ease: EDITORIAL_EASE,
        });
      }

      if (badgeRef.current) {
        animate(badgeRef.current, {
          opacity: [0, 1],
          scale: [0.55, 1.08, 1],
          rotate: [-24, 0],
          duration: 720,
          delay: 320,
          ease: EDITORIAL_EASE,
        });
      }

      if (ringRef.current) {
        ringAnim = animate(ringRef.current, {
          rotate: [0, 360],
          duration: 12000,
          loop: true,
          ease: 'linear',
        });
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerEntrance();
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      try {
        ringAnim?.revert();
      } catch {
        // Safe cleanup
      }
    };
  }, []);

  const renderChars = (text: string, accentLast = false) =>
    text.split('').map((ch, idx) => (
      <span
        key={`${ch}-${idx}`}
        data-f-char
        className={`inline-block will-change-transform ${
          accentLast && ch === '.' ? 'text-[#F4F1EA]' : ''
        }`}
        style={{ opacity: prefersReducedMotion() ? 1 : 0 }}
      >
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ));

  return (
    <footer ref={wrapRef} className="relative mt-16 pt-10">
      {/* Animated Crimson Drawing Rule */}
      <div
        ref={topRuleRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#D91E18] will-change-transform"
        style={{ transform: prefersReducedMotion() ? 'scaleX(1)' : 'scaleX(0)' }}
      />

      {/* Monumental Kinetic Sign-Off Row */}
      <div className="flex flex-col items-start justify-between gap-8 py-10 sm:py-12 md:flex-row md:items-center">
        <div style={{ perspective: '900px' }}>
          <div
            ref={lineARef}
            className="font-display text-[clamp(2rem,6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-white"
          >
            {renderChars(LINE_A)}
          </div>
          <div
            ref={lineBRef}
            className="mt-1 font-display text-[clamp(2rem,6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#D91E18]"
          >
            {renderChars(LINE_B, true)}
          </div>
        </div>

        {/* Crisp Rotating UF Monogram Seal (no smiley face) */}
        <button
          ref={badgeRef}
          type="button"
          onClick={playWave}
          aria-label="Replay closing text wave animation"
          className="group relative flex h-24 w-24 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#141413] transition-colors hover:border-[#D91E18] sm:h-28 sm:w-28 will-change-transform"
          style={{ opacity: prefersReducedMotion() ? 1 : 0 }}
        >
          <svg viewBox="0 0 112 112" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle
              ref={ringRef}
              cx="56"
              cy="56"
              r="50"
              fill="none"
              stroke="#D91E18"
              strokeOpacity="0.7"
              strokeWidth="1.5"
              strokeDasharray="10 8"
              style={{ transformOrigin: '56px 56px' }}
            />
          </svg>
          <MonogramUF size={36} animateOnMount={false} className="text-white" />
        </button>
      </div>

      {/* Bottom Legal & Back-to-Top Bar */}
      <div className="flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#B8B4AC] sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <MonogramUF size={24} animateOnMount={false} className="text-white" />
          <span>
            © {new Date().getFullYear()} {IDENTITY.name} · {IDENTITY.location}.
          </span>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs text-white transition-colors hover:text-[#D91E18]"
        >
          <span>Back to top</span>
          <ArrowUp size={14} color="currentColor" variant="Linear" />
        </button>
      </div>
    </footer>
  );
}
