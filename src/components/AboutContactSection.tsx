import { useEffect, useRef, useState } from 'react';
import {
  Call,
  Copy,
  DocumentDownload,
  ExportSquare,
  Location,
  Sms,
  TickCircle,
} from 'iconsax-reactjs';
import { EDUCATION, IDENTITY } from '../data/portfolio';
import { registerSectionReveals } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

export function AboutContactSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return registerSectionReveals(containerRef.current);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative z-10 lg:pr-16">
      {/* ABOUT MONOGRAPH */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#F4F1EA] py-16 text-[#141413] sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
          <div
            data-reveal="push"
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tabular-nums text-[#D91E18]">
                06 · About
              </p>
              <h2
                id="about-heading"
                className="heading-balance mt-2.5 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141413]"
              >
                Engineering with editorial discipline
              </h2>

              <dl className="mt-6 divide-y divide-[#141413]/14 border-y border-[#141413]/14 text-xs">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#57544F]">Base</dt>
                  <dd className="font-medium text-[#141413]">{IDENTITY.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#57544F]">Availability</dt>
                  <dd className="font-medium text-[#141413]">{IDENTITY.availability}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#57544F]">Current Role</dt>
                  <dd className="font-medium text-[#141413]">SWE Intern, HPE</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#57544F]">Degree</dt>
                  <dd className="font-medium text-[#141413]">B.Tech. CS (In Progress)</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col justify-between gap-6 text-[16px] leading-[1.75] text-[#2B2926] lg:col-span-8">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.82] first-letter:text-[#D91E18]">
                {IDENTITY.description} {IDENTITY.summaryLong}
              </p>
              <p>
                Currently pursuing a B.Tech. in Computer Science at {EDUCATION.institution} while contributing to backend REST services as a Software Engineering Intern at Hewlett Packard Enterprise, I balance enterprise engineering fundamentals with hands-on full-stack product builds like Coachify and The 5th Avenue.
              </p>
              <blockquote className="border-y border-[#141413]/15 py-5 font-serif text-xl italic leading-snug text-[#141413] sm:text-2xl">
                “Maintainable implementation and practical user experiences belong to the same craft.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CLOSING COMPOSITION */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative overflow-hidden border-t border-white/12 bg-[#111111] py-16 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[55%] w-[34%] bg-[#D91E18] opacity-90 lg:w-[28%]"
          style={{
            clipPath: 'polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 34%, 22% 34%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
          <div data-reveal="push" className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tabular-nums text-[#D91E18]">
                07 · Contact
              </p>
              <h2
                id="contact-heading"
                className="heading-balance mt-2.5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white"
              >
                Open to thoughtful engineering work and remote collaboration.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-[#D8D4CC]">
                Reach out directly by email or phone, explore code on GitHub, or download the verified PDF resume.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center justify-between gap-4 border border-white/25 bg-[#171716] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#D91E18] hover:bg-[#1E1E1C]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Sms size={18} color="#D91E18" variant="Linear" />
                    <span className="font-mono text-xs sm:text-sm">
                      {IDENTITY.email}
                    </span>
                  </span>
                  {copied ? (
                    <TickCircle size={17} color="#F4F1EA" variant="Bold" />
                  ) : (
                    <Copy size={17} color="#B8B4AC" variant="Linear" />
                  )}
                </button>

                <a
                  href={IDENTITY.resumeUrl}
                  download="Umar_Fadahunsi_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#D91E18] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#B81611]"
                >
                  <DocumentDownload size={18} color="currentColor" variant="Linear" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
              {copied && (
                <p role="status" className="mt-2 font-mono text-xs text-[#F4F1EA]">
                  Email address copied to clipboard.
                </p>
              )}
            </div>

            <div className="border border-white/15 bg-[#111111]/92 p-6 backdrop-blur-sm lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8B4AC]">
                Verified Details &amp; Links
              </p>
              <ul className="mt-4 divide-y divide-white/12 text-sm">
                <li className="flex items-center justify-between gap-4 py-3">
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <Location size={15} color="#D91E18" variant="Linear" />
                    Location
                  </span>
                  <span className="text-xs text-[#F4F1EA]">
                    {IDENTITY.location} · {IDENTITY.availability}
                  </span>
                </li>

                <li className="flex items-center justify-between gap-4 py-3">
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <Call size={15} color="#D91E18" variant="Linear" />
                    Phone
                  </span>
                  <a
                    href={`tel:${IDENTITY.phone.replace(/\s+/g, '')}`}
                    className="font-mono text-xs tabular-nums text-[#F4F1EA] underline-offset-4 hover:text-[#D91E18] hover:underline"
                  >
                    {IDENTITY.phone}
                  </a>
                </li>

                <li className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium text-white">GitHub</span>
                  <a
                    href={IDENTITY.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F1EA] underline underline-offset-4 transition-colors hover:text-[#D91E18]"
                  >
                    <span>{IDENTITY.githubHandle}</span>
                    <ExportSquare size={13} color="currentColor" variant="Linear" />
                  </a>
                </li>

                <li className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium text-white">Email</span>
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="inline-flex items-center gap-1.5 text-xs text-[#F4F1EA] underline underline-offset-4 transition-colors hover:text-[#D91E18]"
                  >
                    <span>Send message</span>
                    <ExportSquare size={13} color="currentColor" variant="Linear" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <footer className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-6 text-xs text-[#B8B4AC] sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <MonogramUF size={24} animateOnMount={false} className="text-white" />
              <span>
                © {new Date().getFullYear()} {IDENTITY.name} · {IDENTITY.location}.
              </span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="cursor-pointer font-mono text-xs text-white underline-offset-4 transition-colors hover:text-[#D91E18] hover:underline"
            >
              Back to top
            </button>
          </footer>
        </div>
      </section>
    </div>
  );
}
