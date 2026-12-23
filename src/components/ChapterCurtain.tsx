import { useEffect, useRef, useState } from 'react';
import { createTimeline } from 'animejs';
import { prefersReducedMotion } from '../utils/motion';

/**
 * ChapterCurtain — Theatrical Split-Door Transition
 *
 * Bridges the warm paper Engineering Practice section into the deep charcoal
 * Professional Experience chapter. As the user scrolls, two full-height paper
 * vault doors physically part left and right while a rotating architectural
 * compass ring and giant "04" chapter numeral push forward into view.
 */
export function ChapterCurtain() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const compassRef = useRef<SVGSVGElement | null>(null);
  const innerRingRef = useRef<SVGSVGElement | null>(null);
  const chamberCopyRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reduced || prefersReducedMotion()) return;
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    // Razor crimson center seam flashes & vanishes as doors unlock
    if (seamRef.current) {
      tl.add(
        seamRef.current,
        {
          scaleY: [1, 1.05, 0],
          opacity: [1, 1, 0],
          duration: 240,
        },
        0
      );
    }

    // Two opposing monumental paper doors part wide open
    if (leftDoorRef.current) {
      tl.add(
        leftDoorRef.current,
        {
          translateX: ['0%', '-104%'],
          duration: 840,
        },
        60
      );
    }

    if (rightDoorRef.current) {
      tl.add(
        rightDoorRef.current,
        {
          translateX: ['0%', '104%'],
          duration: 840,
        },
        60
      );
    }

    // Outer & inner compass rings rotate in counter-motion
    if (compassRef.current) {
      tl.add(
        compassRef.current,
        {
          rotate: [-28, 152],
          scale: [0.68, 1.08],
          opacity: [0.18, 0.92, 0.72],
          duration: 1000,
        },
        0
      );
    }

    if (innerRingRef.current) {
      tl.add(
        innerRingRef.current,
        {
          rotate: [45, -180],
          scale: [0.55, 1],
          opacity: [0.15, 0.85],
          duration: 1000,
        },
        0
      );
    }

    // Revealed chapter statement pushes forward into crisp focus
    if (chamberCopyRef.current) {
      tl.add(
        chamberCopyRef.current,
        {
          scale: [0.76, 1, 1.04],
          opacity: [0, 1, 1],
          translateY: [28, 0, -10],
          duration: 760,
        },
        140
      );
    }

    const totalDuration = tl.duration || 1000;
    let target = 0;
    let current = 0;
    let rafId = 0;

    const compute = () => {
      const rect = trackEl.getBoundingClientRect();
      const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const apply = (p: number) => {
      tl.seek(totalDuration * p);
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`;
      }
    };

    const tick = () => {
      const delta = target - current;
      if (Math.abs(delta) < 0.0005) {
        current = target;
        apply(current);
        rafId = 0;
        return;
      }
      current += delta * 0.16;
      apply(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      target = compute();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    target = compute();
    current = target;
    apply(current);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      try {
        tl.revert();
      } catch {
        // Safe cleanup
      }
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="relative z-10 border-b border-white/12 bg-[#111111] px-6 py-14 text-center lg:pr-16"
      >
        <p className="font-mono text-xs tracking-[0.22em] text-[#D91E18]">04</p>
        <p className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
          Experience &amp; Systems
        </p>
      </div>
    );
  }

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="relative z-10 h-[175vh] w-full bg-[#111111] lg:pr-16"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#111111]">
        {/* Subtle Drafting Grid inside Revealed Chamber */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244,241,234,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.12) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Rotating Outer Precision Azimuth Compass Ring */}
        <svg
          ref={compassRef}
          viewBox="0 0 400 400"
          className="pointer-events-none absolute h-[min(78vw,460px)] w-[min(78vw,460px)] will-change-transform"
        >
          <circle cx="200" cy="200" r="184" fill="none" stroke="#F4F1EA" strokeOpacity="0.18" strokeWidth="1" />
          <circle
            cx="200"
            cy="200"
            r="168"
            fill="none"
            stroke="#D91E18"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
          <line x1="200" y1="6" x2="200" y2="34" stroke="#D91E18" strokeWidth="2" />
          <line x1="200" y1="366" x2="200" y2="394" stroke="#F4F1EA" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="6" y1="200" x2="34" y2="200" stroke="#F4F1EA" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="366" y1="200" x2="394" y2="200" stroke="#D91E18" strokeWidth="2" />
        </svg>

        {/* Counter-Rotating Inner Geometric Ring */}
        <svg
          ref={innerRingRef}
          viewBox="0 0 300 300"
          className="pointer-events-none absolute h-[min(56vw,310px)] w-[min(56vw,310px)] will-change-transform"
        >
          <rect
            x="44"
            y="44"
            width="212"
            height="212"
            fill="none"
            stroke="#F4F1EA"
            strokeOpacity="0.22"
            strokeWidth="1"
            transform="rotate(45 150 150)"
          />
          <circle cx="150" cy="150" r="118" fill="none" stroke="#F4F1EA" strokeOpacity="0.14" strokeWidth="1" />
        </svg>

        {/* Revealed Chapter Statement */}
        <div
          ref={chamberCopyRef}
          className="relative z-10 flex flex-col items-center px-6 text-center opacity-0 will-change-transform"
        >
          <span className="font-mono text-xs tracking-[0.26em] text-[#D91E18]">
            Chapter 04
          </span>
          <p className="mt-2 font-display text-[clamp(3.2rem,11vw,8rem)] font-bold leading-[0.88] tracking-[-0.04em] text-white">
            04
          </p>
          <p className="mt-3 font-serif text-[clamp(1.25rem,3vw,2.2rem)] italic text-[#F4F1EA]">
            From practice into real engineering roles.
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8B4AC]">
            HPE · KRAVE · Bells University · 6 Certifications
          </p>
        </div>

        {/* Left Monumental Paper Vault Door */}
        <div
          ref={leftDoorRef}
          className="absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-end border-r border-[#141413]/20 bg-[#F4F1EA] pr-4 will-change-transform sm:pr-8 lg:pr-12"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#57544F] absolute left-5 top-8 hidden sm:inline">
            Practice →
          </span>
          <span className="font-display text-[clamp(2.4rem,9vw,7.4rem)] font-bold leading-none tracking-[-0.04em] text-[#141413]">
            BUI
          </span>
          <div className="absolute bottom-8 left-5 h-5 w-5 border-b-2 border-l-2 border-[#D91E18] hidden sm:block" />
        </div>

        {/* Right Monumental Paper Vault Door */}
        <div
          ref={rightDoorRef}
          className="absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-start border-l border-[#141413]/20 bg-[#F4F1EA] pl-4 will-change-transform sm:pl-8 lg:pl-12"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#D91E18] absolute right-5 top-8 hidden sm:inline">
            04 · Experience
          </span>
          <span className="font-display text-[clamp(2.4rem,9vw,7.4rem)] font-bold leading-none tracking-[-0.04em] text-[#D91E18]">
            LD.
          </span>
          <div className="absolute bottom-8 right-5 h-5 w-5 border-b-2 border-r-2 border-[#141413] hidden sm:block" />
        </div>

        {/* Razor Crimson Center Seam */}
        <div
          ref={seamRef}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[3px] -translate-x-1/2 bg-[#D91E18] will-change-transform"
        />

        {/* Bottom Progress Hairline */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex w-[min(76vw,320px)] -translate-x-1/2 flex-col items-center gap-2">
          <div className="h-[2px] w-full bg-white/15">
            <div
              ref={barRef}
              className="h-full origin-left bg-[#D91E18] will-change-transform"
              style={{ transform: 'scaleX(0.02)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
