import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import {
  CloseSquare,
  Code1,
  ExportSquare,
  InfoCircle,
  TickCircle,
} from 'iconsax-reactjs';
import type { ProjectEntry } from '../data/portfolio';
import { EDITORIAL_EASE, prefersReducedMotion } from '../utils/motion';

interface CaseStudyModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    if (!prefersReducedMotion() && backdropRef.current && panelRef.current) {
      animate(backdropRef.current, {
        opacity: [0, 1],
        duration: 240,
        ease: EDITORIAL_EASE,
      });
      animate(panelRef.current, {
        opacity: [0, 1],
        translateY: [28, 0],
        duration: 380,
        ease: EDITORIAL_EASE,
      });
    }

    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:p-6 lg:p-10 lg:pr-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Dimmed Backdrop */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-[#0A0A0A]/86 backdrop-blur-[2px]"
      />

      {/* Editorial Monograph Panel */}
      <article
        ref={panelRef}
        className="relative z-10 my-auto w-full max-w-[1040px] border border-[#141413]/15 bg-[#F4F1EA] text-[#141413] shadow-[0_40px_100px_rgba(0,0,0,0.65)]"
      >
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-[#D91E18]" aria-hidden="true" />

        {/* Modal Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#141413]/14 bg-[#F4F1EA]/95 px-6 py-4 backdrop-blur-sm sm:px-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57544F]">
            <span className="font-mono font-medium tabular-nums text-[#D91E18]">
              Case Study {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.discipline}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#141413]">{project.status}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 shrink-0 cursor-pointer items-center gap-2 border border-[#141413]/20 bg-transparent px-3 text-xs font-medium text-[#141413] transition-colors hover:border-[#D91E18] hover:bg-[#D91E18] hover:text-white"
          >
            <span className="hidden sm:inline">Close</span>
            <CloseSquare size={18} color="currentColor" variant="Linear" />
          </button>
        </header>

        {/* Hero Title & Plate */}
        <div className="px-6 pb-10 pt-8 sm:px-10 sm:pt-10">
          <h2
            id="case-study-title"
            className="heading-balance font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#141413]"
          >
            {project.title}
          </h2>
          <p className="mt-3 max-w-[65ch] font-serif text-lg leading-relaxed text-[#57544F] sm:text-xl">
            {project.subtitle}
          </p>

          {/* Editorial Plate Image */}
          <figure className="mt-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#141413]/12 bg-[#171716]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 font-serif text-xs italic text-[#57544F]">
              {project.figureCaption}
            </figcaption>
          </figure>

          {/* Verification Callout (Honesty First) */}
          {project.verificationNote && (
            <div className="mt-8 flex items-start gap-3 border border-[#141413]/15 bg-[#FAF8F4] px-4 py-3.5 text-xs leading-relaxed text-[#141413]">
              <InfoCircle size={18} color="#D91E18" variant="Linear" className="mt-0.5 shrink-0" />
              <p>{project.verificationNote}</p>
            </div>
          )}

          {/* Asymmetric Narrative Body */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 8 Columns: Monograph Prose */}
            <div className="space-y-8 lg:col-span-8">
              <section className="border-t border-[#141413]/14 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                  01. Overview
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#141413]">
                  {project.overview}
                </p>
              </section>

              <section className="border-t border-[#141413]/14 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                  02. Problem & Motivation
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#141413]">
                  {project.motivation}
                </p>
              </section>

              <section className="border-t border-[#141413]/14 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                  03. Personal Contribution
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#141413]">
                  {project.contribution}
                </p>
              </section>

              <section className="border-t border-[#141413]/14 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                  04. Architecture & Implementation
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#141413]">
                  {project.architecture}
                </p>
              </section>

              <section className="grid grid-cols-1 gap-8 border-t border-[#141413]/14 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                    05. Engineering Challenges
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#141413]">
                    {project.challenges}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                    06. Decisions & Trade-offs
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#141413]">
                    {project.tradeoffs}
                  </p>
                </div>
              </section>
            </div>

            {/* Right 4 Columns: Metadata & Status Ledger */}
            <aside className="space-y-8 lg:col-span-4">
              <div className="border-t border-[#141413]/14 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                  Feature Status
                </h3>
                <ul className="mt-4 divide-y divide-[#141413]/10">
                  {project.features.map((feat) => (
                    <li key={feat.label} className="flex items-start gap-2.5 py-2.5 text-sm">
                      {feat.state === 'Completed' ? (
                        <TickCircle
                          size={16}
                          color="#141413"
                          variant="Bold"
                          className="mt-0.5 shrink-0"
                        />
                      ) : (
                        <Code1
                          size={16}
                          color="#D91E18"
                          variant="Linear"
                          className="mt-0.5 shrink-0"
                        />
                      )}
                      <div>
                        <p className="leading-snug text-[#141413]">{feat.label}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#57544F]">
                          {feat.state}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#141413]/14 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                  Technology Stack
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#141413]">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <div className="border-t border-[#141413]/14 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#57544F]">
                  Links & Source
                </h3>
                <div className="mt-4 flex flex-col gap-2.5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between bg-[#141413] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#D91E18]"
                    >
                      <span>View Live Deployment</span>
                      <ExportSquare size={15} color="currentColor" variant="Linear" />
                    </a>
                  ) : (
                    <div className="border border-[#141413]/14 px-4 py-2.5 text-xs text-[#57544F]">
                      Live URL not yet configured
                    </div>
                  )}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between border border-[#141413]/25 px-4 py-2.5 text-xs font-medium text-[#141413] transition-colors hover:border-[#D91E18] hover:text-[#D91E18]"
                    >
                      <span>Inspect Repository</span>
                      <ExportSquare size={15} color="currentColor" variant="Linear" />
                    </a>
                  ) : (
                    <div className="border border-[#141413]/14 px-4 py-2.5 text-xs text-[#57544F]">
                      Repository URL pending verification
                    </div>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
