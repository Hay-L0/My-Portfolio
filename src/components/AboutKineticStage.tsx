import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, createTimeline, stagger } from 'animejs';
import { Pause, Play } from 'iconsax-reactjs';
import { IDENTITY } from '../data/portfolio';
import { EDITORIAL_EASE, prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

interface ActSpec {
  id: number;
  index: string;
  label: string;
  tag: string;
  headline: string;
  subline: string;
}

const ACTS: ActSpec[] = [
  {
    id: 0,
    index: '01',
    label: 'Builder',
    tag: 'UI · Motion · Structure',
    headline: 'FRONTEND & SOFTWARE',
    subline: 'Interfaces engineered to feel calm and intentional.',
  },
  {
    id: 1,
    index: '02',
    label: 'Systems',
    tag: 'REST · Spring Boot · FastAPI',
    headline: 'CLEAN BACKEND FLOWS',
    subline: 'Structured JSON contracts, models, and testing.',
  },
  {
    id: 2,
    index: '03',
    label: 'Intelligence',
    tag: 'RAG · Gemini · Fallbacks',
    headline: 'GROUNDED AI PRODUCTS',
    subline: 'Context-aware pipelines built not to break.',
  },
  {
    id: 3,
    index: '04',
    label: 'Umar',
    tag: 'Lagos · Open to Remote',
    headline: 'UMAR FADAHUNSI',
    subline: 'B.Tech. CS, Bells University · SWE Intern, HPE',
  },
];

// 16 geometric nodes arranged to morph cleanly across 4 distinct formations
const NODE_COUNT = 16;

// Act 1: 4x4 Swiss architectural wireframe grid
const GRID_POS = Array.from({ length: NODE_COUNT }, (_, i) => {
  const col = i % 4;
  const row = Math.floor(i / 4);
  return { x: (col - 1.5) * 76, y: (row - 1.5) * 58 };
});

// Act 2: Horizontal server / API bus pipeline (2 staggered parallel tracks)
const BUS_POS = Array.from({ length: NODE_COUNT }, (_, i) => {
  const lane = i % 2;
  const step = Math.floor(i / 2);
  return { x: (step - 3.5) * 54, y: lane === 0 ? -52 : 52 };
});

// Act 3: Concentric neural diamond / constellation
const CONSTELLATION_POS = Array.from({ length: NODE_COUNT }, (_, i) => {
  if (i < 4) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    return { x: Math.cos(a) * 58, y: Math.sin(a) * 58 };
  }
  const a = ((i - 4) / 12) * Math.PI * 2;
  const r = i % 2 === 0 ? 132 : 172;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.72 };
});

// Act 4: Monumental frame corners around central UF emblem
const FRAME_POS = Array.from({ length: NODE_COUNT }, (_, i) => {
  const side = Math.floor(i / 4); // 0 top, 1 right, 2 bottom, 3 left
  const k = i % 4;
  const t = -1.5 + k;
  if (side === 0) return { x: t * 92, y: -116 };
  if (side === 1) return { x: 184, y: t * 56 };
  if (side === 2) return { x: t * 92, y: 116 };
  return { x: -184, y: t * 56 };
});

/**
 * AboutKineticStage — Full-Section Interactive Anime.js v5 Performance
 *
 * Replaces static About prose with a live 4-act scroll-scrubbed AND auto-playable
 * geometric choreography telling who Umar Fadahunsi is:
 *  01 Builder (Swiss UI Grid)
 *  02 Systems (Animated REST Bus & Data Packets)
 *  03 Intelligence (Pulsing AI Constellation & Wave Rings)
 *  04 Umar (Monumental Identity Frame & Live Kinetic Waveform)
 *
 * Supports pointer/touch 3D tilt, tap/click ripple burst, manual act jumping,
 * and an Auto-Play film mode.
 */
export function AboutKineticStage() {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageCardRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const nodesWrapRef = useRef<HTMLDivElement | null>(null);
  const busLinesRef = useRef<SVGSVGElement | null>(null);
  const pulseRingARef = useRef<SVGCircleElement | null>(null);
  const pulseRingBRef = useRef<SVGCircleElement | null>(null);
  const centerCoreRef = useRef<HTMLDivElement | null>(null);
  const coreRingRef = useRef<HTMLDivElement | null>(null);
  const rippleLayerRef = useRef<HTMLDivElement | null>(null);
  const actTextRef = useRef<HTMLDivElement | null>(null);
  const waveformRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeAct, setActiveAct] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [reduced, setReduced] = useState(false);
  const activeActRef = useRef(0);
  const autoTimerRef = useRef<number | null>(null);
  const scrubProgressRef = useRef(0);
  const tlRef = useRef<ReturnType<typeof createTimeline> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Animate the live kinetic waveform bars continuously in the footer of the stage
  useEffect(() => {
    if (reduced || prefersReducedMotion() || !waveformRef.current) return;
    const bars = Array.from(waveformRef.current.querySelectorAll<HTMLElement>('[data-wave-bar]'));
    const anim = animate(bars, {
      scaleY: [
        () => 0.25 + Math.random() * 0.75,
        () => 0.35 + Math.random() * 0.65,
      ],
      duration: 640,
      delay: stagger(55, { from: 'center' }),
      alternate: true,
      loop: true,
      ease: 'inOutSine',
    });
    return () => {
      try {
        anim.revert();
      } catch {
        // Safe cleanup
      }
    };
  }, [reduced]);

  // Trigger dramatic morph whenever activeAct changes (scroll or click)
  const runActMorph = useCallback((actIdx: number) => {
    const nodes = nodesWrapRef.current
      ? Array.from(nodesWrapRef.current.querySelectorAll<HTMLElement>('[data-k-node]'))
      : [];
    const targetPos =
      actIdx === 0
        ? GRID_POS
        : actIdx === 1
        ? BUS_POS
        : actIdx === 2
        ? CONSTELLATION_POS
        : FRAME_POS;

    // Responsive scale so composition never clips on phones
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const factor = vw < 480 ? 0.56 : vw < 768 ? 0.76 : 1;

    nodes.forEach((node, i) => {
      const p = targetPos[i];
      const isCrimson =
        actIdx === 0
          ? i === 5 || i === 10
          : actIdx === 1
          ? i % 3 === 0
          : actIdx === 2
          ? i < 4
          : i % 4 === 0;

      animate(node, {
        translateX: p.x * factor,
        translateY: p.y * factor,
        rotate: actIdx === 0 ? 0 : actIdx === 1 ? 90 : actIdx === 2 ? 45 : i * 22.5,
        scale:
          actIdx === 2 && i < 4
            ? 1.45
            : actIdx === 3 && i % 4 === 0
            ? 1.35
            : actIdx === 1
            ? 0.9
            : 1,
        borderRadius: actIdx === 2 ? '50%' : actIdx === 1 ? '2px' : '0px',
        backgroundColor: isCrimson ? '#D91E18' : actIdx === 3 ? '#141413' : '#1A1A18',
        duration: 760,
        delay: i * 18,
        ease: EDITORIAL_EASE,
      });
    });

    // Core emblem response
    if (centerCoreRef.current) {
      animate(centerCoreRef.current, {
        scale: actIdx === 3 ? [0.78, 1.18, 1.08] : actIdx === 2 ? [0.85, 1.05] : [0.82, 0.95],
        rotate: actIdx === 1 ? 0 : actIdx === 2 ? 45 : 0,
        duration: 780,
        ease: EDITORIAL_EASE,
      });
    }

    if (coreRingRef.current) {
      animate(coreRingRef.current, {
        rotate: actIdx * 90 + 45,
        scale: actIdx === 2 ? 1.32 : actIdx === 3 ? 1.16 : 0.85,
        opacity: actIdx === 0 ? 0.3 : 0.9,
        duration: 820,
        ease: EDITORIAL_EASE,
      });
    }

    // SVG Bus / Constellation trace drawing
    if (busLinesRef.current) {
      const paths = busLinesRef.current.querySelectorAll<SVGElement>('[data-trace]');
      animate(paths, {
        strokeDashoffset: actIdx === 1 || actIdx === 2 ? [260, 0] : [0, 260],
        opacity: actIdx === 1 || actIdx === 2 ? [0.2, 0.95] : [0.5, 0.14],
        duration: 780,
        delay: stagger(45),
        ease: EDITORIAL_EASE,
      });
    }

    // Pulse rings bloom in Act 3 & Act 4
    if (pulseRingARef.current && pulseRingBRef.current) {
      if (actIdx === 2 || actIdx === 3) {
        animate(pulseRingARef.current, {
          r: [28, 168],
          opacity: [0.85, 0],
          duration: 1350,
          ease: 'outExpo',
        });
        animate(pulseRingBRef.current, {
          r: [18, 126],
          opacity: [0.75, 0],
          duration: 1150,
          delay: 140,
          ease: 'outExpo',
        });
      }
    }

    // Headline snap transition
    if (actTextRef.current) {
      animate(actTextRef.current, {
        opacity: [0, 1],
        translateY: [22, 0],
        duration: 480,
        ease: EDITORIAL_EASE,
      });
    }
  }, []);

  // Trigger initial layout on mount
  useEffect(() => {
    if (reduced || prefersReducedMotion()) return;
    runActMorph(0);
  }, [reduced, runActMorph]);

  // Continuous ambient orbital packet pulses on SVG bus lines
  useEffect(() => {
    if (reduced || prefersReducedMotion() || !busLinesRef.current) return;
    const packets = busLinesRef.current.querySelectorAll<SVGCircleElement>('[data-packet]');
    const anim = animate(packets, {
      opacity: [0.15, 1, 0.15],
      r: [2.5, 5.5, 2.5],
      duration: 1200,
      delay: stagger(180),
      loop: true,
      ease: 'inOutSine',
    });
    return () => {
      try {
        anim.revert();
      } catch {
        // Safe cleanup
      }
    };
  }, [reduced]);

  // Master scroll-scrubbed Anime.js v5 rotation & Act selection
  useEffect(() => {
    if (reduced || prefersReducedMotion()) return;
    const trackEl = trackRef.current;
    const rigEl = rigRef.current;
    if (!trackEl || !rigEl) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });
    tlRef.current = tl;

    tl.add(
      rigEl,
      {
        rotateZ: [-8, 6, -4, 0],
        scale: [0.92, 1.02, 1.04, 1],
        duration: 1000,
      },
      0
    );

    const total = tl.duration || 1000;
    let target = 0;
    let current = 0;
    let rafId = 0;

    const compute = () => {
      const rect = trackEl.getBoundingClientRect();
      const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const apply = (p: number) => {
      scrubProgressRef.current = p;
      tl.seek(total * p);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.03, p).toFixed(4)})`;
      }
      if (!autoPlay) {
        const idx = p < 0.25 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3;
        if (idx !== activeActRef.current) {
          activeActRef.current = idx;
          setActiveAct(idx);
          runActMorph(idx);
        }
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
  }, [autoPlay, reduced, runActMorph]);

  // Optional Auto-Play cinema cycle when user hits Play
  useEffect(() => {
    if (!autoPlay || reduced) return;
    autoTimerRef.current = window.setInterval(() => {
      const next = (activeActRef.current + 1) % ACTS.length;
      activeActRef.current = next;
      setActiveAct(next);
      runActMorph(next);
    }, 2200);
    return () => {
      if (autoTimerRef.current !== null) window.clearInterval(autoTimerRef.current);
    };
  }, [autoPlay, reduced, runActMorph]);

  const handleSelectAct = (idx: number) => {
    setAutoPlay(false);
    activeActRef.current = idx;
    setActiveAct(idx);
    runActMorph(idx);
  };

  // Interactive 3D tilt following cursor/touch on stage card
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !stageCardRef.current || !rigRef.current) return;
    const rect = stageCardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    animate(rigRef.current, {
      rotateY: nx * 16,
      rotateX: ny * -14,
      duration: 280,
      ease: 'outQuad',
    });
  };

  const handlePointerLeave = () => {
    if (reduced || !rigRef.current) return;
    animate(rigRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 520,
      ease: EDITORIAL_EASE,
    });
  };

  // Interactive concentric ripple burst on click / tap anywhere inside the canvas
  const handleCanvasBurst = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !rippleLayerRef.current) return;
    const rect = rippleLayerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ring = document.createElement('span');
    ring.className =
      'pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#D91E18]';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.width = '18px';
    ring.style.height = '18px';
    rippleLayerRef.current.appendChild(ring);

    animate(ring, {
      scale: [0.6, 8.5],
      opacity: [0.9, 0],
      duration: 780,
      ease: 'outExpo',
      onComplete: () => {
        ring.remove();
      },
    });
  };

  const currentAct = ACTS[activeAct] ?? ACTS[0];

  if (reduced) {
    return (
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative z-10 bg-[#F4F1EA] py-16 text-[#141413] sm:py-20 lg:pr-16"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
          <p className="font-mono text-xs text-[#D91E18]">06 · About</p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-4xl font-bold tracking-tight text-[#141413]"
          >
            {IDENTITY.name}
          </h2>
          <p className="mt-3 max-w-[54ch] text-base text-[#3B3935]">
            {IDENTITY.description} B.Tech. Computer Science, Bells University of Technology.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="about"
      ref={trackRef}
      aria-labelledby="about-heading"
      className="relative z-10 h-[250vh] w-full bg-[#F4F1EA] text-[#141413] sm:h-[285vh] lg:pr-16"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-x-clip px-5 pb-5 pt-16 sm:px-10 sm:pb-6 sm:pt-12 lg:px-16 lg:pb-7 lg:pt-8">
        {/* Top Header + Play/Pause Control */}
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 border-b border-[#141413]/15 pb-3.5">
          <div>
            <p className="font-mono text-[11px] tabular-nums text-[#D91E18] sm:text-xs">
              06 · Live Kinetic Profile
            </p>
            <h2
              id="about-heading"
              className="font-display text-lg font-bold tracking-tight text-[#141413] sm:text-2xl"
            >
              Tap, tilt, or scroll to morph
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
              autoPlay
                ? 'border-[#D91E18] bg-[#D91E18] text-white'
                : 'border-[#141413]/25 bg-white text-[#141413] hover:border-[#D91E18]'
            }`}
          >
            {autoPlay ? (
              <Pause size={14} color="currentColor" variant="Bold" />
            ) : (
              <Play size={14} color="currentColor" variant="Bold" />
            )}
            <span>{autoPlay ? 'Auto-Playing' : 'Play Film'}</span>
          </button>
        </div>

        {/* Interactive Centerpiece Canvas */}
        <div
          ref={stageCardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onPointerDown={handleCanvasBurst}
          style={{ perspective: '1400px' }}
          className="relative mx-auto my-auto flex h-[min(56dvh,470px)] w-full max-w-[1320px] cursor-crosshair flex-col items-center justify-center overflow-hidden border border-[#141413]/15 bg-[#FAF8F4] select-none"
        >
          {/* Architectural Swiss Grid Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(20,20,19,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,19,0.06) 1px, transparent 1px)',
              backgroundSize: '42px 42px',
            }}
          />

          {/* Interactive Click/Tap Ripple Layer */}
          <div ref={rippleLayerRef} className="pointer-events-none absolute inset-0 z-30" />

          {/* Corner Coordinates */}
          <span className="pointer-events-none absolute left-3.5 top-3 font-mono text-[9px] tracking-[0.16em] text-[#57544F] sm:text-[10px]">
            ACT {currentAct.index} / 04 · {currentAct.tag}
          </span>
          <span className="pointer-events-none absolute right-3.5 top-3 font-mono text-[9px] tracking-[0.16em] text-[#D91E18] sm:text-[10px]">
            CLICK ANYWHERE
          </span>

          {/* 3D Tiltable Kinetic Rig */}
          <div
            ref={rigRef}
            className="relative flex h-full w-full items-center justify-center will-change-transform"
          >
            {/* Dynamic SVG Bus & Pulse Layer */}
            <svg
              ref={busLinesRef}
              viewBox="-240 -170 480 340"
              aria-hidden="true"
              className="pointer-events-none absolute h-full w-full max-w-[680px]"
            >
              {/* Circuit / Pipeline Traces */}
              <path
                data-trace
                d="M-190 -52 H190 M-190 52 H190 M-135 -52 V52 M0 -52 V52 M135 -52 V52"
                fill="none"
                stroke="#141413"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="260"
                strokeDashoffset="260"
              />
              <path
                data-trace
                d="M-132 0 L0 -96 L132 0 L0 96 Z"
                fill="none"
                stroke="#D91E18"
                strokeWidth="1.8"
                strokeDasharray="260"
                strokeDashoffset="260"
              />
              {/* Pulsing Signal Packets */}
              <circle data-packet cx="-135" cy="-52" r="4" fill="#D91E18" />
              <circle data-packet cx="0" cy="52" r="4" fill="#141413" />
              <circle data-packet cx="135" cy="-52" r="4" fill="#D91E18" />
              <circle data-packet cx="0" cy="-96" r="4" fill="#D91E18" />
              <circle data-packet cx="0" cy="96" r="4" fill="#141413" />

              {/* Expanding Ripple Rings triggered on Acts 3 & 4 */}
              <circle
                ref={pulseRingARef}
                cx="0"
                cy="0"
                r="28"
                fill="none"
                stroke="#D91E18"
                strokeWidth="2"
                opacity="0"
              />
              <circle
                ref={pulseRingBRef}
                cx="0"
                cy="0"
                r="18"
                fill="none"
                stroke="#141413"
                strokeWidth="1.5"
                opacity="0"
              />
            </svg>

            {/* 16 Morphing Architectural Nodes */}
            <div ref={nodesWrapRef} className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {Array.from({ length: NODE_COUNT }).map((_, i) => (
                <span
                  key={i}
                  data-k-node
                  className="absolute h-5 w-5 bg-[#1A1A18] shadow-[0_6px_16px_rgba(20,20,19,0.16)] will-change-transform sm:h-6 sm:w-6"
                />
              ))}
            </div>

            {/* Central Rotating Emblem Core */}
            <div
              ref={coreRingRef}
              aria-hidden="true"
              className="pointer-events-none absolute h-24 w-24 border-2 border-[#D91E18]/75 will-change-transform sm:h-32 sm:w-32"
            />
            <div
              ref={centerCoreRef}
              className="relative z-10 flex h-20 w-20 items-center justify-center bg-[#141413] text-white shadow-[0_18px_40px_rgba(20,20,19,0.28)] will-change-transform sm:h-24 sm:w-24"
            >
              <MonogramUF size={44} animateOnMount={false} className="text-white" />
            </div>
          </div>

          {/* Monumental Act Typography Overlay at bottom of Canvas */}
          <div
            ref={actTextRef}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#FAF8F4] via-[#FAF8F4]/90 to-transparent px-4 pb-4 pt-8 text-center"
          >
            <p className="font-display text-[clamp(1.5rem,4.6vw,3.4rem)] font-bold leading-none tracking-[-0.035em] text-[#141413]">
              {currentAct.headline}
            </p>
            <p className="mt-1.5 font-serif text-xs italic text-[#57544F] sm:text-sm">
              {currentAct.subline}
            </p>
          </div>
        </div>

        {/* Bottom Interactive Act Selector + Live Waveform + Progress */}
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="grid flex-1 grid-cols-4 gap-1.5 sm:max-w-xl sm:gap-2">
              {ACTS.map((act) => {
                const active = act.id === activeAct;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => handleSelectAct(act.id)}
                    className={`cursor-pointer border px-2 py-2 text-left transition-colors sm:px-3 ${
                      active
                        ? 'border-[#141413] bg-[#141413] text-white'
                        : 'border-[#141413]/15 bg-white/80 text-[#141413] hover:border-[#D91E18]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[9px] tabular-nums sm:text-[10px] ${
                        active ? 'text-[#D91E18]' : 'text-[#57544F]'
                      }`}
                    >
                      {act.index}
                    </span>
                    <span className="block truncate font-display text-[11px] font-bold sm:text-xs">
                      {act.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Kinetic Signal Waveform */}
            <div
              ref={waveformRef}
              aria-hidden="true"
              className="hidden h-8 items-end gap-1 sm:flex"
            >
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  data-wave-bar
                  className={`block h-full w-1 origin-bottom will-change-transform ${
                    i % 4 === 0 ? 'bg-[#D91E18]' : 'bg-[#141413]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="h-[2px] w-full bg-[#141413]/12">
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-[#D91E18] will-change-transform"
              style={{ transform: 'scaleX(0.03)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
