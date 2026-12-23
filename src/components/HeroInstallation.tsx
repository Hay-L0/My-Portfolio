import { useEffect, useRef, useState } from 'react';
import { animate, createTimeline } from 'animejs';
import { ArrowDown } from 'iconsax-reactjs';
import { HERO_METAPHOR, IDENTITY } from '../data/portfolio';
import { EDITORIAL_EASE, prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

/**
 * HeroInstallation — "The Layered Architectural Datum"
 *
 * Driven by Anime.js v5 createTimeline({ autoplay: false }) seeking smoothly
 * from normalized scroll progress via requestAnimationFrame lerp damping:
 * - Works reliably on desktop, laptop, tablet, mobile, AND embedded iframes.
 * - All 4 isometric layers visibly explode open along the crimson vertical axis.
 * - Opening headline & CTAs scroll up and fade away while the revealed serif
 *   statement scrolls smoothly up into place.
 * - Zero top clipping on phones or shorter laptops (starts naturally below
 *   top padding, no overflow-hidden slicing above y = 0).
 */
export function HeroInstallation() {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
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
  const bottomDockRef = useRef<HTMLDivElement | null>(null);

  const [activePhase, setActivePhase] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [isWide, setIsWide] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mqWide = window.matchMedia('(min-width: 1024px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsWide(mqWide.matches);
      setReduced(mqMotion.matches);
    };
    sync();

    mqWide.addEventListener('change', sync);
    mqMotion.addEventListener('change', sync);
    return () => {
      mqWide.removeEventListener('change', sync);
      mqMotion.removeEventListener('change', sync);
    };
  }, []);

  // Gentle mount arrival on non-scrubbed chrome so scroll transforms stay crisp
  useEffect(() => {
    if (reduced || prefersReducedMotion()) return;
    const anims: ReturnType<typeof animate>[] = [];

    if (eyebrowRef.current) {
      anims.push(
        animate(eyebrowRef.current, {
          opacity: [0, 1],
          translateY: [10, 0],
          duration: 560,
          ease: EDITORIAL_EASE,
        })
      );
    }

    if (bottomDockRef.current) {
      anims.push(
        animate(bottomDockRef.current, {
          opacity: [0, 1],
          translateY: [12, 0],
          duration: 620,
          delay: 180,
          ease: EDITORIAL_EASE,
        })
      );
    }

    return () => {
      anims.forEach((a) => {
        try {
          a.revert();
        } catch {
          // Safe cleanup
        }
      });
    };
  }, [reduced]);

  // Master scroll-scrubbed Anime.js v5 timeline (works across all screen sizes)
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

    const zScale = isWide ? 1 : 0.62;
    const xScale = isWide ? 1 : 0.44;
    const yScale = isWide ? 1 : 0.56;

    // 1. Construct paused Anime.js v5 timeline with dramatic 4-phase choreography
    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    if (hintEl) {
      tl.add(
        hintEl,
        {
          opacity: [1, 0],
          translateY: [0, 10],
          duration: 140,
        },
        0
      );
    }

    // Whole 3D isometric monolith tilts open and zooms forward before settling
    tl.add(
      assemblyEl,
      {
        rotateX: [54, 48, 28, 12],
        rotateZ: [-34, -22, -10, -2],
        scale: isWide ? [0.95, 1.04, 1.1, 0.94] : [0.94, 1.02, 1.06, 0.94],
        translateY: isWide ? [0, 0, -10, -22] : [0, 2, -6, -12],
        duration: 1000,
      },
      0
    );

    // Layer 01 — Warm Off-White Editorial Surface lifts high up-left
    tl.add(
      paperEl,
      {
        translateZ: [44 * zScale, 138 * zScale, 208 * zScale, 162 * zScale],
        translateX: [0, -26 * xScale, -74 * xScale, -110 * xScale],
        translateY: [0, -34 * yScale, -72 * yScale, -96 * yScale],
        rotateZ: [0, 4, 8, 2],
        opacity: [1, 1, 0.98, 0.78],
        duration: 1000,
      },
      0
    );

    // Layer 02 — Saturated Red Interaction Aperture slides wide right
    tl.add(
      redEl,
      {
        translateZ: [24 * zScale, 72 * zScale, 108 * zScale, 66 * zScale],
        translateX: [0, 24 * xScale, 66 * xScale, 100 * xScale],
        translateY: [0, -8 * yScale, -22 * yScale, -34 * yScale],
        rotateZ: [0, -3, -6, 0],
        opacity: [1, 1, 0.96, 0.84],
        duration: 1000,
      },
      0
    );

    // Layer 03 — Deep Charcoal System Logic & Bus Traces peels down-left
    tl.add(
      logicEl,
      {
        translateZ: [8 * zScale, -6 * zScale, -22 * zScale, -30 * zScale],
        translateX: [0, -18 * xScale, -46 * xScale, -66 * xScale],
        translateY: [0, 26 * yScale, 50 * yScale, 42 * yScale],
        rotateZ: [0, 2, 4, 0],
        opacity: [1, 1, 0.95, 0.74],
        duration: 1000,
      },
      0
    );

    // Layer 04 — Infrastructure Plinth Base drops down-right
    tl.add(
      baseEl,
      {
        translateZ: [-14 * zScale, -78 * zScale, -134 * zScale, -114 * zScale],
        translateX: [0, 18 * xScale, 50 * xScale, 80 * xScale],
        translateY: [0, 50 * yScale, 98 * yScale, 100 * yScale],
        opacity: [1, 0.96, 0.88, 0.56],
        duration: 1000,
      },
      0
    );

    // Vertical registration datum line expands through the exploded planes
    if (axisEl) {
      tl.add(
        axisEl,
        {
          opacity: [0, 0.88, 1, 0.3],
          scaleY: [0.3, 0.96, 1.15, 0.85],
          duration: 1000,
        },
        30
      );
    }

    // Opening headline & CTAs scroll cleanly upward and fade out
    if (headlineEl) {
      tl.add(
        headlineEl,
        {
          translateY: [0, -28, -68],
          opacity: [1, 0.94, 0],
          duration: 460,
        },
        140
      );
    }

    // Revealed editorial statement scrolls up into the exact headline slot
    if (revealEl) {
      tl.add(
        revealEl,
        {
          opacity: [0, 0.96, 1, 1],
          scale: [0.95, 1, 1, 1],
          translateY: [54, 0, -4, -14],
          duration: 560,
        },
        380
      );
    }

    // 2. Drive tl.seek() directly from viewport scroll position with smooth damping
    const totalDuration = tl.duration || 1000;
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let lastPhase = -1;

    const computeScrollProgress = () => {
      const rect = trackEl.getBoundingClientRect();
      const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      return Math.max(0, Math.min(1, raw));
    };

    const applyProgress = (p: number) => {
      tl.seek(totalDuration * p);

      if (progressEl) {
        progressEl.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`;
      }

      if (headlineEl) {
        headlineEl.style.pointerEvents = p > 0.48 ? 'none' : 'auto';
      }

      const phaseIndex = p < 0.22 ? 0 : p < 0.52 ? 1 : p < 0.8 ? 2 : 3;
      if (phaseIndex !== lastPhase) {
        lastPhase = phaseIndex;
        setActivePhase(phaseIndex);
      }
    };

    const tick = () => {
      const delta = targetProgress - currentProgress;
      if (Math.abs(delta) < 0.0005) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        rafId = 0;
        return;
      }
      currentProgress += delta * 0.16;
      applyProgress(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleUpdate = () => {
      targetProgress = computeScrollProgress();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Snap immediately on mount / resize so mid-page reloads look right
    targetProgress = computeScrollProgress();
    currentProgress = targetProgress;
    applyProgress(currentProgress);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      try {
        tl.revert();
      } catch {
        // Safe cleanup
      }
    };
  }, [isWide, reduced]);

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
      className={reduced ? 'relative z-10 w-full' : 'relative z-10 h-[235vh] w-full sm:h-[250vh]'}
    >
      {/* Sticky full-viewport stage — safe top padding prevents clipping on phones & compact laptops */}
      <div
        ref={stageRef}
        className={
          reduced
            ? 'relative flex w-full flex-col gap-10 px-5 pb-14 pt-20 sm:px-10 sm:pt-24 lg:pl-14 lg:pr-24'
            : 'sticky top-0 flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip px-5 pb-5 pt-16 sm:px-10 sm:pb-6 sm:pt-14 lg:h-[100dvh] lg:pb-7 lg:pl-14 lg:pr-24 lg:pt-8 xl:pl-16 xl:pr-28'
        }
      >
        {/* Main Two-Column Hero Composition */}
        <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-start gap-6 sm:justify-center lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* LEFT / TOP: Identity, Headline, CTAs & Scrolled Reveal Statement */}
          <div className="relative z-20 lg:col-span-6">
            <div ref={eyebrowRef} className="mb-3 flex items-center gap-3 sm:mb-4">
              <MonogramUF size={26} animateOnMount={false} className="shrink-0 text-white lg:hidden" />
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#C8C4BC] sm:text-xs">
                <span className="font-medium text-white">{IDENTITY.name}</span>
                <span aria-hidden="true" className="text-[#D91E18]">/</span>
                <span>{IDENTITY.role}</span>
                <span aria-hidden="true" className="hidden text-[#D91E18] sm:inline">/</span>
                <span className="hidden sm:inline">{IDENTITY.location}</span>
              </div>
            </div>

            {/* Phase 1 Dominant Headline — scrolls upward & fades out */}
            <div ref={headlineBlockRef} className="will-change-transform">
              <h1 className="heading-balance font-display text-[clamp(1.75rem,4.1vw,4.1rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                {IDENTITY.headline}
              </h1>

              <p className="mt-3 max-w-[54ch] text-[13.5px] leading-[1.58] text-[#D8D4CC] sm:mt-4 sm:text-[15px] xl:text-base">
                {IDENTITY.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4">
                <button
                  type="button"
                  onClick={handleJumpProjects}
                  className="inline-flex cursor-pointer items-center gap-2.5 bg-[#D91E18] px-5 py-2.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#B81611] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDown size={15} color="currentColor" variant="Linear" />
                </button>

                <a
                  href={IDENTITY.resumeUrl}
                  download="Umar_Fadahunsi_Resume.pdf"
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#171716]/85 px-5 py-2.5 text-xs font-medium text-white transition-colors duration-200 hover:border-[#D91E18] hover:bg-[#1E1E1C] sm:py-3 sm:text-sm"
                >
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Phase 3–4 Revealed Statement — scrolls up into exact headline slot */}
            {!reduced && (
              <div
                ref={revealStatementRef}
                aria-live="polite"
                className="pointer-events-none absolute inset-x-0 top-8 opacity-0 will-change-transform sm:top-9"
              >
                <p className="mb-2 font-mono text-[11px] tabular-nums text-[#D91E18] sm:text-xs">
                  {HERO_METAPHOR.title}
                </p>
                <h2 className="heading-balance font-serif text-[clamp(1.5rem,3.1vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white">
                  Structure becomes experience when every layer is built with intent.
                </h2>
                <p className="mt-3 max-w-[50ch] text-[13px] leading-relaxed text-[#D8D4CC] sm:mt-4 sm:text-[15px]">
                  {HERO_METAPHOR.rationale}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT / MIDDLE: Signature 3D Isometric Layered Architectural Datum */}
          <div className="hero-perspective relative z-10 flex h-[225px] items-center justify-center sm:h-[310px] lg:col-span-6 lg:h-[400px] xl:h-[470px]">
            <div
              ref={axisLineRef}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
                reduced ? 'opacity-40' : 'opacity-0'
              }`}
            >
              <svg
                viewBox="0 0 360 440"
                className="h-[240px] w-[195px] sm:h-[330px] sm:w-[270px] lg:h-[410px] lg:w-[340px] xl:h-[470px] xl:w-[390px]"
              >
                <line x1="66" y1="30" x2="66" y2="410" stroke="#F4F1EA" strokeOpacity="0.28" strokeDasharray="3 5" />
                <line x1="294" y1="30" x2="294" y2="410" stroke="#F4F1EA" strokeOpacity="0.28" strokeDasharray="3 5" />
                <line x1="180" y1="12" x2="180" y2="428" stroke="#D91E18" strokeOpacity="0.72" strokeDasharray="4 6" />
                <circle cx="180" cy="18" r="3.5" fill="#D91E18" />
                <circle cx="180" cy="422" r="3.5" fill="#F4F1EA" fillOpacity="0.6" />
              </svg>
            </div>

            <div
              ref={assemblyRef}
              aria-label="Interactive architectural layer diagram representing frontend, interaction, system logic, and infrastructure"
              className="hero-preserve-3d relative h-[154px] w-[154px] will-change-transform sm:h-[225px] sm:w-[225px] lg:h-[270px] lg:w-[270px] xl:h-[320px] xl:w-[320px]"
              style={{
                transform: 'rotateX(54deg) rotateZ(-34deg)',
              }}
            >
              {/* LAYER 04: Infrastructure & Data Plinth */}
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
                <svg viewBox="0 0 300 300" className="h-full w-full p-4 sm:p-5" aria-hidden="true">
                  <rect x="8" y="8" width="284" height="284" fill="none" stroke="#F4F1EA" strokeOpacity="0.14" strokeWidth="1" />
                  <path d="M8 70H292M8 140H292M8 210H292M70 8V292M150 8V292M230 8V292" stroke="#F4F1EA" strokeOpacity="0.06" strokeWidth="1" />
                  <rect x="18" y="232" width="44" height="44" fill="#1C1C1A" stroke="#F4F1EA" strokeOpacity="0.2" />
                  <rect x="238" y="24" width="44" height="44" fill="#1C1C1A" stroke="#D91E18" strokeOpacity="0.6" />
                </svg>
                <span className="absolute bottom-2 left-3 font-mono text-[8px] tracking-wider text-[#B8B4AC] sm:bottom-2.5 sm:left-3.5 sm:text-[10px]">
                  04 · Infrastructure
                </span>
              </div>

              {/* LAYER 03: System Logic & Bus Traces */}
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
                  <path d="M36 60H120V116H210V172H264" fill="none" stroke="#F4F1EA" strokeOpacity="0.45" strokeWidth="1.5" />
                  <path d="M36 196H104V146H172V74H264" fill="none" stroke="#D91E18" strokeOpacity="0.88" strokeWidth="1.8" />
                  <path d="M84 260V212H232V112" fill="none" stroke="#F4F1EA" strokeOpacity="0.26" strokeWidth="1.2" />
                  <rect x="114" y="110" width="12" height="12" fill="#D91E18" />
                  <rect x="166" y="68" width="12" height="12" fill="#F4F1EA" />
                  <rect x="204" y="166" width="12" height="12" fill="#111111" stroke="#F4F1EA" strokeWidth="1.5" />
                  <path d="M52 24C52.3 27 54.5 29.2 57.5 29.5C54.5 29.8 52.3 32 52 35C51.7 32 49.5 29.8 46.5 29.5C49.5 29.2 51.7 27 52 24Z" fill="#F4F1EA" fillOpacity="0.55" />
                  <path d="M248 232C248.3 235 250.5 237.2 253.5 237.5C250.5 237.8 248.3 240 248 243C247.7 240 245.5 237.8 242.5 237.5C245.5 237.2 247.7 235 248 232Z" fill="#D91E18" fillOpacity="0.9" />
                  <rect x="200" y="212" width="64" height="52" fill="#111111" stroke="#F4F1EA" strokeOpacity="0.2" strokeWidth="1" />
                </svg>
                <span className="absolute bottom-2 left-3 font-mono text-[8px] tracking-wider text-[#F4F1EA]/85 sm:bottom-2.5 sm:left-3.5 sm:text-[10px]">
                  03 · Systems &amp; Logic
                </span>
              </div>

              {/* LAYER 02: Interaction & Motion Frame */}
              <div
                ref={layerRedRef}
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(18px, -12px, 34px)'
                    : 'translate3d(0, 0, 24px)',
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
                  <path d="M12 12H230V56H288V244H244V288H12V12Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1" />
                  <path d="M24 30H40M32 22V38" stroke="#FFFFFF" strokeWidth="1.2" />
                  <path d="M258 258H274M266 250V266" stroke="#FFFFFF" strokeWidth="1.2" />
                  <rect x="242" y="0" width="24" height="24" fill="#FFFFFF" fillOpacity="0.9" />
                  <rect x="266" y="20" width="16" height="16" fill="#111111" />
                </svg>
                <span className="absolute bottom-2 left-3 font-mono text-[8px] font-medium tracking-wider text-white sm:bottom-2.5 sm:left-3.5 sm:text-[10px]">
                  02 · Interaction Frame
                </span>
              </div>

              {/* LAYER 01: Editorial Experience Surface */}
              <div
                ref={layerPaperRef}
                className="absolute inset-0 border border-[#141413]/20 bg-[#F4F1EA] shadow-[0_24px_48px_rgba(0,0,0,0.42)] will-change-transform"
                style={{
                  transform: reduced
                    ? 'translate3d(-18px, -32px, 72px)'
                    : 'translate3d(0, 0, 44px)',
                }}
              >
                <div className="flex h-full flex-col justify-between p-3 text-[#141413] sm:p-5">
                  <div className="flex items-start justify-between border-b border-[#141413]/15 pb-2">
                    <div>
                      <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-[#57544F] sm:text-[9px]">
                        Monograph
                      </p>
                      <p className="font-display text-[11px] font-bold tracking-tight text-[#141413] sm:text-sm">
                        UF / 01
                      </p>
                    </div>
                    <div className="h-3.5 w-3.5 bg-[#D91E18] sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>

                  <div className="grid flex-1 grid-cols-6 gap-1 py-2.5 sm:gap-2 sm:py-4" aria-hidden="true">
                    <div className="col-span-4 bg-[#141413]" />
                    <div className="col-span-2 border border-[#141413]/20 bg-[#FAF8F4]" />
                    <div className="col-span-2 border border-[#141413]/15 bg-[#D91E18]" />
                    <div className="col-span-4 flex flex-col justify-center gap-1 border border-[#141413]/15 bg-white px-1.5 sm:gap-1.5 sm:px-2">
                      <span className="h-1 w-4/5 bg-[#141413] sm:h-1.5" />
                      <span className="h-0.5 w-3/5 bg-[#57544F]/50 sm:h-1" />
                      <span className="h-0.5 w-2/5 bg-[#D91E18] sm:h-1" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#141413]/15 pt-1.5 font-mono text-[7px] text-[#57544F] sm:pt-2 sm:text-[9px]">
                    <span>01 · Experience</span>
                    <span className="tabular-nums text-[#141413]">1:1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Phase Progress Line (no table) */}
        {!reduced && (
          <div
            ref={bottomDockRef}
            className="pointer-events-none mx-auto flex w-full max-w-[1320px] items-end justify-between gap-4 border-t border-white/12 pt-3"
          >
            <div className="flex max-w-lg flex-1 flex-col gap-1.5">
              <div className="flex items-baseline gap-2.5 text-[11px] sm:gap-3 sm:text-xs">
                <span className="shrink-0 font-mono font-medium tabular-nums text-[#D91E18]">
                  Phase {currentPhase.number}
                </span>
                <span className="shrink-0 font-medium text-white">{currentPhase.label}</span>
                <span className="hidden truncate text-[#B8B4AC] sm:inline">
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
              className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] text-[#B8B4AC] sm:gap-2 sm:text-[11px]"
            >
              <span>Scroll to explore</span>
              <ArrowDown size={13} color="currentColor" variant="Linear" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
