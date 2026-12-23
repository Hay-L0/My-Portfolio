import { useEffect, useRef } from 'react';
import { Award, Teacher } from 'iconsax-reactjs';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_LEDGER,
  TOOLBOX_GROUPS,
} from '../data/portfolio';
import { registerSectionReveals } from '../utils/motion';
import { SkillSolarSystem } from './SkillSolarSystem';

interface ExperienceToolboxSectionProps {
  onOpenProject?: (projectId: string) => void;
}

export function ExperienceToolboxSection({ onOpenProject }: ExperienceToolboxSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return registerSectionReveals(sectionRef.current);
  }, []);

  return (
    <div ref={sectionRef} className="relative z-10 lg:pr-16">
      {/* EXPERIENCE & CREDENTIALS */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-b border-white/12 bg-[#111111]/76 py-16 sm:py-20"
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

            <p className="max-w-[46ch] text-sm leading-relaxed text-[#C8C4BC] lg:col-span-5">
              Hands-on software and frontend engineering experience across enterprise REST services and responsive product interfaces.
            </p>
          </div>

          {/* Two-Column Split: Experience Left + Education Panel Right */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {EXPERIENCE_LEDGER.map((item, idx) => (
                <article
                  key={item.index}
                  data-reveal="left"
                  data-reveal-delay={idx * 80}
                  className="border border-white/12 bg-[#141413]/85 p-6 sm:p-7"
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

            {/* Right Rail: Education & All 6 Certifications Grid */}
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
                <p className="mt-2 font-mono text-xs text-[#B8B4AC]">
                  Status: {EDUCATION.status}
                </p>
              </div>

              <div
                data-reveal="push"
                className="flex-1 border border-white/12 bg-[#141413]/85 p-6"
              >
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

                <ul className="mt-4 divide-y divide-white/10">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={`${cert.issuer}-${cert.title}`}
                      className="flex items-start justify-between gap-4 py-3 text-sm"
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

      {/* TECHNICAL TOOLBOX — INTERACTIVE SOLAR SYSTEM + OPEN COMPLETE MATRIX */}
      <section
        id="toolbox"
        aria-labelledby="toolbox-heading"
        className="border-b border-white/12 bg-[#141413]/78 py-16 sm:py-20"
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
              <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.6] text-[#C8C4BC]">
                Drag to spin and tilt the orbital plane, zoom in to inspect, or click any planet to jump straight into the project where it is applied.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#B8B4AC]">
              12 core orbiting · 28 verified skills listed below
            </span>
          </div>

          {/* Interactive Solar System Component */}
          <div data-reveal="push">
            <SkillSolarSystem onSelectProject={onOpenProject} />
          </div>

          {/* Complete Verified Skills Matrix — Open by Default (Zero Hidden Gaps) */}
          <div
            data-reveal="push"
            data-reveal-delay="80"
            className="mt-10 grid grid-cols-1 gap-px border border-white/12 bg-white/12 md:grid-cols-2 lg:grid-cols-5"
          >
            {TOOLBOX_GROUPS.map((group) => (
              <div key={group.category} className="flex flex-col bg-[#141413] p-5">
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
