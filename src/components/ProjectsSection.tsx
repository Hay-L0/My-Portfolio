import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Layer } from 'iconsax-reactjs';
import { PROJECTS, type ProjectEntry } from '../data/portfolio';
import { registerSectionReveals } from '../utils/motion';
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
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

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

  const inDevCount = PROJECTS.filter((p) => p.status === 'In Development').length;
  const completedCount = PROJECTS.filter((p) => p.status === 'Completed').length;

  const filtered = PROJECTS.filter((p) => {
    if (filter === 'in-development') return p.status === 'In Development';
    if (filter === 'completed') return p.status === 'Completed';
    return true;
  });

  const featured = filtered[0];
  const secondary = filtered.slice(1);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative z-10 border-t border-white/12 bg-[#111111]/72 py-16 sm:py-20 lg:pr-16"
    >
      {/* Editorial Marquee Divider Ribbon */}
      <div
        aria-hidden="true"
        className="mb-12 overflow-hidden border-y border-white/12 bg-[#171716]/90 py-3"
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

                {/* Inline Architecture Pipeline Flow */}
                {featured.architectureSteps && (
                  <div className="mt-5 border-t border-white/12 pt-4">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                      System Flow
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#F4F1EA]">
                      {featured.architectureSteps.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-1.5">
                          <span className="border border-white/15 bg-[#1C1C1A] px-2 py-1 font-mono">
                            {step}
                          </span>
                          {i < featured.architectureSteps!.length - 1 && (
                            <span className="text-[#D91E18]" aria-hidden="true">→</span>
                          )}
                        </span>
                      ))}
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

        {/* Tier 2: Balanced 3-Column Editorial Grid (zero trailing orphan slots) */}
        {secondary.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondary.map((project, idx) => (
              <article
                key={project.id}
                data-reveal="push"
                data-reveal-delay={idx * 70}
                className="group flex flex-col justify-between border border-white/12 bg-[#141413]/80 transition-colors duration-200 hover:border-white/25"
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
                      className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 font-mono text-[11px] tabular-nums text-white">
                      Fig. {project.index}
                    </span>
                    <span className="absolute right-3 top-3 bg-[#111111]/85 px-2 py-0.5 font-mono text-[10px] text-[#F4F1EA]">
                      {project.status}
                    </span>
                  </button>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8B4AC]">
                      <span className="font-mono tabular-nums text-[#D91E18]">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.discipline}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-[1.6] text-[#C8C4BC]">
                      {project.subtitle}
                    </p>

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

                <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 sm:px-6">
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
