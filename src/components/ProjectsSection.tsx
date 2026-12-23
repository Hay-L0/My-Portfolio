import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import {
  ArrowLeft2,
  ArrowRight,
  ArrowRight2,
  Element3,
  Layer,
  SliderHorizontal,
} from 'iconsax-reactjs';
import { PROJECTS, type ProjectEntry } from '../data/portfolio';
import { EDITORIAL_EASE, prefersReducedMotion, registerSectionReveals } from '../utils/motion';
import { CaseStudyModal } from './CaseStudyModal';

interface ProjectsSectionProps {
  externalProjectId?: string | null;
  onClearExternalProject?: () => void;
}

type FilterMode = 'all' | 'in-development' | 'completed';
type ViewMode = 'deck' | 'grid';

/**
 * ProjectsSection — Interactive 3D Fanned Card Deck & Index Grid
 *
 * Uses Anime.js v5 physics to present projects as a physical fanned deck:
 * - Click any fanned card, drag/swipe left-right, press arrow keys, or use
 *   Prev/Next controls to snap that project forward with 3D spring motion.
 * - Hovering tilts the active front card in live 3D perspective.
 * - Synchronized inspector panel animates title, scope & System Flow signal.
 */
export function ProjectsSection({
  externalProjectId,
  onClearExternalProject,
}: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const marqueeWrapRef = useRef<HTMLDivElement | null>(null);
  const deckStageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const infoPanelRef = useRef<HTMLDivElement | null>(null);
  const flowStripRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<number | null>(null);

  const [filter, setFilter] = useState<FilterMode>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('deck');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return registerSectionReveals(sectionRef.current);
  }, [viewMode, filter]);

  useEffect(() => {
    if (!externalProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === externalProjectId);
    const match = idx >= 0 ? PROJECTS[idx] : undefined;
    if (match) {
      setFilter('all');
      setActiveIndex(idx);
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

  // Clamp activeIndex cleanly whenever filter list changes
  const safeIndex = filtered.length > 0 ? activeIndex % filtered.length : 0;
  const activeProject = filtered[safeIndex] ?? filtered[0];

  const handleFilterChange = (next: FilterMode) => {
    setFilter(next);
    setActiveIndex(0);
  };

  const goNext = useCallback(() => {
    if (filtered.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % filtered.length);
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    if (filtered.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  }, [filtered.length]);

  // Animate 3D fanned card positions via Anime.js v5 whenever active card changes
  useEffect(() => {
    if (viewMode !== 'deck' || filtered.length === 0) return;
    const isNarrow = typeof window !== 'undefined' && window.innerWidth < 640;

    filtered.forEach((project, idx) => {
      const el = cardRefs.current[project.id];
      if (!el) return;

      // Signed circular offset relative to safeIndex so the fan wraps cleanly
      let offset = idx - safeIndex;
      const half = filtered.length / 2;
      if (offset > half) offset -= filtered.length;
      if (offset < -half) offset += filtered.length;

      const absOffset = Math.abs(offset);
      const isFront = offset === 0;

      const tx = isFront ? 0 : offset * (isNarrow ? 34 : 62);
      const ty = isFront ? 0 : absOffset * (isNarrow ? 14 : 20);
      const rotZ = isFront ? 0 : offset * (isNarrow ? 4 : 6.5);
      const rotY = isFront ? 0 : offset * -10;
      const scale = isFront ? 1 : Math.max(0.76, 1 - absOffset * 0.11);
      const opacity = isFront ? 1 : Math.max(0.32, 1 - absOffset * 0.28);
      const zIndex = 40 - absOffset * 10;

      el.style.zIndex = `${zIndex}`;

      if (reduced || prefersReducedMotion()) {
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateZ(${rotZ}deg) scale(${scale})`;
        el.style.opacity = `${opacity}`;
        return;
      }

      animate(el, {
        translateX: tx,
        translateY: ty,
        rotateZ: rotZ,
        rotateY: rotY,
        rotateX: 0,
        scale,
        opacity,
        duration: 620,
        ease: EDITORIAL_EASE,
      });
    });

    // Synchronized slot-in animation on right-side inspector & System Flow nodes
    if (!reduced && !prefersReducedMotion()) {
      if (infoPanelRef.current) {
        const items = infoPanelRef.current.querySelectorAll('[data-info-stagger]');
        animate(items, {
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 460,
          delay: stagger(45),
          ease: EDITORIAL_EASE,
        });
      }

      if (flowStripRef.current) {
        const nodes = flowStripRef.current.querySelectorAll('[data-flow-chip]');
        animate(nodes, {
          opacity: [0.2, 1],
          scale: [0.85, 1.06, 1],
          translateX: [-12, 0],
          borderColor: ['rgba(255,255,255,0.12)', 'rgba(217,30,24,0.85)', 'rgba(255,255,255,0.22)'],
          duration: 520,
          delay: stagger(65, { start: 120 }),
          ease: EDITORIAL_EASE,
        });
      }
    }
  }, [safeIndex, viewMode, filter, filtered, reduced]);

  // Interactive 3D tilt on active front card when hovering
  const handleActivePointerMove = (e: React.PointerEvent<HTMLButtonElement>, projectId: string) => {
    if (reduced || viewMode !== 'deck' || projectId !== activeProject?.id) return;
    if (dragStartRef.current !== null) return;
    const el = cardRefs.current[projectId];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    animate(el, {
      rotateY: nx * 14,
      rotateX: ny * -12,
      duration: 240,
      ease: 'outQuad',
    });
  };

  const handleActivePointerLeave = (projectId: string) => {
    if (reduced || viewMode !== 'deck' || projectId !== activeProject?.id) return;
    const el = cardRefs.current[projectId];
    if (!el) return;
    animate(el, {
      rotateY: 0,
      rotateX: 0,
      duration: 480,
      ease: EDITORIAL_EASE,
    });
  };

  // Drag / swipe detection to flip deck left or right
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    const dx = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative z-10 border-t border-white/12 bg-[#111111]/72 py-16 sm:py-20 lg:pr-16"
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
        {/* Header + Filter Tabs + Deck / Grid View Toggle */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 border-b border-white/14 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs tabular-nums text-[#D91E18]">
              02 · Project Index
            </p>
            <h2
              id="projects-heading"
              className="heading-balance mt-2.5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white"
            >
              Selected work &amp; active builds
            </h2>
            <p className="mt-2.5 max-w-[46ch] text-[15px] leading-[1.6] text-[#C8C4BC]">
              {viewMode === 'deck'
                ? 'Click, drag, or use arrows to flip through the deck.'
                : 'Verified scope, system flow, and honest build status.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by status"
              className="flex shrink-0 items-center border border-white/15 bg-[#171716] p-1"
            >
              {(
                [
                  { id: 'all', label: `All (${PROJECTS.length})` },
                  { id: 'in-development', label: `In Dev (${inDevCount})` },
                  { id: 'completed', label: `Done (${completedCount})` },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`cursor-pointer whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors duration-200 ${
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

            {/* Deck / Grid Mode Toggle */}
            <div
              aria-label="Choose project presentation layout"
              className="flex items-center border border-white/15 bg-[#171716] p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'deck'}
                onClick={() => setViewMode('deck')}
                className={`inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors ${
                  viewMode === 'deck'
                    ? 'bg-[#F4F1EA] text-[#141413]'
                    : 'text-[#B8B4AC] hover:text-white'
                }`}
              >
                <SliderHorizontal size={14} color="currentColor" variant="Linear" />
                <span>Deck</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#F4F1EA] text-[#141413]'
                    : 'text-[#B8B4AC] hover:text-white'
                }`}
              >
                <Element3 size={14} color="currentColor" variant="Linear" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* MODE 1: Interactive 3D Fanned Card Deck + Live Inspector */}
        {viewMode === 'deck' && activeProject && (
          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: 3D Draggable / Clickable Fanned Card Stage */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div
                ref={deckStageRef}
                tabIndex={0}
                onKeyDown={handleDeckKeyDown}
                onPointerDown={handleStagePointerDown}
                onPointerUp={handleStagePointerUp}
                style={{ perspective: '1400px' }}
                aria-label="Interactive project card deck. Use left and right arrow keys or drag to switch projects."
                className="relative flex h-[320px] w-full items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] sm:h-[400px] lg:h-[440px]"
              >
                {filtered.map((project, idx) => {
                  const isFront = idx === safeIndex;
                  return (
                    <button
                      key={project.id}
                      ref={(el) => {
                        cardRefs.current[project.id] = el;
                      }}
                      type="button"
                      onClick={() => {
                        if (isFront) {
                          setSelectedProject(project);
                        } else {
                          setActiveIndex(idx);
                        }
                      }}
                      onPointerMove={(e) => handleActivePointerMove(e, project.id)}
                      onPointerLeave={() => handleActivePointerLeave(project.id)}
                      aria-label={
                        isFront
                          ? `Open case study for ${project.title}`
                          : `Bring ${project.title} to front`
                      }
                      className={`absolute aspect-[16/10.5] w-[82%] max-w-[540px] cursor-pointer overflow-hidden border bg-[#171716] text-left shadow-[0_28px_60px_rgba(0,0,0,0.68)] will-change-transform sm:w-[76%] ${
                        isFront ? 'border-[#D91E18]' : 'border-white/20'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#111111]/88 via-[#111111]/15 to-transparent"
                      />
                      {/* Top Status & Index */}
                      <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                        <span className="bg-[#D91E18] px-2 py-0.5 font-mono text-[10px] font-medium tabular-nums text-white">
                          {project.index}
                        </span>
                        <span className="bg-[#111111]/88 px-2 py-0.5 font-mono text-[10px] text-[#F4F1EA]">
                          {project.status}
                        </span>
                      </div>
                      {/* Bottom Title Stamp */}
                      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] text-[#D8D4CC]">
                            {project.discipline}
                          </p>
                          <p className="mt-0.5 font-display text-lg font-bold leading-tight text-white sm:text-xl">
                            {project.title}
                          </p>
                        </div>
                        {isFront && (
                          <span className="hidden shrink-0 items-center gap-1 bg-[#F4F1EA] px-2.5 py-1 text-[11px] font-medium text-[#141413] sm:inline-flex">
                            Open
                            <ArrowRight size={13} color="currentColor" variant="Linear" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Deck Controls: Prev / Dots / Next */}
              <div className="flex items-center justify-between gap-4 border-t border-white/12 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={filtered.length <= 1}
                    aria-label="Previous project"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 bg-[#171716] text-white transition-colors hover:border-[#D91E18] hover:bg-[#D91E18] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft2 size={18} color="currentColor" variant="Linear" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={filtered.length <= 1}
                    aria-label="Next project"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 bg-[#171716] text-white transition-colors hover:border-[#D91E18] hover:bg-[#D91E18] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowRight2 size={18} color="currentColor" variant="Linear" />
                  </button>
                </div>

                {/* Clickable Project Index Selector */}
                <div className="flex items-center gap-2">
                  {filtered.map((p, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Jump to ${p.title}`}
                        className={`cursor-pointer font-mono text-xs tabular-nums transition-all ${
                          active
                            ? 'bg-[#D91E18] px-2.5 py-1 text-white'
                            : 'px-2 py-1 text-[#8A867E] hover:text-white'
                        }`}
                      >
                        {p.index}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-xs tabular-nums text-[#B8B4AC]">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filtered.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* RIGHT: Synchronized Live Project Inspector */}
            <div
              ref={infoPanelRef}
              className="flex flex-col justify-between border border-white/15 bg-[#141413]/88 p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <div
                  data-info-stagger
                  className="flex flex-wrap items-center gap-2 text-xs text-[#B8B4AC]"
                >
                  <span className="font-mono tabular-nums text-[#D91E18]">
                    {activeProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white">{activeProject.status}</span>
                </div>

                <h3
                  data-info-stagger
                  className="heading-balance mt-3 font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white"
                >
                  {activeProject.title}
                </h3>

                <p
                  data-info-stagger
                  className="mt-2 font-serif text-lg leading-snug text-[#F4F1EA]"
                >
                  {activeProject.subtitle}
                </p>

                <p
                  data-info-stagger
                  className="mt-4 text-sm leading-[1.65] text-[#C8C4BC]"
                >
                  {activeProject.overview}
                </p>

                {/* Animated System Flow Pipeline */}
                {activeProject.architectureSteps && (
                  <div data-info-stagger className="mt-5 border-t border-white/12 pt-4">
                    <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                      System Flow
                    </p>
                    <div
                      ref={flowStripRef}
                      className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#F4F1EA]"
                    >
                      {activeProject.architectureSteps.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-1.5">
                          <span
                            data-flow-chip
                            className="border border-white/20 bg-[#1C1C1A] px-2 py-1 font-mono"
                          >
                            {step}
                          </span>
                          {i < activeProject.architectureSteps!.length - 1 && (
                            <span className="text-[#D91E18]" aria-hidden="true">
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  data-info-stagger
                  className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#B8B4AC]"
                >
                  <span className="text-white">Stack:</span> {activeProject.stack.join(' · ')}
                </div>
              </div>

              <div
                data-info-stagger
                className="mt-6 flex flex-wrap items-center justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="inline-flex cursor-pointer items-center gap-2.5 bg-[#D91E18] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#B81611]"
                >
                  <span>Read Case Study</span>
                  <ArrowRight size={16} color="currentColor" variant="Linear" />
                </button>
                <span className="font-mono text-xs tabular-nums text-[#B8B4AC]">
                  {activeProject.year}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: Classic Balanced Editorial Grid */}
        {viewMode === 'grid' && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <article
                key={project.id}
                data-reveal="push"
                data-reveal-delay={idx * 70}
                className="group flex flex-col justify-between border border-white/12 bg-[#141413]/85 transition-colors duration-200 hover:border-[#D91E18]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-white/12 bg-[#171716] text-left"
                    aria-label={`Open case study: ${project.title}`}
                  >
                    <img
                      data-reveal="zoom"
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover will-change-transform"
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

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8B4AC]">
                      <span className="font-mono tabular-nums text-[#D91E18]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.discipline}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-[1.6] text-[#C8C4BC]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-xs text-[#8A867E]">
                      {project.stack.slice(0, 6).join(' · ')}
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
            ))}
          </div>
        )}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
