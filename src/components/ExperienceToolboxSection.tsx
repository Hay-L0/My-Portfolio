import { useEffect, useRef } from 'react';
import { createTimeline } from 'animejs';
import { Award, Teacher } from 'iconsax-reactjs';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_LEDGER,
  TOOLBOX_GROUPS,
} from '../data/portfolio';
import { attachScrollScrub, prefersReducedMotion, registerSectionReveals } from '../utils/motion';
import { ChapterPortal } from './ChapterPortal';
import { SkillSolarSystem } from './SkillSolarSystem';

interface ExperienceToolboxSectionProps {
  onOpenProject?: (projectId: string) => void;
}

export function ExperienceToolboxSection({ onOpenProject }: ExperienceToolboxSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const careerGridRef = useRef<HTMLDivElement | null>(null);
  const spineFillRef = useRef<HTMLDivElement | null>(null);
  const spineNodesRef = useRef<HTMLDivElement | null>(null);
  const certsListRef = useRef<HTMLUListElement | null>(null);
  const solarStageRef = useRef<HTMLDivElement | null>(null);
  const solarTiltRef = useRef<HTMLDivElement | null>(null);
  const solarRailTopRef = useRef<HTMLDivElement | null>(null);
  const solarRailBottomRef = useRef<HTMLDivElement | null>(null);
  const matrixGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return registerSectionReveals(sectionRef.current);
  }, []);

  // Scroll-scrubbed career timeline spine + stamped certifications ledger
  useEffect(() => {
    if (prefersReducedMotion() || !careerGridRef.current) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    if (spineFillRef.current) {
      tl.add(
        spineFillRef.current,
        {
          scaleY: [0.04, 1],
          duration: 940,
        },
        0
      );
    }

    const nodeEls = spineNodesRef.current
      ? Array.from(spineNodesRef.current.querySelectorAll<HTMLElement>('[data-spine-node]'))
      : [];
    const roleCards = careerGridRef.current
      ? Array.from(careerGridRef.current.querySelectorAll<HTMLElement>('[data-role-card]'))
      : [];

    roleCards.forEach((card, idx) => {
      const start = idx * 360;
      tl.add(
        card,
        {
          translateX: [-24, 0],
          scale: [0.96, 1],
          opacity: [0.5, 1],
          duration: 380,
        },
        start
      );
      if (nodeEls[idx]) {
        tl.add(
          nodeEls[idx],
          {
            scale: [0.6, 1.35, 1],
            rotate: [0, 45, 0],
            backgroundColor: ['#262624', '#D91E18', '#D91E18'],
            duration: 280,
          },
          start + 40
        );
      }
    });

    const certItems = certsListRef.current
      ? Array.from(certsListRef.current.querySelectorAll<HTMLElement>('[data-cert-row]'))
      : [];

    certItems.forEach((row, idx) => {
      const start = 180 + idx * 105;
      tl.add(
        row,
        {
          translateX: [22, 0],
          opacity: [0.35, 1],
          duration: 240,
        },
        start
      );
    });

    return attachScrollScrub(careerGridRef.current, tl, {
      startViewportRatio: 0.9,
      endViewportRatio: 0.25,
      spanElementHeight: true,
      damping: 0.16,
    });
  }, []);

  // Scroll-scrubbed 3D fold-out brochure unfold for the 5-column skills matrix
  useEffect(() => {
    if (prefersReducedMotion() || !matrixGridRef.current) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    const cols = Array.from(
      matrixGridRef.current.querySelectorAll<HTMLElement>('[data-matrix-col]')
    );
    const center = (cols.length - 1) / 2;

    cols.forEach((col, idx) => {
      const offset = idx - center; // -2, -1, 0, +1, +2
      const start = Math.abs(offset) * 140;
      tl.add(
        col,
        {
          rotateX: [42, 0],
          rotateY: [offset * -14, 0],
          translateY: [54 + Math.abs(offset) * 16, 0],
          scale: [0.88, 1],
          opacity: [0.25, 1],
          duration: 560,
        },
        start
      );
    });

    return attachScrollScrub(matrixGridRef.current, tl, {
      startViewportRatio: 0.94,
      endViewportRatio: 0.34,
      damping: 0.15,
    });
  }, []);

  // Scroll-scrubbed 3D Orbital Observatory Launch around the Skill Solar System
  useEffect(() => {
    if (prefersReducedMotion() || !solarStageRef.current) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    if (solarTiltRef.current) {
      tl.add(
        solarTiltRef.current,
        {
          rotateX: [30, 0],
          scale: [0.8, 1],
          translateY: [48, 0],
          opacity: [0.35, 1],
          duration: 860,
        },
        0
      );
    }

    if (solarRailTopRef.current) {
      tl.add(solarRailTopRef.current, { scaleX: [0.04, 1], duration: 760 }, 40);
    }
    if (solarRailBottomRef.current) {
      tl.add(solarRailBottomRef.current, { scaleX: [0.04, 1], duration: 760 }, 40);
    }

    return attachScrollScrub(solarStageRef.current, tl, {
      startViewportRatio: 0.96,
      endViewportRatio: 0.3,
      damping: 0.15,
    });
  }, []);

  return (
    <div ref={sectionRef} className="relative z-10">
      {/* EXPERIENCE & CREDENTIALS */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-b border-white/12 bg-[#111111]/76 py-16 sm:py-20 lg:pr-16"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
          <div
            data-reveal
            className="grid grid-cols-1 gap-6 border-b border-white/14 pb-8 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tabular-nums text-[#D91E18]">
                04 · Professional Experience
              </p>
              <h2
                id="experience-heading"
                className="heading-balance mt-2.5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white"
              >
                Roles, internships &amp; credentials
              </h2>
            </div>

            <p className="max-w-[40ch] text-sm leading-relaxed text-[#C8C4BC] lg:col-span-5">
              Enterprise backend services and responsive product interfaces.
            </p>
          </div>

          {/* Two-Column Split: Experience w/ Live Scroll Spine + Education & Certs Right */}
          <div ref={careerGridRef} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="relative flex gap-5 lg:col-span-7">
              {/* Vertical Scroll-Scrubbed Career Timeline Spine */}
              <div
                aria-hidden="true"
                className="relative hidden w-4 shrink-0 justify-center py-6 sm:flex"
              >
                <div className="h-full w-[2px] bg-white/12" />
                <div
                  ref={spineFillRef}
                  className="absolute inset-x-0 bottom-6 top-6 mx-auto w-[2px] origin-top bg-[#D91E18] will-change-transform"
                  style={{ transform: 'scaleY(0.04)' }}
                />
                <div
                  ref={spineNodesRef}
                  className="absolute inset-0 flex flex-col justify-between py-10"
                >
                  {EXPERIENCE_LEDGER.map((item) => (
                    <span
                      key={item.index}
                      data-spine-node
                      className="mx-auto block h-3 w-3 border-2 border-[#111111] bg-[#262624] will-change-transform"
                    />
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-6">
                {EXPERIENCE_LEDGER.map((item) => (
                  <article
                    key={item.index}
                    data-role-card
                    className="border border-white/12 bg-[#141413]/85 p-6 will-change-transform sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8B4AC]">
                      <span className="font-mono tabular-nums text-[#D91E18]">
                        Role {item.index}
                      </span>
                      <span className="font-mono tabular-nums text-[#F4F1EA]">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#F4F1EA]">
                      {item.organisation}
                    </p>
                    <p className="mt-4 text-sm leading-[1.68] text-[#D8D4CC]">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-[#B8B4AC]">
                      {item.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-baseline gap-3">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 bg-[#D91E18]"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Right Rail: Education & Stamped Certifications Ledger */}
            <aside className="flex flex-col gap-6 lg:col-span-5">
              <div
                data-reveal="right"
                className="border border-white/12 bg-[#171716]/90 p-6"
              >
                <div className="flex items-center gap-2 text-xs text-[#D91E18]">
                  <Teacher size={17} color="currentColor" variant="Linear" />
                  <span className="font-mono uppercase tracking-[0.14em]">Education</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-[#D8D4CC]">{EDUCATION.institution}</p>
              </div>

              <div className="flex-1 overflow-x-clip border border-white/12 bg-[#141413]/85 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-[#D91E18]">
                    <Award size={17} color="currentColor" variant="Linear" />
                    <span className="font-mono uppercase tracking-[0.14em]">
                      Certifications
                    </span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#B8B4AC]">
                    {CERTIFICATIONS.length} total
                  </span>
                </div>

                <ul ref={certsListRef} className="mt-4 divide-y divide-white/10">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={`${cert.issuer}-${cert.title}`}
                      data-cert-row
                      className="flex items-start justify-between gap-4 py-3 text-sm will-change-transform"
                    >
                      <p className="font-medium leading-snug text-[#F4F1EA]">
                        {cert.title}
                      </p>
                      <span className="shrink-0 text-right font-mono text-[10px] text-[#B8B4AC]">
                        {cert.issuer}
                        {cert.date ? ` · ${cert.date}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ChapterPortal
        variant="aperture"
        chapterNumber="05"
        label="Toolbox"
        fromLabel="Experience"
        coverWord={['ST', 'ACK.']}
        tagline="Twelve tools. One verified stack."
        meta="Drag · Zoom · Inspect · 28 Verified Skills"
      />

      {/* TECHNICAL TOOLBOX — INTERACTIVE SOLAR SYSTEM + OPEN COMPLETE MATRIX */}
      <section
        id="toolbox"
        aria-labelledby="toolbox-heading"
        className="border-b border-white/12 bg-[#141413]/78 py-16 sm:py-20 lg:pr-16"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
          <div
            data-reveal
            className="flex flex-col justify-between gap-6 border-b border-white/14 pb-8 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs tabular-nums text-[#D91E18]">
                05 · Technical Toolbox
              </p>
              <h2
                id="toolbox-heading"
                className="heading-balance mt-2.5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white"
              >
                Orbital skill system &amp; full verified stack
              </h2>
              <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.6] text-[#C8C4BC]">
                Drag to spin, zoom to inspect, or click any planet to jump to its project.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#B8B4AC]">
              12 orbiting · 28 verified skills
            </span>
          </div>

          {/* 3D Scroll-Launched Orbital Solar System Stage */}
          <div
            ref={solarStageRef}
            style={{ perspective: '1400px' }}
            className="relative"
          >
            <div
              ref={solarRailTopRef}
              aria-hidden="true"
              className="mb-2 h-[2px] w-full origin-left bg-[#D91E18] will-change-transform"
              style={{ transform: 'scaleX(0.04)' }}
            />
            <div
              ref={solarTiltRef}
              style={{ transformOrigin: 'center bottom' }}
              className="will-change-transform"
            >
              <SkillSolarSystem onSelectProject={onOpenProject} />
            </div>
            <div
              ref={solarRailBottomRef}
              aria-hidden="true"
              className="mt-2 h-[2px] w-full origin-right bg-[#D91E18] will-change-transform"
              style={{ transform: 'scaleX(0.04)' }}
            />
          </div>

          {/* Complete Verified Skills Matrix — 3D Fold-Out Brochure Unfold */}
          <div
            ref={matrixGridRef}
            style={{ perspective: '1400px' }}
            className="mt-10 grid grid-cols-1 gap-px border border-white/12 bg-white/12 md:grid-cols-2 lg:grid-cols-5"
          >
            {TOOLBOX_GROUPS.map((group) => (
              <div
                key={group.category}
                data-matrix-col
                style={{ transformOrigin: 'bottom center' }}
                className="flex flex-col bg-[#141413] p-5 will-change-transform"
              >
                <h3 className="font-display text-base font-bold tracking-tight text-white">
                  {group.category}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-[#B8B4AC]">
                  {group.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-[#F4F1EA]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="h-1 w-1 shrink-0 -translate-y-0.5 bg-[#D91E18]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
