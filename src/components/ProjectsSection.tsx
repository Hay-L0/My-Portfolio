import { useEffect, useRef, useState } from 'react';
import { createTimeline } from 'animejs';
import { ArrowRight, Layer } from 'iconsax-reactjs';
import { PROJECTS, type ProjectEntry } from '../data/portfolio';
import { attachScrollScrub, prefersReducedMotion, registerSectionReveals } from '../utils/motion';
import { CaseStudyModal } from './CaseStudyModal';

interface ProjectsSectionProps {
  externalProjectId?: string | null;
  onClearExternalProject?: () => void;
}

type FilterMode = 'all' | 'in-development' | 'completed';

export function ProjectsSection({
  externalProjectId,
  onClearExternalProject,
}: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const marqueeWrapRef = useRef<HTMLDivElement | null>(null);
  const featuredSpreadRef = useRef<HTMLElement | null>(null);
  const pipelineRailRef = useRef<HTMLDivElement | null>(null);
  const pipelineNodesRef = useRef<HTMLDivElement | null>(null);
  const cornerTLRef = useRef<HTMLSpanElement | null>(null);
  const cornerTRRef = useRef<HTMLSpanElement | null>(null);
  const cornerBLRef = useRef<HTMLSpanElement | null>(null);
  const cornerBRRef = useRef<HTMLSpanElement | null>(null);

  // Horizontal Exhibition Deck refs
  const deckTrackRef = useRef<HTMLDivElement | null>(null);
  const deckViewportRef = useRef<HTMLDivElement | null>(null);
  const deckStripRef = useRef<HTMLDivElement | null>(null);
  const deckProgressRef = useRef<HTMLDivElement | null>(null);

  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [activeDeckIdx, setActiveDeckIdx] = useState(0);
  const [isDeckMode, setIsDeckMode] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mqWide = window.matchMedia('(min-width: 768px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsDeckMode(mqWide.matches);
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

  useEffect(() => {
    return registerSectionReveals(sectionRef.current);
  }, []);

  useEffect(() => {
    if (!externalProjectId) return;
    const match = PROJECTS.find((p) => p.id === externalProjectId);
    if (match) {
      setSelectedProject(match);
    }
    onClearExternalProject?.();
  }, [externalProjectId, onClearExternalProject]);

  // Scroll-velocity reactive skew on the Editorial Marquee Divider Ribbon
  useEffect(() => {
    if (reduced || prefersReducedMotion() || !marqueeWrapRef.current) return;
    const el = marqueeWrapRef.current;
    let lastScrollY = window.scrollY;
    let currentSkew = 0;
    let targetSkew = 0;
    let rafId = 0;

    const tick = () => {
      targetSkew *= 0.88;
      currentSkew += (targetSkew - currentSkew) * 0.22;
      el.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
      if (Math.abs(currentSkew) > 0.05 || Math.abs(targetSkew) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        el.style.transform = 'skewX(0deg)';
        rafId = 0;
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      const velocity = y - lastScrollY;
      lastScrollY = y;
      targetSkew = Math.max(-10, Math.min(10, velocity * -0.18));
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  const inDevCount = PROJECTS.filter((p) => p.status === 'In Development').length;
  const completedCount = PROJECTS.filter((p) => p.status === 'Completed').length;

  const filtered = PROJECTS.filter((p) => {
    if (filter === 'in-development') return p.status === 'In Development';
    if (filter === 'completed') return p.status === 'Completed';
    return true;
  });

  const featured = filtered[0];
  const secondary = filtered.slice(1);
  const useHorizontalDeck = isDeckMode && !reduced && filter === 'all' && secondary.length >= 3;

  // Scroll-scrubbed registration aperture + System Flow signal illumination
  useEffect(() => {
    if (reduced || prefersReducedMotion() || !featuredSpreadRef.current) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    const tlCorner = cornerTLRef.current;
    const trCorner = cornerTRRef.current;
    const blCorner = cornerBLRef.current;
    const brCorner = cornerBRRef.current;

    if (tlCorner) {
      tl.add(tlCorner, { translateX: [22, 0], translateY: [22, 0], opacity: [0.3, 1], duration: 500 }, 0);
    }
    if (trCorner) {
      tl.add(trCorner, { translateX: [-22, 0], translateY: [22, 0], opacity: [0.3, 1], duration: 500 }, 0);
    }
    if (blCorner) {
      tl.add(blCorner, { translateX: [22, 0], translateY: [-22, 0], opacity: [0.3, 1], duration: 500 }, 0);
    }
    if (brCorner) {
      tl.add(brCorner, { translateX: [-22, 0], translateY: [-22, 0], opacity: [0.3, 1], duration: 500 }, 0);
    }

    if (pipelineRailRef.current) {
      tl.add(pipelineRailRef.current, { scaleX: [0.04, 1], duration: 920 }, 60);
    }

    const nodeEls = pipelineNodesRef.current
      ? Array.from(pipelineNodesRef.current.querySelectorAll<HTMLElement>('[data-flow-node]'))
      : [];

    nodeEls.forEach((node, idx) => {
      const start = 80 + idx * (740 / Math.max(1, nodeEls.length));
      tl.add(
        node,
        {
          opacity: [0.42, 1],
          translateY: [10, 0],
          scale: [0.92, 1],
          borderColor: ['rgba(255,255,255,0.12)', 'rgba(217,30,24,0.85)'],
          duration: 240,
        },
        start
      );
    });

    return attachScrollScrub(featuredSpreadRef.current, tl, {
      startViewportRatio: 0.92,
      endViewportRatio: 0.25,
      damping: 0.16,
    });
  }, [featured?.id, reduced]);

  // Sticky Horizontal 3D Exhibition Deck for secondary projects
  useEffect(() => {
    if (!useHorizontalDeck) return;
    const trackEl = deckTrackRef.current;
    const viewportEl = deckViewportRef.current;
    const stripEl = deckStripRef.current;
    if (!trackEl || !viewportEl || !stripEl) return;

    const cardEls = Array.from(stripEl.querySelectorAll<HTMLElement>('[data-deck-card]'));
    const maxShift = () => Math.max(0, stripEl.scrollWidth - viewportEl.clientWidth + 24);

    let target = 0;
    let current = 0;
    let rafId = 0;
    let lastActive = -1;

    const applyDeck = (p: number) => {
      const shift = maxShift() * p;
      stripEl.style.transform = `translate3d(${-shift.toFixed(1)}px, 0, 0)`;

      if (deckProgressRef.current) {
        deckProgressRef.current.style.transform = `scaleX(${Math.max(0.04, p).toFixed(4)})`;
      }

      // Dynamic 3D tilt & scale push-in as each card crosses center focus
      const focusIdx = p * Math.max(1, cardEls.length - 1);
      cardEls.forEach((card, idx) => {
        const dist = idx - focusIdx; // negative = passed left, 0 = centered, positive = upcoming right
        const clamped = Math.max(-1.4, Math.min(1.4, dist));
        const rotateY = clamped * -14;
        const scale = Math.max(0.88, 1 - Math.abs(clamped) * 0.08);
        const opacity = Math.max(0.58, 1 - Math.abs(clamped) * 0.26);
        const translateY = Math.abs(clamped) * 16;
        card.style.transform = `perspective(1200px) translate3d(0, ${translateY.toFixed(1)}px, 0) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
      });

      const rounded = Math.round(focusIdx);
      if (rounded !== lastActive) {
        lastActive = rounded;
        setActiveDeckIdx(Math.min(cardEls.length - 1, Math.max(0, rounded)));
      }
    };

    const compute = () => {
      const rect = trackEl.getBoundingClientRect();
      const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const tick = () => {
      const delta = target - current;
      if (Math.abs(delta) < 0.0005) {
        current = target;
        applyDeck(current);
        rafId = 0;
        return;
      }
      current += delta * 0.14;
      applyDeck(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      target = compute();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    target = compute();
    current = target;
    applyDeck(current);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [useHorizontalDeck, secondary.length]);

  const renderCard = (project: ProjectEntry, isDeck: boolean) => (
    <article
      key={project.id}
      data-deck-card={isDeck ? 'true' : undefined}
      data-reveal={isDeck ? undefined : 'push'}
      className={`group flex flex-col justify-between border border-white/15 bg-[#141413]/92 transition-colors duration-200 hover:border-[#D91E18] ${
        isDeck ? 'w-[min(80vw,540px)] shrink-0 will-change-transform' : ''
      }`}
    >
      <div>
        <button
          type="button"
          onClick={() => setSelectedProject(project)}
          className={`relative block w-full cursor-pointer overflow-hidden border-b border-white/12 bg-[#171716] text-left ${
            isDeck ? 'aspect-[16/10]' : 'aspect-[16/10]'
          }`}
          aria-label={`Open case study: ${project.title}`}
        >
          <img
            data-reveal={isDeck ? undefined : 'zoom'}
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"
          />
          <span className="absolute bottom-3 left-3 font-mono text-[11px] tabular-nums text-white">
            Fig. {project.index}
          </span>
          <span className="absolute right-3 top-3 bg-[#111111]/88 px-2.5 py-0.5 font-mono text-[10px] text-[#F4F1EA]">
            {project.status}
          </span>
        </button>

        <div className={isDeck ? 'p-6 sm:p-7' : 'p-5 sm:p-6'}>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8B4AC]">
            <span className="font-mono tabular-nums text-[#D91E18]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.discipline}</span>
          </div>

          <h3
            className={`mt-2 font-display font-bold tracking-tight text-white ${
              isDeck ? 'text-2xl sm:text-[26px]' : 'text-xl'
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-[1.6] text-[#C8C4BC]">{project.subtitle}</p>

          {project.architectureSteps && (
            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] leading-relaxed text-[#B8B4AC]">
              {project.architectureSteps.slice(0, 4).join(' → ')}
            </p>
          )}

          <p className="mt-2.5 text-xs text-[#8A867E]">
            {project.stack.slice(0, 5).join(' · ')}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
        <button
          type="button"
          onClick={() => setSelectedProject(project)}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-white transition-colors hover:text-[#D91E18]"
        >
          <span>Open Case Study</span>
          <ArrowRight size={14} color="currentColor" variant="Linear" />
        </button>
        <Layer size={15} color="#8A867E" variant="Linear" aria-hidden="true" />
      </div>
    </article>
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative z-10 border-t border-white/12 bg-[#111111]/72 pt-16 sm:pt-20 lg:pr-16"
    >
      {/* Scroll-Velocity Skewing Editorial Marquee Divider Ribbon */}
      <div
        ref={marqueeWrapRef}
        aria-hidden="true"
        className="mb-12 overflow-hidden border-y border-white/12 bg-[#171716]/90 py-3 will-change-transform"
      >
        <div className="animate-editorial-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-[#D8D4CC]">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>Selected Work</span>
              <span className="text-[#D91E18]">+</span>
              <span>Coachify</span>
              <span className="text-[#D91E18]">+</span>
              <span>The 5th Avenue</span>
              <span className="text-[#D91E18]">+</span>
              <span>Spring Boot REST</span>
              <span className="text-[#D91E18]">+</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
        {/* Section Heading & Functional Filter Controls */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 border-b border-white/14 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-[#D91E18]">
              02 · Project Index
            </p>
            <h2
              id="projects-heading"
              className="heading-balance mt-2.5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white"
            >
              Selected engineering work and active product builds
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.6] text-[#C8C4BC]">
              Every project includes its verified scope, technology stack, system flow diagram, and honest development status.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="flex shrink-0 items-center border border-white/15 bg-[#171716] p-1"
          >
            {(
              [
                { id: 'all', label: `All (${PROJECTS.length})` },
                { id: 'in-development', label: `In Dev (${inDevCount})` },
                { id: 'completed', label: `Completed (${completedCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-[#D91E18] text-white'
                      : 'text-[#B8B4AC] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 1: Lead Featured Project Spread with Inline Architecture Flow */}
        {featured && (
          <article
            ref={featuredSpreadRef}
            data-reveal
            className="mt-10 grid grid-cols-1 items-stretch gap-8 border-b border-white/14 pb-12 lg:grid-cols-12 lg:gap-10"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(featured)}
              className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden border border-white/15 bg-[#171716] text-left lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
              aria-label={`Open case study: ${featured.title}`}
            >
              <img
                data-reveal="zoom"
                src={featured.image}
                alt={featured.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover will-change-transform"
              />
              {/* Scroll-locked Drafting Registration Aperture Brackets */}
              <span
                ref={cornerTLRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-3.5 h-6 w-6 border-l-2 border-t-2 border-[#D91E18] will-change-transform"
              />
              <span
                ref={cornerTRRef}
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-3.5 h-6 w-6 border-r-2 border-t-2 border-[#D91E18] will-change-transform"
              />
              <span
                ref={cornerBLRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-11 left-3.5 h-6 w-6 border-b-2 border-l-2 border-[#F4F1EA]/85 will-change-transform"
              />
              <span
                ref={cornerBRRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-11 right-3.5 h-6 w-6 border-b-2 border-r-2 border-[#F4F1EA]/85 will-change-transform"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="font-mono tabular-nums">Fig. {featured.index}</span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  Inspect Case Study
                  <ArrowRight size={14} color="currentColor" variant="Linear" />
                </span>
              </div>
            </button>

            <div
              data-reveal="right"
              className="flex flex-col justify-between border border-white/12 bg-[#141413]/75 p-6 lg:col-span-5 lg:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8B4AC]">
                  <span className="font-mono tabular-nums text-[#D91E18]">{featured.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white">{featured.status}</span>
                </div>

                <h3 className="heading-balance mt-3 font-display text-[clamp(1.85rem,2.6vw,2.45rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                  {featured.title}
                </h3>

                <p className="mt-2.5 font-serif text-lg leading-snug text-[#F4F1EA]">
                  {featured.subtitle}
                </p>

                <p className="mt-4 text-sm leading-[1.68] text-[#C8C4BC]">
                  {featured.overview}
                </p>

                {/* Inline Architecture Pipeline Flow — scroll-illuminated */}
                {featured.architectureSteps && (
                  <div className="mt-5 border-t border-white/12 pt-4">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                        System Flow
                      </p>
                      <span className="font-mono text-[10px] text-[#8A867E]">
                        Scroll signal
                      </span>
                    </div>
                    <div
                      ref={pipelineNodesRef}
                      className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#F4F1EA]"
                    >
                      {featured.architectureSteps.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-1.5">
                          <span
                            data-flow-node
                            className="border border-white/15 bg-[#1C1C1A] px-2 py-1 font-mono will-change-transform"
                          >
                            {step}
                          </span>
                          {i < featured.architectureSteps!.length - 1 && (
                            <span className="text-[#D91E18]" aria-hidden="true">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                    <div className="relative mt-3 h-[2px] w-full bg-white/10">
                      <div
                        ref={pipelineRailRef}
                        className="absolute inset-0 origin-left bg-[#D91E18] will-change-transform"
                        style={{ transform: 'scaleX(0.04)' }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#B8B4AC]">
                  <span className="text-white">Stack:</span> {featured.stack.join(' · ')}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featured)}
                  className="inline-flex cursor-pointer items-center gap-2.5 bg-[#F4F1EA] px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors duration-200 hover:bg-[#D91E18] hover:text-white"
                >
                  <span>Read Case Study</span>
                  <ArrowRight size={16} color="currentColor" variant="Linear" />
                </button>
                <span className="font-mono text-xs tabular-nums text-[#B8B4AC]">
                  {featured.year}
                </span>
              </div>
            </div>
          </article>
        )}
      </div>

      {/* Tier 2: Sticky 3D Horizontal Exhibition Deck on md+ (All view), Clean Grid on phone/filtered */}
      {secondary.length > 0 && useHorizontalDeck && (
        <div ref={deckTrackRef} className="relative h-[245vh] w-full">
          <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-center overflow-hidden px-6 sm:px-10 lg:px-16">
            <div className="mx-auto w-full max-w-[1320px]">
              {/* Deck Header Readout */}
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D91E18]">
                    Exhibition Reel · Scroll sideways through the index
                  </p>
                  <p className="mt-1 font-serif text-lg text-[#F4F1EA]">
                    {secondary[activeDeckIdx]?.title}
                  </p>
                </div>
                <span className="font-mono text-sm font-medium tabular-nums text-white">
                  {secondary[activeDeckIdx]?.index ?? '02'} / 0{PROJECTS.length}
                </span>
              </div>

              {/* Horizontal Glide Viewport */}
              <div ref={deckViewportRef} className="w-full overflow-visible py-4">
                <div
                  ref={deckStripRef}
                  className="flex w-max items-stretch gap-8 will-change-transform lg:gap-10"
                >
                  {secondary.map((project) => renderCard(project, true))}
                </div>
              </div>

              {/* Bottom Progress Track */}
              <div className="mt-6 flex items-center gap-4">
                <span className="font-mono text-[10px] tabular-nums text-[#B8B4AC]">02</span>
                <div className="relative h-[2px] flex-1 bg-white/12">
                  <div
                    ref={deckProgressRef}
                    className="absolute inset-0 origin-left bg-[#D91E18] will-change-transform"
                    style={{ transform: 'scaleX(0.04)' }}
                  />
                </div>
                <span className="font-mono text-[10px] tabular-nums text-[#B8B4AC]">
                  0{PROJECTS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {secondary.length > 0 && !useHorizontalDeck && (
        <div className="mx-auto max-w-[1320px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16">
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondary.map((project) => renderCard(project, false))}
          </div>
        </div>
      )}

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
