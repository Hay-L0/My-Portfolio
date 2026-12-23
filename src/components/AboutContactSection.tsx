import { useEffect, useRef, useState } from 'react';
import { createTimeline } from 'animejs';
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
import { attachScrollScrub, prefersReducedMotion, registerSectionReveals } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

const QUOTE_WORDS: Array<{ text: string; accent?: boolean }> = [
  { text: '“Maintainable', accent: true },
  { text: 'implementation' },
  { text: 'and' },
  { text: 'practical', accent: true },
  { text: 'user' },
  { text: 'experiences' },
  { text: 'belong' },
  { text: 'to' },
  { text: 'the' },
  { text: 'same' },
  { text: 'craft.”', accent: true },
];

export function AboutContactSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const quoteRef = useRef<HTMLQuoteElement | null>(null);
  const quoteRuleRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);
  const shutterRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const contactHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return registerSectionReveals(containerRef.current);
  }, []);

  // About Monograph: word-by-word editorial ink sweep across the pull-quote
  useEffect(() => {
    if (prefersReducedMotion() || !aboutRef.current || !quoteRef.current) return;

    const words = Array.from(quoteRef.current.querySelectorAll<HTMLElement>('[data-quote-word]'));
    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    if (quoteRuleRef.current) {
      tl.add(quoteRuleRef.current, { scaleX: [0.05, 1], duration: 920 }, 0);
    }

    words.forEach((word, idx) => {
      const isAccent = word.dataset.accent === 'true';
      const start = Math.round((idx / Math.max(1, words.length)) * 760);
      tl.add(
        word,
        {
          opacity: [0.22, 1],
          translateY: [8, 0],
          color: isAccent ? ['#57544F', '#D91E18'] : ['#8A867E', '#141413'],
          duration: 210,
        },
        start
      );
    });

    return attachScrollScrub(quoteRef.current, tl, {
      startViewportRatio: 0.92,
      endViewportRatio: 0.36,
      damping: 0.16,
    });
  }, []);

  // Contact Closing: stepped crimson shutter slide + monumental watermark glide
  useEffect(() => {
    if (prefersReducedMotion() || !contactRef.current) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    if (shutterRef.current) {
      tl.add(
        shutterRef.current,
        {
          translateX: [96, 0],
          translateY: [64, 0],
          scale: [0.92, 1],
          opacity: [0.55, 0.92],
          duration: 900,
        },
        0
      );
    }

    if (watermarkRef.current) {
      tl.add(
        watermarkRef.current,
        {
          translateX: [-60, 44],
          opacity: [0.02, 0.06],
          duration: 1000,
        },
        0
      );
    }

    if (contactHeadingRef.current) {
      tl.add(
        contactHeadingRef.current,
        {
          scale: [0.94, 1],
          translateY: [26, 0],
          opacity: [0.65, 1],
          duration: 680,
        },
        40
      );
    }

    return attachScrollScrub(contactRef.current, tl, {
      startViewportRatio: 0.96,
      endViewportRatio: 0.35,
      damping: 0.14,
    });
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
        ref={aboutRef}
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

              {/* Scroll-Scrubbed Word-by-Word Ink Sweep Pull Quote */}
              <div className="relative border-y border-[#141413]/15 py-6">
                <div
                  ref={quoteRuleRef}
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#D91E18] will-change-transform"
                  style={{ transform: 'scaleX(0.05)' }}
                />
                <blockquote
                  ref={quoteRef}
                  className="flex flex-wrap gap-x-2 gap-y-1 font-serif text-xl italic leading-snug sm:text-2xl lg:text-[26px]"
                >
                  {QUOTE_WORDS.map((word, idx) => (
                    <span
                      key={`${word.text}-${idx}`}
                      data-quote-word
                      data-accent={word.accent ? 'true' : 'false'}
                      className={`inline-block will-change-transform ${
                        word.accent ? 'font-medium text-[#D91E18]' : 'text-[#141413]'
                      }`}
                    >
                      {word.text}
                    </span>
                  ))}
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CLOSING COMPOSITION */}
      <section
        id="contact"
        ref={contactRef}
        aria-labelledby="contact-heading"
        className="relative overflow-hidden border-t border-white/12 bg-[#111111] py-16 text-white sm:py-24"
      >
        {/* Monumental counter-parallax UF watermark */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-0 select-none font-display text-[clamp(10rem,28vw,24rem)] font-bold leading-none tracking-[-0.06em] text-white opacity-[0.04] will-change-transform"
        >
          UF
        </div>

        {/* Scroll-closing stepped crimson shutter */}
        <div
          ref={shutterRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[55%] w-[34%] bg-[#D91E18] opacity-90 will-change-transform lg:w-[28%]"
          style={{
            clipPath: 'polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 34%, 22% 34%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tabular-nums text-[#D91E18]">
                07 · Contact
              </p>
              <h2
                ref={contactHeadingRef}
                id="contact-heading"
                className="heading-balance mt-2.5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white will-change-transform"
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
