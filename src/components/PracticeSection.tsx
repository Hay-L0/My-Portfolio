import { useEffect, useRef } from 'react';
import { createTimeline } from 'animejs';
import { Code1, CpuCharge, Data2, Hierarchy2 } from 'iconsax-reactjs';
import { PRACTICE_PILLARS } from '../data/portfolio';
import { attachScrollScrub, prefersReducedMotion, registerSectionReveals } from '../utils/motion';

const PILLAR_ICONS = [Hierarchy2, Data2, Code1, CpuCharge];

const WORKFLOW_STEPS = [
  { num: '01', title: 'Model & Contract', note: 'Define typed schemas, JSON APIs & access roles upfront.' },
  { num: '02', title: 'Component Architecture', note: 'Build responsive React / Next.js UI from shared tokens.' },
  { num: '03', title: 'Service & AI Resilience', note: 'Wire FastAPI / Spring Boot endpoints and fallback guards.' },
  { num: '04', title: 'Verify & Iterate', note: 'Test request flows, mobile parity & accessibility cleanly.' },
];

export function PracticeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const caliperRedRef = useRef<HTMLDivElement | null>(null);
  const caliperInkRef = useRef<HTMLDivElement | null>(null);
  const conduitWrapRef = useRef<HTMLDivElement | null>(null);
  const conduitLineRef = useRef<SVGLineElement | null>(null);
  const conduitHeadRef = useRef<SVGCircleElement | null>(null);
  const stepCardsRef = useRef<HTMLDivElement | null>(null);
  const stepNodesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return registerSectionReveals(sectionRef.current);
  }, []);

  // Scroll-scrubbed vernier caliper squares at top right
  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    if (caliperRedRef.current) {
      tl.add(
        caliperRedRef.current,
        {
          translateX: [0, -34],
          translateY: [0, 18],
          rotate: [0, 90],
          duration: 1000,
        },
        0
      );
    }

    if (caliperInkRef.current) {
      tl.add(
        caliperInkRef.current,
        {
          translateX: [0, 28],
          translateY: [0, -14],
          scale: [0.85, 1.2],
          duration: 1000,
        },
        0
      );
    }

    return attachScrollScrub(sectionRef.current, tl, {
      startViewportRatio: 0.95,
      endViewportRatio: 0.1,
      spanElementHeight: true,
      damping: 0.14,
    });
  }, []);

  // Scroll-drawn drafting conduit & sequential step illumination
  useEffect(() => {
    if (prefersReducedMotion() || !conduitWrapRef.current) return;
    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    if (conduitLineRef.current) {
      tl.add(
        conduitLineRef.current,
        {
          strokeDashoffset: [1000, 0],
          duration: 920,
        },
        0
      );
    }

    if (conduitHeadRef.current) {
      tl.add(
        conduitHeadRef.current,
        {
          cx: [0, 1000],
          duration: 920,
        },
        0
      );
    }

    const cards = stepCardsRef.current
      ? Array.from(stepCardsRef.current.querySelectorAll<HTMLElement>('[data-cadence-card]'))
      : [];
    const nodes = stepNodesRef.current
      ? Array.from(stepNodesRef.current.querySelectorAll<HTMLElement>('[data-cadence-node]'))
      : [];

    cards.forEach((card, idx) => {
      const start = idx * 210;
      tl.add(
        card,
        {
          translateY: [20, 0],
          scale: [0.95, 1],
          opacity: [0.45, 1],
          duration: 280,
        },
        start
      );
      if (nodes[idx]) {
        tl.add(
          nodes[idx],
          {
            scale: [0.55, 1.25, 1],
            backgroundColor: ['#D6D1C7', '#D91E18', '#D91E18'],
            duration: 220,
          },
          start + 40
        );
      }
    });

    return attachScrollScrub(conduitWrapRef.current, tl, {
      startViewportRatio: 0.9,
      endViewportRatio: 0.32,
      damping: 0.16,
    });
  }, []);

  return (
    <section
      id="practice"
      ref={sectionRef}
      aria-labelledby="practice-heading"
      className="relative z-10 overflow-x-clip border-y border-[#141413]/15 bg-[#F4F1EA] py-16 text-[#141413] sm:py-20 lg:pr-16"
    >
      {/* Scroll-responsive vernier drafting blocks */}
      <div
        ref={caliperRedRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-16 w-16 bg-[#D91E18] will-change-transform lg:right-16 lg:block"
      />
      <div
        ref={caliperInkRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-16 top-16 hidden h-8 w-8 bg-[#141413] will-change-transform lg:right-32 lg:block"
      />

      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
        <div
          data-reveal
          className="grid grid-cols-1 gap-6 border-b border-[#141413]/15 pb-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tabular-nums text-[#D91E18]">
              03 · Engineering Practice
            </p>
            <h2
              id="practice-heading"
              className="heading-balance mt-2.5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#141413]"
            >
              Systems thinking applied across interface, API, and model layers
            </h2>
          </div>

          <p className="max-w-[46ch] font-serif text-base leading-[1.6] text-[#57544F] lg:col-span-5 lg:text-lg">
            Engineering quality shows up in clarity of structure, restraint in complexity, and how predictably an interface behaves under real conditions.
          </p>
        </div>

        {/* 2x2 Editorial Matrix */}
        <div className="grid grid-cols-1 divide-y divide-[#141413]/14 md:grid-cols-2 md:divide-y-0">
          {PRACTICE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const isRightCol = idx % 2 === 1;
            const isBottomRow = idx >= 2;

            return (
              <div
                key={pillar.index}
                data-reveal="push"
                data-reveal-delay={idx * 70}
                className={`flex flex-col justify-between py-8 md:py-9 ${
                  isRightCol ? 'md:border-l md:border-[#141413]/14 md:pl-10' : 'md:pr-10'
                } ${isBottomRow ? 'md:border-t md:border-[#141413]/14' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#D91E18]">
                      {pillar.index}
                    </span>
                    <Icon size={22} color="#141413" variant="Linear" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#141413]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 max-w-[54ch] text-[15px] leading-[1.65] text-[#3B3935]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#57544F]">
                  {pillar.focusAreas.map((area, areaIdx) => (
                    <span key={area} className="inline-flex items-center gap-3">
                      <span>{area}</span>
                      {areaIdx < pillar.focusAreas.length - 1 && (
                        <span aria-hidden="true" className="text-[#D91E18]">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll-Drawn Blueprint Conduit + Delivery Cadence Strip */}
        <div ref={conduitWrapRef} className="mt-6 pt-2">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#57544F]">
            <span>Delivery Blueprint</span>
            <span className="text-[#D91E18]">01 → 04</span>
          </div>

          {/* Animated SVG Conduit Rail */}
          <div className="relative mb-3 hidden h-6 items-center lg:flex" aria-hidden="true">
            <svg viewBox="0 0 1000 20" className="h-5 w-full overflow-visible" preserveAspectRatio="none">
              <line x1="0" y1="10" x2="1000" y2="10" stroke="#141413" strokeOpacity="0.16" strokeWidth="2" />
              <line
                ref={conduitLineRef}
                x1="0"
                y1="10"
                x2="1000"
                y2="10"
                stroke="#D91E18"
                strokeWidth="2.5"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
              <circle
                ref={conduitHeadRef}
                cx="0"
                cy="10"
                r="5.5"
                fill="#D91E18"
                stroke="#F4F1EA"
                strokeWidth="2"
              />
            </svg>
            <div
              ref={stepNodesRef}
              className="pointer-events-none absolute inset-x-0 grid grid-cols-4"
            >
              {WORKFLOW_STEPS.map((step) => (
                <div key={step.num} className="flex items-center pl-5">
                  <span
                    data-cadence-node
                    className="h-3 w-3 border-2 border-[#F4F1EA] bg-[#D6D1C7] will-change-transform"
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            ref={stepCardsRef}
            className="grid grid-cols-1 gap-px border border-[#141413]/15 bg-[#141413]/15 sm:grid-cols-2 lg:grid-cols-4"
          >
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.num}
                data-cadence-card
                className="bg-[#FAF8F4] p-5 will-change-transform"
              >
                <span className="font-mono text-[11px] font-medium tabular-nums text-[#D91E18]">
                  Step {step.num}
                </span>
                <h4 className="mt-1.5 font-display text-sm font-bold text-[#141413]">
                  {step.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#57544F]">{step.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
