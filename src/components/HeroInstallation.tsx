import { useEffect, useRef, useState } from 'react';
import { createTimeline, onScroll } from 'animejs';
import { ArrowDown } from 'iconsax-reactjs';
import { HERO_METAPHOR, IDENTITY } from '../data/portfolio';
import { prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

/**
 * HeroInstallation — "The Layered Architectural Datum"
 *
 * Responsive architecture:
 * - Desktop / Laptop ("systems", >= 1024px): Sticky full-viewport stage (never
 *   clipping top content even on shorter 720px laptops) driving a four-phase
 *   scroll-linked 3D separation via Anime.js createTimeline() + onScroll().
 * - Mobile & Tablet (< 1024px): Natural unclipped document flow with generous
 *   top clearance so the opening identity, headline, and CTAs are ALWAYS
 *   immediately visible from y = 0, paired with a lighter scroll-linked
 *   separation on the 3D datum below.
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
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.innerWidth >= 1024 && window.innerHeight >= 700
      : true
  );

  // Listen to desktop breakpoint, viewport height & reduced-motion preference cleanly
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px) and (min-height: 700px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsDesktop(mqDesktop.matches);
      setReduced(mqMotion.matches);
    };
    sync();

    mqDesktop.addEventListener('change', sync);
    mqMotion.addEventListener('change', sync);
    return () => {
      mqDesktop.removeEventListener('change', sync);
      mqMotion.removeEventListener('change', sync);
    };
  }, []);

  // Scroll-linked Anime.js timeline
  useEffect(() => {
    if (reduced || prefersReducedMotion()) return;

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

    const zScale = isDesktop ? 1 : 0.62;
    const xScale = isDesktop ? 1 : 0.35;

    const tl = createTimeline({
      defaults: { ease: 'linear' },
      autoplay: onScroll({
        target: trackEl,
        enter: isDesktop ? 'top top' : 'top top',
        leave: isDesktop ? 'bottom bottom' : 'bottom center',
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

    if (hintEl && isDesktop) {
      tl.add(
        hintEl,
        {
          opacity: [1, 0],
          translateY: [0, 12],
          duration: 140,
        },
        0
      );
    }

    tl.add(
      assemblyEl,
      {
        rotateX: [54, 48, 32, 18],
        rotateZ: [-34, -26, -14, -4],
        scale: isDesktop ? [1, 0.96, 0.91, 0.86] : [0.96, 0.96, 0.92, 0.9],
        translateY: isDesktop ? [0, 8, -6, -20] : [0, 0, -4, -8],
        duration: 1000,
      },
      0
    );

    tl.add(
      paperEl,
      {
        translateZ: [40 * zScale, 118 * zScale, 182 * zScale, 140 * zScale],
        translateX: [0, -16 * xScale, -58 * xScale, -92 * xScale],
        translateY: [0, -24 * zScale, -54 * zScale, -76 * zScale],
        rotateZ: [0, 4, 8, 2],
        opacity: isDesktop ? [1, 1, 0.98, 0.65] : [1, 1, 1, 0.92],
        duration: 1000,
      },
      0
    );

    tl.add(
      redEl,
      {
        translateZ: [22 * zScale, 60 * zScale, 90 * zScale, 54 * zScale],
        translateX: [0, 14 * xScale, 52 * xScale, 82 * xScale],
        translateY: [0, -4 * zScale, -16 * zScale, -28 * zScale],
        rotateZ: [0, -3, -6, 0],
        opacity: [1, 1, 0.96, 0.78],
        duration: 1000,
      },
      0
    );

    tl.add(
      logicEl,
      {
        translateZ: [8 * zScale, -4 * zScale, -16 * zScale, -22 * zScale],
        translateX: [0, -10 * xScale, -36 * xScale, -54 * xScale],
        translateY: [0, 18 * zScale, 36 * zScale, 32 * zScale],
        rotateZ: [0, 2, 4, 0],
        opacity: [1, 1, 0.95, 0.65],
        duration: 1000,
      },
      0
    );

    tl.add(
      baseEl,
      {
        translateZ: [-14 * zScale, -66 * zScale, -112 * zScale, -98 * zScale],
        translateX: [0, 12 * xScale, 36 * xScale, 64 * xScale],
        translateY: [0, 42 * zScale, 82 * zScale, 84 * zScale],
        opacity: [1, 0.96, 0.88, 0.45],
        duration: 1000,
      },
      0
    );

    if (axisEl) {
      tl.add(
        axisEl,
        {
          opacity: [0, 0.85, 0.95, 0.22],
          scaleY: [0.35, 0.92, 1.12, 0.78],
          duration: 1000,
        },
        60
      );
    }

    // Only crossfade headline <-> revealed statement on desktop sticky stage;
    // on mobile/tablet keep the headline 100% readable at all times!
    if (isDesktop && headlineEl) {
      tl.add(
        headlineEl,
        {
          translateY: [0, -20, -40],
          opacity: [1, 1, 0],
          duration: 500,
        },
        220
      );
    }

    if (isDesktop && revealEl) {
      tl.add(
        revealEl,
        {
          opacity: [0, 0.96, 1, 0.98],
          translateY: [38, 0, -4, -12],
          duration: 560,
        },
        440
      );
    }

    return () => {
      try {
        tl.revert();
      } catch {
        // Safe cleanup on unmount or resize
      }
    };
  }, [isDesktop, reduced]);

  const currentPhase = HERO_METAPHOR.phases[activePhase] ?? HERO_METAPHOR.phases[0];

  const handleJumpProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const useStickyDesktop = isDesktop && !reduced;

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="Hero installation — Umar Fadahunsi"
      className={
        useStickyDesktop
          ? 'relative z-10 h-[205vh] w-full'
          : 'relative z-10 w-full'
      }
    >
      {/* Hero Stage: Sticky viewport on desktop, natural unclipped flow on mobile/tablet */}
      <div
        ref={stageRef}
        className={
          useStickyDesktop
            ? 'sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-x-clip px-6 pb-6 pt-8 sm:px-10 lg:pl-14 lg:pr-28 xl:pl-16 xl:pr-32'
            : 'relative flex w-full flex-col gap-10 px-5 pb-12 pt-20 sm:px-10 sm:pt-24 lg:min-h-[100dvh] lg:justify-center lg:pl-16 lg:pr-32 lg:pt-12'
        }
      >
        {/* Main Two-Column Hero Composition */}
        <div className="mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Identity, Headline & CTAs */}
          <div className="relative z-20 lg:col-span-6">
            {/* Persistent Brand Line */}
            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <MonogramUF size={26} animateOnMount={false} className="shrink-0 text-white lg:hidden" />
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C8C4BC]">
                <span className="font-medium text-white">{IDENTITY.name}</span>
                <span aria-hidden="true" className="text-[#D91E18]">/</span>
                <span>{IDENTITY.role}</span>
                <span aria-hidden="true" className="hidden text-[#D91E18] sm:inline">/</span>
                <span className="hidden sm:inline">{IDENTITY.location}</span>
              </div>
            </div>

            {/* Phase 1 Dominant Headline */}
            <div ref={headlineBlockRef} className="will-change-transform">
              <h1 className="heading-balance font-display text-[clamp(2rem,4.1vw,3.95rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                {IDENTITY.headline}
              </h1>

              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-[#D8D4CC] sm:mt-5 sm:text-base">
                {IDENTITY.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <button
                  type="button"
                  onClick={handleJumpProjects}
                  className="inline-flex cursor-pointer items-center gap-2.5 bg-[#D91E18] px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#B81611] sm:px-6"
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

            {/* Desktop Phase 3–4 Revealed Statement woven into the sequence */}
            {useStickyDesktop && (
              <div
                ref={revealStatementRef}
                aria-live="polite"
                className="pointer-events-none absolute inset-x-0 top-9 opacity-0 will-change-transform"
              >
                <p className="mb-2.5 font-mono text-xs tabular-nums text-[#D91E18]">
                  {HERO_METAPHOR.title}
                </p>
                <h2 className="heading-balance font-serif text-[clamp(1.75rem,3.2vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white">
                  Structure becomes experience when every layer is built with intent.
                </h2>
                <p className="mt-4 max-w-[50ch] text-sm leading-relaxed text-[#D8D4CC] sm:text-[15px]">
                  {HERO_METAPHOR.rationale}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Signature 3D Isometric Layered Architectural Datum */}
          <div className="hero-perspective relative z-10 flex h-[280px] items-center justify-center sm:h-[360px] lg:col-span-6 lg:h-[400px] xl:h-[460px]">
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
                className="h-[290px] w-[240px] sm:h-[360px] sm:w-[300px] lg:h-[400px] lg:w-[340px] xl:h-[460px] xl:w-[390px]"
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
              className="hero-preserve-3d relative h-[196px] w-[196px] will-change-transform sm:h-[250px] sm:w-[250px] lg:h-[270px] lg:w-[270px] xl:h-[325px] xl:w-[325px]"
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
                    ? 'translate3d(20px, 36px, -48px)'
                    : 'translate3d(0, 0, -14px)',
                }}
              >
                <div className="absolute -bottom-2.5 left-0 right-0 h-2.5 border-x border-b border-white/10 bg-[#1A1A18]" />
                <div className="absolute -right-2.5 bottom-0 top-0 w-2.5 border-y border-r border-white/10 bg-[#141413]" />
                <svg viewBox="0 0 300 300" className="h-full w-full p-5" aria-hidden="true">
                  <rect x="8" y="8" width="284" height="284" fill="none" stroke="#F4F1EA" strokeOpacity="0.14" strokeWidth="1" />
                  <path d="M8 70H292M8 140H292M8 210H292M70 8V292M150 8V292M230 8V292" stroke="#F4F1EA" strokeOpacity="0.06" strokeWidth="1" />
                  <rect x="18" y="232" width="44" height="44" fill="#1C1C1A" stroke="#F4F1EA" strokeOpacity="0.2" />
                  <rect x="238" y="24" width="44" height="44" fill="#1C1C1A" stroke="#D91E18" strokeOpacity="0.6" />
                </svg>
                <span className="absolute bottom-2.5 left-3.5 font-mono text-[9px] tracking-wider text-[#B8B4AC] sm:text-[10px]">
                  04 · Infrastructure
                </span>
              </div>

              {/* LAYER 03: System Logic & Bus Traces (Deep Charcoal Plate) */}
              <div
                ref={layerLogicRef}
                className="absolute inset-0 border border-white/20 bg-[#171716]/95 will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(-14px, 12px, -10px)'
                    : 'translate3d(0, 0, 8px)',
                }}
              >
                <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden="true">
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
                  <rect x="114" y="110" width="12" height="12" fill="#D91E18" />
                  <rect x="166" y="68" width="12" height="12" fill="#F4F1EA" />
                  <rect x="204" y="166" width="12" height="12" fill="#111111" stroke="#F4F1EA" strokeWidth="1.5" />
                  <path d="M52 24C52.3 27 54.5 29.2 57.5 29.5C54.5 29.8 52.3 32 52 35C51.7 32 49.5 29.8 46.5 29.5C49.5 29.2 51.7 27 52 24Z" fill="#F4F1EA" fillOpacity="0.55" />
                  <path d="M248 232C248.3 235 250.5 237.2 253.5 237.5C250.5 237.8 248.3 240 248 243C247.7 240 245.5 237.8 242.5 237.5C245.5 237.2 247.7 235 248 232Z" fill="#D91E18" fillOpacity="0.9" />
                  <rect x="200" y="212" width="64" height="52" fill="#111111" stroke="#F4F1EA" strokeOpacity="0.2" strokeWidth="1" />
                </svg>
                <span className="absolute bottom-2.5 left-3.5 font-mono text-[9px] tracking-wider text-[#F4F1EA]/85 sm:text-[10px]">
                  03 · Systems &amp; Logic
                </span>
              </div>

              {/* LAYER 02: Interaction & Motion Frame (Saturated Red Stepped Aperture) */}
              <div
                ref={layerRedRef}
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(18px, -12px, 34px)'
                    : 'translate3d(0, 0, 22px)',
                }}
              >
                <svg viewBox="0 0 300 300" className="h-full w-full drop-shadow-[0_18px_36px_rgba(217,30,24,0.28)]" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0 0H242V44H300V256H256V300H0V0ZM54 58H188V118H238V218H116V176H54V58Z"
                    fill="#D91E18"
                    fillOpacity="0.92"
                  />
                  <path
                    d="M12 12H230V56H288V244H244V288H12V12Z"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.38"
                    strokeWidth="1"
                  />
                  <path d="M24 30H40M32 22V38" stroke="#FFFFFF" strokeWidth="1.2" />
                  <path d="M258 258H274M266 250V266" stroke="#FFFFFF" strokeWidth="1.2" />
                  <rect x="242" y="0" width="24" height="24" fill="#FFFFFF" fillOpacity="0.9" />
                  <rect x="266" y="20" width="16" height="16" fill="#111111" />
                </svg>
                <span className="absolute bottom-2.5 left-3.5 font-mono text-[9px] font-medium tracking-wider text-white sm:text-[10px]">
                  02 · Interaction Frame
                </span>
              </div>

              {/* LAYER 01: Editorial Experience Surface (Warm Off-White Cotton Paper) */}
              <div
                ref={layerPaperRef}
                className="absolute inset-0 border border-[#141413]/20 bg-[#F4F1EA] shadow-[0_24px_48px_rgba(0,0,0,0.42)] will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(-18px, -32px, 72px)'
                    : 'translate3d(0, 0, 40px)',
                }}
              >
                <div className="flex h-full flex-col justify-between p-4 text-[#141413] sm:p-5">
                  <div className="flex items-start justify-between border-b border-[#141413]/15 pb-2.5">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#57544F] sm:text-[9px]">
                        Monograph
                      </p>
                      <p className="font-display text-xs font-bold tracking-tight text-[#141413] sm:text-sm">
                        UF / 01
                      </p>
                    </div>
                    <div className="h-4 w-4 bg-[#D91E18] sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>

                  <div className="grid flex-1 grid-cols-6 gap-1.5 py-3 sm:gap-2 sm:py-4" aria-hidden="true">
                    <div className="col-span-4 bg-[#141413]" />
                    <div className="col-span-2 border border-[#141413]/20 bg-[#FAF8F4]" />
                    <div className="col-span-2 border border-[#141413]/15 bg-[#D91E18]" />
                    <div className="col-span-4 flex flex-col justify-center gap-1.5 border border-[#141413]/15 bg-white px-2">
                      <span className="h-1.5 w-4/5 bg-[#141413]" />
                      <span className="h-1 w-3/5 bg-[#57544F]/50" />
                      <span className="h-1 w-2/5 bg-[#D91E18]" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#141413]/15 pt-2 font-mono text-[8px] text-[#57544F] sm:text-[9px]">
                    <span>01 · Experience</span>
                    <span className="tabular-nums text-[#141413]">1:1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dock: Verified Highlights Strip + Progress Bar (in normal flow so zero overlap!) */}
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-3">
          <div className="grid grid-cols-2 divide-x divide-y divide-white/12 border border-white/12 bg-[#141413]/80 backdrop-blur-sm md:grid-cols-4 md:divide-y-0">
            <div className="px-4 py-3 sm:px-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                Experience
              </p>
              <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                HPE &amp; KRAVE Internships
              </p>
            </div>
            <div className="px-4 py-3 sm:px-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                Active Builds
              </p>
              <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                Coachify &amp; The 5th Avenue
              </p>
            </div>
            <div className="px-4 py-3 sm:px-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                Education
              </p>
              <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                B.Tech. CS · Bells University
              </p>
            </div>
            <div className="px-4 py-3 sm:px-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                Credentials
              </p>
              <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                6 Verified Certifications
              </p>
            </div>
          </div>

          {useStickyDesktop && (
            <div className="pointer-events-none flex items-end justify-between gap-6 border-t border-white/12 pt-2.5">
              <div className="flex max-w-lg flex-1 flex-col gap-1.5">
                <div className="flex items-baseline gap-3 text-xs">
                  <span className="font-mono font-medium tabular-nums text-[#D91E18]">
                    Phase {currentPhase.number}
                  </span>
                  <span className="font-medium text-white">{currentPhase.label}</span>
                  <span className="text-[#B8B4AC]">— {currentPhase.summary}</span>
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
                className="flex items-center gap-2 font-mono text-[11px] text-[#B8B4AC]"
              >
                <span>Scroll to explore</span>
                <ArrowDown size={14} color="currentColor" variant="Linear" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
