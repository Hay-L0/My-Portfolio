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
import { IDENTITY } from '../data/portfolio';
import { attachScrollScrub, prefersReducedMotion, registerSectionReveals } from '../utils/motion';
import { ChapterPortal } from './ChapterPortal';
import { AboutKineticStage } from './AboutKineticStage';
import { FooterFarewell } from './FooterFarewell';

export function AboutContactSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);
  const shutterRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const contactHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return registerSectionReveals(containerRef.current);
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
    <div ref={containerRef} className="relative z-10">
      <ChapterPortal
        variant="diagonal"
        chapterNumber="06"
        label="About"
        fromLabel="Toolbox"
        coverWord={['MA', 'KE.']}
        tagline="Live signal. Four acts of craft."
        meta="Builder · Systems · Intelligence · Umar"
      />

      {/* 06 · ABOUT — Replaced completely with live interactive Anime.js 4-act stage */}
      <AboutKineticStage />

      <ChapterPortal
        variant="accordion"
        chapterNumber="07"
        label="Contact"
        fromLabel="About"
        coverWord={['TA', 'LK.']}
        tagline="Let’s build something durable."
        meta="Lagos · Open to Remote · Direct Links"
      />

      {/* 07 · CONTACT CLOSING COMPOSITION */}
      <section
        id="contact"
        ref={contactRef}
        aria-labelledby="contact-heading"
        className="relative overflow-hidden border-t border-white/12 bg-[#111111] py-16 text-white sm:py-24 lg:pr-16"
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
                Open to engineering roles &amp; remote builds.
              </h2>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-[#D8D4CC]">
                Email, call, browse GitHub, or download my CV.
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

          <FooterFarewell onBackToTop={scrollToTop} />
        </div>
      </section>
    </div>
  );
}
