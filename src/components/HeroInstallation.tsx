import { useEffect, useRef, useState } from 'react';
import { createTimeline, onScroll } from 'animejs';
import { ArrowDown } from 'iconsax-reactjs';
import { HERO_METAPHOR, IDENTITY } from '../data/portfolio';
import { prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

/**
 * HeroInstallation — "The Layered Architectural Datum"
 * Scroll-driven four-phase isometric transformation powered directly by Anime.js v4
 * createTimeline() + onScroll({ sync: 0.45 }). Normal browser scrolling is never hijacked.
 */
export function HeroInstallation() {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const assemblyRef = useRef<HTMLDivElement | null>(null);
  const layerPaperRef = useRef<HTMLDivElement | null>(null);
  const layerRedRef = useRef<HTMLDivElement | null>(null);
  const layerLogicRef = useRef<HTMLDivElement | null>(null);
  const layerBaseRef = useRef<HTMLDivElement | null>(null);
  const axisLineRef = useRef<HTMLDivElement | null>(null);
  const headlineBlockRef = useRef<HTMLDivElement | null>(null);
  const revealStatementRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

  const [activePhase, setActivePhase] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReduced(isReduced);
    if (isReduced) return;

    const trackEl = trackRef.current;
    const assemblyEl = assemblyRef.current;
    const paperEl = layerPaperRef.current;
    const redEl = layerRedRef.current;
    const logicEl = layerLogicRef.current;
    const baseEl = layerBaseRef.current;
    const axisEl = axisLineRef.current;
    const headlineEl = headlineBlockRef.current;
    const revealEl = revealStatementRef.current;
    const progressEl = progressBarRef.current;
    const hintEl = scrollHintRef.current;

    if (!trackEl || !assemblyEl || !paperEl || !redEl || !logicEl || !baseEl) return;

    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const zScale = isMobile ? 0.56 : isTablet ? 0.78 : 1;
    const xScale = isMobile ? 0.35 : isTablet ? 0.65 : 1;

    // Master scroll-linked timeline spanning 0..1000 normalized units
    const tl = createTimeline({
      defaults: {
        ease: 'linear',
      },
      autoplay: onScroll({
        target: trackEl,
        enter: 'top top',
        leave: 'bottom bottom',
        sync: 0.42,
      }),
      onUpdate: (self) => {
        const p = self.progress;
        if (progressEl) {
          progressEl.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`;
        }
        const phaseIndex = p < 0.22 ? 0 : p < 0.52 ? 1 : p < 0.8 ? 2 : 3;
        setActivePhase((prev) => (prev === phaseIndex ? prev : phaseIndex));
      },
    });

    // Subtle scroll cue fades away once user commits to scrolling
    if (hintEl) {
      tl.add(
        hintEl,
        {
          opacity: [1, 0],
          translateY: [0, 14],
          duration: 130,
        },
        0
      );
    }

    // Phase 1 -> 2: Assembly tilts smoothly into a deeper drafting angle while separating
    tl.add(
      assemblyEl,
      {
        rotateX: [54, 48, 32, 16],
        rotateZ: [-34, -26, -14, -4],
        scale: [1, 0.96, 0.92, 0.86],
        translateY: [0, 10 * zScale, -8 * zScale, -28 * zScale],
        duration: 1000,
      },
      0
    );

    // Layer 01 — Warm Off-White Editorial Surface (lifts highest)
    tl.add(
      paperEl,
      {
        translateZ: [42 * zScale, 128 * zScale, 200 * zScale, 150 * zScale],
        translateX: [0, -18 * xScale, -68 * xScale, -110 * xScale],
        translateY: [0, -28 * zScale, -64 * zScale, -92 * zScale],
        rotateZ: [0, 4, 8, 2],
        opacity: [1, 1, 0.98, 0.6],
        duration: 1000,
      },
      0
    );

    // Layer 02 — Saturated Red Interaction Aperture Frame
    tl.add(
      redEl,
      {
        translateZ: [24 * zScale, 66 * zScale, 98 * zScale, 58 * zScale],
        translateX: [0, 16 * xScale, 58 * xScale, 96 * xScale],
        translateY: [0, -4 * zScale, -18 * zScale, -32 * zScale],
        rotateZ: [0, -3, -6, 0],
        opacity: [1, 1, 0.96, 0.72],
        duration: 1000,
      },
      0
    );

    // Layer 03 — Deep Charcoal System Logic & Bus Traces
    tl.add(
      logicEl,
      {
        translateZ: [8 * zScale, -4 * zScale, -16 * zScale, -24 * zScale],
        translateX: [0, -12 * xScale, -42 * xScale, -64 * xScale],
        translateY: [0, 22 * zScale, 42 * zScale, 36 * zScale],
        rotateZ: [0, 2, 4, 0],
        opacity: [1, 1, 0.95, 0.55],
        duration: 1000,
      },
      0
    );

    // Layer 04 — Infrastructure Plinth Base
    tl.add(
      baseEl,
      {
        translateZ: [-14 * zScale, -72 * zScale, -126 * zScale, -110 * zScale],
        translateX: [0, 14 * xScale, 42 * xScale, 76 * xScale],
        translateY: [0, 48 * zScale, 94 * zScale, 96 * zScale],
        opacity: [1, 0.96, 0.88, 0.36],
        duration: 1000,
      },
      0
    );

    // Vertical datum alignment guides emerge during separation
    if (axisEl) {
      tl.add(
        axisEl,
        {
          opacity: [0, 0.85, 0.95, 0.18],
          scaleY: [0.3, 0.9, 1.15, 0.75],
          duration: 1000,
        },
        60
      );
    }

    // Editorial Headline choreography: smoothly yields focus completely to revealed statement
    if (headlineEl) {
      tl.add(
        headlineEl,
        {
          translateY: [0, -24, -46],
          opacity: [1, 1, 0],
          duration: 500,
        },
        200
      );
    }

    // Phase 3 -> 4 revealed engineering statement emerging through the separated composition
    if (revealEl) {
      tl.add(
        revealEl,
        {
          opacity: [0, 0.96, 1, 0.98],
          translateY: [42, 0, -4, -14],
          duration: 560,
        },
        420
      );
    }

    return () => {
      try {
        tl.revert();
      } catch {
        // Safe cleanup on unmount
      }
    };
  }, []);

  const currentPhase = HERO_METAPHOR.phases[activePhase] ?? HERO_METAPHOR.phases[0];

  const handleJumpProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="Hero installation — Umar Fadahunsi"
      className={
        reduced
          ? 'relative z-10 min-h-screen w-full px-6 py-16 sm:px-10 lg:pl-16 lg:pr-32'
          : 'relative z-10 h-[185vh] w-full md:h-[205vh] lg:h-[225vh]'
      }
    >
      {/* Sticky Visual Stage (never hijacks scrolling) */}
      <div
        ref={stageRef}
        className={
          reduced
            ? 'mx-auto flex max-w-[1320px] flex-col gap-12 lg:grid lg:min-h-[82vh] lg:grid-cols-12 lg:items-center'
            : 'sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden px-6 pb-16 sm:px-10 lg:pl-16 lg:pr-32'
        }
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Choreographed Identity & Headline */}
          <div className="relative z-20 lg:col-span-6">
            {/* Persistent Brand Line */}
            <div className="mb-5 flex items-center gap-3">
              <MonogramUF size={26} animateOnMount={false} className="text-white lg:hidden" />
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8B4AC]">
                <span className="font-medium text-white">{IDENTITY.name}</span>
                <span aria-hidden="true" className="text-[#D91E18]">/</span>
                <span>{IDENTITY.role}</span>
                <span aria-hidden="true" className="hidden text-[#D91E18] sm:inline">/</span>
                <span className="hidden sm:inline">{IDENTITY.location}</span>
              </div>
            </div>

            {/* Phase 1 Dominant Headline */}
            <div ref={headlineBlockRef} className="will-change-transform">
              <h1 className="heading-balance font-display text-[clamp(2.25rem,4.7vw,4.45rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
                {IDENTITY.headline}
              </h1>

              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.65] text-[#D8D4CC] sm:text-base">
                {IDENTITY.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleJumpProjects}
                  className="inline-flex cursor-pointer items-center gap-2.5 bg-[#D91E18] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#B81611]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDown size={16} color="currentColor" variant="Linear" />
                </button>

                <a
                  href={IDENTITY.resumeUrl}
                  download="Umar_Fadahunsi_Resume.pdf"
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#171716]/85 px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-[#D91E18] hover:bg-[#1E1E1C]"
                >
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Phase 3–4 Revealed Statement woven into the sequence */}
            {!reduced && (
              <div
                ref={revealStatementRef}
                aria-live="polite"
                className="pointer-events-none absolute inset-x-0 top-10 opacity-0 will-change-transform sm:top-12"
              >
                <p className="mb-3 font-mono text-xs tabular-nums text-[#D91E18]">
                  {HERO_METAPHOR.title}
                </p>
                <h2 className="heading-balance font-serif text-[clamp(1.85rem,3.6vw,3.15rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white">
                  Structure becomes experience when every layer is built with intent.
                </h2>
                <p className="mt-4 max-w-[50ch] text-sm leading-relaxed text-[#D8D4CC] sm:text-[15px]">
                  {HERO_METAPHOR.rationale}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Signature 3D Isometric Layered Architectural Datum */}
          <div className="hero-perspective relative z-10 flex h-[300px] items-center justify-center sm:h-[400px] lg:col-span-6 lg:h-[520px]">
            {/* Vertical Dashed Alignment Axis Guides */}
            <div
              ref={axisLineRef}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
                reduced ? 'opacity-40' : 'opacity-0'
              }`}
            >
              <svg
                viewBox="0 0 360 440"
                className="h-[340px] w-[280px] sm:h-[420px] sm:w-[340px] lg:h-[520px] lg:w-[440px]"
              >
                <line x1="66" y1="30" x2="66" y2="410" stroke="#F4F1EA" strokeOpacity="0.28" strokeDasharray="3 5" />
                <line x1="294" y1="30" x2="294" y2="410" stroke="#F4F1EA" strokeOpacity="0.28" strokeDasharray="3 5" />
                <line x1="180" y1="12" x2="180" y2="428" stroke="#D91E18" strokeOpacity="0.7" strokeDasharray="4 6" />
                <circle cx="180" cy="18" r="3.5" fill="#D91E18" />
                <circle cx="180" cy="422" r="3.5" fill="#F4F1EA" fillOpacity="0.6" />
              </svg>
            </div>

            {/* 3D Preserve-3D Assembly Container */}
            <div
              ref={assemblyRef}
              aria-label="Interactive architectural layer diagram representing frontend, interaction, system logic, and infrastructure"
              className="hero-preserve-3d relative h-[220px] w-[220px] will-change-transform sm:h-[290px] sm:w-[290px] lg:h-[360px] lg:w-[360px]"
              style={{
                transform: 'rotateX(54deg) rotateZ(-34deg)',
              }}
            >
              {/* LAYER 04: Infrastructure & Data Plinth (Deep Obsidian) */}
              <div
                ref={layerBaseRef}
                className="absolute inset-0 border border-white/15 bg-[#0C0C0B] shadow-[0_32px_64px_rgba(0,0,0,0.72)] will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(26px, 46px, -60px)'
                    : 'translate3d(0, 0, -14px)',
                }}
              >
                {/* Structural beveled rim */}
                <div className="absolute -bottom-3 left-0 right-0 h-3 bg-[#1A1A18] border-x border-b border-white/10" />
                <div className="absolute -right-3 top-0 bottom-0 w-3 bg-[#141413] border-y border-r border-white/10" />
                <svg viewBox="0 0 300 300" className="h-full w-full p-5" aria-hidden="true">
                  <rect x="8" y="8" width="284" height="284" fill="none" stroke="#F4F1EA" strokeOpacity="0.14" strokeWidth="1" />
                  <path d="M8 70H292M8 140H292M8 210H292M70 8V292M150 8V292M230 8V292" stroke="#F4F1EA" strokeOpacity="0.06" strokeWidth="1" />
                  {/* Stepped corner plates */}
                  <rect x="18" y="232" width="44" height="44" fill="#1C1C1A" stroke="#F4F1EA" strokeOpacity="0.2" />
                  <rect x="238" y="24" width="44" height="44" fill="#1C1C1A" stroke="#D91E18" strokeOpacity="0.6" />
                </svg>
                <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-wider text-[#B8B4AC]">
                  04 · Infrastructure
                </span>
              </div>

              {/* LAYER 03: System Logic & Bus Traces (Deep Charcoal Plate) */}
              <div
                ref={layerLogicRef}
                className="absolute inset-0 border border-white/20 bg-[#171716]/95 will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(-18px, 14px, -12px)'
                    : 'translate3d(0, 0, 8px)',
                }}
              >
                <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden="true">
                  {/* Stepped architectural PCB / system bus traces */}
                  <path
                    d="M36 60H120V116H210V172H264"
                    fill="none"
                    stroke="#F4F1EA"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M36 196H104V146H172V74H264"
                    fill="none"
                    stroke="#D91E18"
                    strokeOpacity="0.88"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M84 260V212H232V112"
                    fill="none"
                    stroke="#F4F1EA"
                    strokeOpacity="0.26"
                    strokeWidth="1.2"
                  />
                  {/* Logic nodes */}
                  <rect x="114" y="110" width="12" height="12" fill="#D91E18" />
                  <rect x="166" y="68" width="12" height="12" fill="#F4F1EA" />
                  <rect x="204" y="166" width="12" height="12" fill="#111111" stroke="#F4F1EA" strokeWidth="1.5" />
                  {/* Four-point registration marks */}
                  <path d="M52 24C52.3 27 54.5 29.2 57.5 29.5C54.5 29.8 52.3 32 52 35C51.7 32 49.5 29.8 46.5 29.5C49.5 29.2 51.7 27 52 24Z" fill="#F4F1EA" fillOpacity="0.55" />
                  <path d="M248 232C248.3 235 250.5 237.2 253.5 237.5C250.5 237.8 248.3 240 248 243C247.7 240 245.5 237.8 242.5 237.5C245.5 237.2 247.7 235 248 232Z" fill="#D91E18" fillOpacity="0.9" />
                  {/* Stepped corner cutout outline */}
                  <rect x="200" y="212" width="64" height="52" fill="#111111" stroke="#F4F1EA" strokeOpacity="0.2" strokeWidth="1" />
                </svg>
                <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-wider text-[#F4F1EA]/85">
                  03 · Systems & Logic
                </span>
              </div>

              {/* LAYER 02: Interaction & Motion Frame (Saturated Red Stepped Aperture) */}
              <div
                ref={layerRedRef}
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(24px, -16px, 42px)'
                    : 'translate3d(0, 0, 24px)',
                }}
              >
                <svg viewBox="0 0 300 300" className="h-full w-full drop-shadow-[0_18px_36px_rgba(217,30,24,0.28)]" aria-hidden="true">
                  {/* Stepped crimson frame with architectural negative aperture cutout */}
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0 0H242V44H300V256H256V300H0V0ZM54 58H188V118H238V218H116V176H54V58Z"
                    fill="#D91E18"
                    fillOpacity="0.92"
                  />
                  {/* Hairline registration frame */}
                  <path
                    d="M12 12H230V56H288V244H244V288H12V12Z"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.38"
                    strokeWidth="1"
                  />
                  {/* Corner registration crosshairs */}
                  <path d="M24 30H40M32 22V38" stroke="#FFFFFF" strokeWidth="1.2" />
                  <path d="M258 258H274M266 250V266" stroke="#FFFFFF" strokeWidth="1.2" />
                  {/* Pixel step accents */}
                  <rect x="242" y="0" width="24" height="24" fill="#FFFFFF" fillOpacity="0.9" />
                  <rect x="266" y="20" width="16" height="16" fill="#111111" />
                </svg>
                <span className="absolute bottom-3 left-4 font-mono text-[10px] font-medium tracking-wider text-white">
                  02 · Interaction Frame
                </span>
              </div>

              {/* LAYER 01: Editorial Experience Surface (Warm Off-White Cotton Paper) */}
              <div
                ref={layerPaperRef}
                className="absolute inset-0 border border-[#141413]/20 bg-[#F4F1EA] shadow-[0_24px_48px_rgba(0,0,0,0.42)] will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(-22px, -42px, 90px)'
                    : 'translate3d(0, 0, 42px)',
                }}
              >
                <div className="flex h-full flex-col justify-between p-5 text-[#141413]">
                  {/* Top Swiss header rule inside drafting plate */}
                  <div className="flex items-start justify-between border-b border-[#141413]/15 pb-3">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#57544F]">
                        Monograph
                      </p>
                      <p className="font-display text-sm font-bold tracking-tight text-[#141413]">
                        UF / 01
                      </p>
                    </div>
                    <div className="h-5 w-5 bg-[#D91E18]" aria-hidden="true" />
                  </div>

                  {/* Abstract Swiss grid specimen blocks */}
                  <div className="grid flex-1 grid-cols-6 gap-2 py-4" aria-hidden="true">
                    <div className="col-span-4 bg-[#141413]" />
                    <div className="col-span-2 border border-[#141413]/20 bg-[#FAF8F4]" />
                    <div className="col-span-2 border border-[#141413]/15 bg-[#D91E18]" />
                    <div className="col-span-4 flex flex-col justify-center gap-1.5 border border-[#141413]/15 bg-white px-2.5">
                      <span className="h-1.5 w-4/5 bg-[#141413]" />
                      <span className="h-1 w-3/5 bg-[#57544F]/50" />
                      <span className="h-1 w-2/5 bg-[#D91E18]" />
                    </div>
                  </div>

                  {/* Plate footer */}
                  <div className="flex items-center justify-between border-t border-[#141413]/15 pt-2.5 font-mono text-[9px] text-[#57544F]">
                    <span>01 · Experience</span>
                    <span className="tabular-nums text-[#141413]">1:1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Verified Highlights Strip (anchors the 1440px viewport cleanly) */}
        <div className="mx-auto mt-8 hidden w-full max-w-[1320px] grid-cols-4 divide-x divide-white/12 border border-white/12 bg-[#141413]/75 backdrop-blur-sm md:grid">
          <div className="px-5 py-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">Experience</p>
            <p className="mt-1 text-sm font-medium text-white">HPE &amp; KRAVE Internships</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">Active Builds</p>
            <p className="mt-1 text-sm font-medium text-white">Cochiefy &amp; The 5th Avenue</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">Education</p>
            <p className="mt-1 text-sm font-medium text-white">B.Tech. CS · Bells University</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">Credentials</p>
            <p className="mt-1 text-sm font-medium text-white">6 Verified Certifications</p>
          </div>
        </div>

        {/* Bottom Choreography Progress Strip inside Sticky Stage */}
        {!reduced && (
          <div className="pointer-events-none absolute bottom-5 left-6 right-6 z-20 flex items-end justify-between gap-6 border-t border-white/12 pt-3 sm:left-10 sm:right-10 lg:left-16 lg:right-32">
            <div className="flex flex-1 flex-col gap-2 sm:max-w-md">
              <div className="flex items-baseline gap-3 text-xs">
                <span className="font-mono font-medium tabular-nums text-[#D91E18]">
                  Phase {currentPhase.number}
                </span>
                <span className="font-medium text-white">{currentPhase.label}</span>
                <span className="hidden text-[#B8B4AC] sm:inline">
                  — {currentPhase.summary}
                </span>
              </div>
              <div className="relative h-[2px] w-full bg-white/12">
                <div
                  ref={progressBarRef}
                  className="absolute inset-0 bg-[#D91E18] will-change-transform"
                  style={{ transformOrigin: 'left', transform: 'scaleX(0.02)' }}
                />
              </div>
            </div>

            <div
              ref={scrollHintRef}
              className="hidden items-center gap-2 font-mono text-[11px] text-[#B8B4AC] sm:flex"
            >
              <span>Scroll down</span>
              <ArrowDown size={14} color="currentColor" variant="Linear" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
