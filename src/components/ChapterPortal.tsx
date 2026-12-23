import { useEffect, useRef, useState } from 'react';
import { createTimeline } from 'animejs';
import { prefersReducedMotion } from '../utils/motion';

export type PortalVariant = 'blinds' | 'guillotine' | 'aperture' | 'diagonal' | 'accordion';

interface ChapterPortalProps {
  variant: PortalVariant;
  chapterNumber: string;
  label: string;
  fromLabel: string;
  tagline: string;
  meta: string;
  coverWord: [string, string];
}

const BLIND_COUNT = 5;
const STRIP_COUNT = 6;

/**
 * ChapterPortal — Bespoke Theatrical Chapter Transitions
 *
 * Siblings to ChapterCurtain (Chapter 04). Every chapter carries the same
 * architectural paper/ink/crimson presence, giant split cover typography,
 * razor crimson unlock seam, and hidden drafting chamber — yet each uses a
 * completely distinct physical reveal mechanic (zero orbital physics):
 * - 'blinds'     (02 Projects): 5 vertical paper louvers flipping open in 3D cascade
 * - 'guillotine' (03 Practice): Horizontal charcoal press plates parting up & down
 * - 'aperture'   (05 Toolbox) : 4 paper bulkhead quadrants retracting to corners
 * - 'diagonal'   (06 About)   : Angled charcoal monoliths shearing along a -24° cut
 * - 'accordion'  (07 Contact) : 6 horizontal paper folio bands unzipping left & right
 */
export function ChapterPortal({
  variant,
  chapterNumber,
  label,
  fromLabel,
  tagline,
  meta,
  coverWord,
}: ChapterPortalProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const chamberCopyRef = useRef<HTMLDivElement | null>(null);
  const chamberFrameARef = useRef<SVGSVGElement | null>(null);
  const chamberFrameBRef = useRef<SVGSVGElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const seamSvgRef = useRef<SVGSVGElement | null>(null);

  // Variant-specific physical facade refs
  const blindRefs = useRef<(HTMLDivElement | null)[]>([]);
  const topPlateRef = useRef<HTMLDivElement | null>(null);
  const bottomPlateRef = useRef<HTMLDivElement | null>(null);
  const quadNWRef = useRef<HTMLDivElement | null>(null);
  const quadNERef = useRef<HTMLDivElement | null>(null);
  const quadSWRef = useRef<HTMLDivElement | null>(null);
  const quadSERef = useRef<HTMLDivElement | null>(null);
  const diagLeftRef = useRef<HTMLDivElement | null>(null);
  const diagRightRef = useRef<HTMLDivElement | null>(null);
  const stripRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [reduced, setReduced] = useState(false);

  // Chamber theme: alternates charcoal / warm paper across chapters
  const isLightChamber = variant === 'guillotine' || variant === 'diagonal';
  const chamberBg = isLightChamber ? 'bg-[#F4F1EA]' : 'bg-[#111111]';
  const chamberTextMain = isLightChamber ? 'text-[#141413]' : 'text-white';
  const chamberTextSub = isLightChamber ? 'text-[#2B2926]' : 'text-[#F4F1EA]';
  const chamberTextMeta = isLightChamber ? 'text-[#57544F]' : 'text-[#B8B4AC]';
  const chamberRule = isLightChamber ? '#141413' : '#F4F1EA';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reduced || prefersReducedMotion()) return;
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const tl = createTimeline({
      autoplay: false,
      defaults: { ease: 'linear' },
    });

    // Shared chamber drafting frame motion (non-orbital, crisp architectural framing)
    if (chamberFrameARef.current) {
      tl.add(
        chamberFrameARef.current,
        {
          scale: [0.74, 1.04, 1],
          rotate: variant === 'guillotine' ? [-14, 0] : variant === 'diagonal' ? [12, 0] : [-18, 0],
          opacity: [0.14, 0.92, 0.72],
          duration: 980,
        },
        0
      );
    }

    if (chamberFrameBRef.current) {
      tl.add(
        chamberFrameBRef.current,
        {
          scale: [1.18, 0.98, 1],
          rotate: variant === 'aperture' ? [32, 0] : [-12, 0],
          opacity: [0.12, 0.85],
          duration: 960,
        },
        40
      );
    }

    // Revealed chapter monument pushes forward into crisp focus
    if (chamberCopyRef.current) {
      tl.add(
        chamberCopyRef.current,
        {
          scale: [0.78, 1, 1.04],
          opacity: [0, 1, 1],
          translateY: [28, 0, -10],
          duration: 740,
        },
        160
      );
    }

    if (variant === 'blinds') {
      // Horizontal crimson lock bar snaps away across the louver blades
      if (seamRef.current) {
        tl.add(
          seamRef.current,
          { scaleX: [1, 1.02, 0], opacity: [1, 1, 0], duration: 220 },
          0
        );
      }
      // 5 vertical paper louvers flip open sequentially like gallery shutters
      blindRefs.current.forEach((blade, idx) => {
        if (!blade) return;
        const start = 50 + idx * 95;
        tl.add(
          blade,
          {
            rotateY: [0, 96],
            opacity: [1, 1, 0],
            duration: 540,
          },
          start
        );
      });
    } else if (variant === 'guillotine') {
      // Horizontal equator crimson seam flashes & dissolves
      if (seamRef.current) {
        tl.add(
          seamRef.current,
          { scaleX: [1, 1.04, 0], opacity: [1, 1, 0], duration: 220 },
          0
        );
      }
      // Top & bottom charcoal press platens part straight vertically
      if (topPlateRef.current) {
        tl.add(topPlateRef.current, { translateY: ['0%', '-104%'], duration: 840 }, 60);
      }
      if (bottomPlateRef.current) {
        tl.add(bottomPlateRef.current, { translateY: ['0%', '104%'], duration: 840 }, 60);
      }
    } else if (variant === 'aperture') {
      // Center crimson crosshair reticle flashes & releases the 4 corner locks
      if (seamRef.current) {
        tl.add(
          seamRef.current,
          { scale: [1, 1.85, 0], opacity: [1, 1, 0], rotate: [0, 45, 90], duration: 260 },
          0
        );
      }
      // 4 interlocking paper bulkhead quadrants retract cleanly to the 4 screen corners
      if (quadNWRef.current) {
        tl.add(
          quadNWRef.current,
          { translateX: ['0%', '-106%'], translateY: ['0%', '-106%'], duration: 820 },
          60
        );
      }
      if (quadNERef.current) {
        tl.add(
          quadNERef.current,
          { translateX: ['0%', '106%'], translateY: ['0%', '-106%'], duration: 820 },
          60
        );
      }
      if (quadSWRef.current) {
        tl.add(
          quadSWRef.current,
          { translateX: ['0%', '-106%'], translateY: ['0%', '106%'], duration: 820 },
          60
        );
      }
      if (quadSERef.current) {
        tl.add(
          quadSERef.current,
          { translateX: ['0%', '106%'], translateY: ['0%', '106%'], duration: 820 },
          60
        );
      }
    } else if (variant === 'diagonal') {
      // Razor diagonal crimson cut line flashes & disappears
      if (seamSvgRef.current) {
        tl.add(
          seamSvgRef.current,
          { opacity: [1, 1, 0], scale: [1, 1.04, 1.08], duration: 250 },
          0
        );
      }
      // Two angled charcoal monoliths shear cleanly apart along the diagonal cut
      if (diagLeftRef.current) {
        tl.add(
          diagLeftRef.current,
          { translateX: ['0%', '-86%'], translateY: ['0%', '-32%'], duration: 840 },
          60
        );
      }
      if (diagRightRef.current) {
        tl.add(
          diagRightRef.current,
          { translateX: ['0%', '86%'], translateY: ['0%', '32%'], duration: 840 },
          60
        );
      }
    } else if (variant === 'accordion') {
      // Twin crimson vertical edge pins flash & dissolve
      if (seamRef.current) {
        tl.add(
          seamRef.current,
          { scaleY: [1, 1.02, 0], opacity: [1, 1, 0], duration: 220 },
          0
        );
      }
      // 6 horizontal paper folio bands unzip in alternating left / right cascade
      stripRefs.current.forEach((strip, idx) => {
        if (!strip) return;
        const dir = idx % 2 === 0 ? '-106%' : '106%';
        const start = 50 + idx * 65;
        tl.add(strip, { translateX: ['0%', dir], duration: 600 }, start);
      });
    }

    const totalDuration = tl.duration || 1000;
    let target = 0;
    let current = 0;
    let rafId = 0;

    const compute = () => {
      const rect = trackEl.getBoundingClientRect();
      const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const apply = (p: number) => {
      tl.seek(totalDuration * p);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`;
      }
    };

    const tick = () => {
      const delta = target - current;
      if (Math.abs(delta) < 0.0005) {
        current = target;
        apply(current);
        rafId = 0;
        return;
      }
      current += delta * 0.16;
      apply(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      target = compute();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    target = compute();
    current = target;
    apply(current);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      try {
        tl.revert();
      } catch {
        // Safe cleanup
      }
    };
  }, [variant, reduced]);

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className={`relative z-10 border-y ${
          isLightChamber ? 'border-[#141413]/12' : 'border-white/12'
        } px-6 py-14 text-center lg:pr-16 ${chamberBg}`}
      >
        <p className="font-mono text-xs tracking-[0.22em] text-[#D91E18]">{chapterNumber}</p>
        <p className={`mt-2 font-display text-4xl font-bold tracking-tight ${chamberTextMain}`}>
          {label}
        </p>
      </div>
    );
  }

  const renderWord = (inkColor: string) => (
    <span className="select-none font-display text-[clamp(3.2rem,13vw,9.6rem)] font-bold leading-none tracking-[-0.045em]">
      <span className={inkColor}>{coverWord[0]}</span>
      <span className="text-[#D91E18]">{coverWord[1]}</span>
    </span>
  );

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className={`relative z-10 h-[175vh] w-full lg:pr-16 ${chamberBg}`}
    >
      <div
        className={`sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden ${chamberBg}`}
      >
        {/* Subtle 56px Drafting Grid inside Revealed Chamber */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: isLightChamber
              ? 'linear-gradient(to right, rgba(20,20,19,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,19,0.14) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(244,241,234,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.12) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Architectural Drafting Chamber Frames (unique silhouette per chapter, no orbits) */}
        {variant === 'blinds' && (
          <>
            <svg
              ref={chamberFrameARef}
              viewBox="0 0 480 340"
              className="pointer-events-none absolute h-[min(68vw,380px)] w-[min(90vw,520px)] will-change-transform"
            >
              <rect x="16" y="16" width="448" height="308" fill="none" stroke={chamberRule} strokeOpacity="0.16" strokeWidth="1" />
              <line x1="16" y1="68" x2="464" y2="68" stroke="#D91E18" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="6 8" />
              <line x1="16" y1="272" x2="464" y2="272" stroke="#D91E18" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="6 8" />
              <path d="M16 56 V16 H56 M424 16 H464 V56 M464 284 V324 H424 M56 324 H16 V284" fill="none" stroke="#D91E18" strokeWidth="2.5" />
            </svg>
            <svg
              ref={chamberFrameBRef}
              viewBox="0 0 380 260"
              className="pointer-events-none absolute h-[min(52vw,280px)] w-[min(74vw,400px)] will-change-transform"
            >
              <rect x="20" y="20" width="340" height="220" fill="none" stroke={chamberRule} strokeOpacity="0.2" strokeWidth="1" />
              <line x1="190" y1="0" x2="190" y2="22" stroke="#D91E18" strokeWidth="2" />
              <line x1="190" y1="238" x2="190" y2="260" stroke="#D91E18" strokeWidth="2" />
            </svg>
          </>
        )}

        {variant === 'guillotine' && (
          <>
            <svg
              ref={chamberFrameARef}
              viewBox="0 0 460 340"
              className="pointer-events-none absolute h-[min(70vw,390px)] w-[min(88vw,490px)] will-change-transform"
            >
              <line x1="0" y1="44" x2="460" y2="44" stroke={chamberRule} strokeOpacity="0.22" strokeWidth="1.2" />
              <line x1="0" y1="296" x2="460" y2="296" stroke={chamberRule} strokeOpacity="0.22" strokeWidth="1.2" />
              <line x1="44" y1="0" x2="44" y2="340" stroke="#D91E18" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="5 7" />
              <line x1="416" y1="0" x2="416" y2="340" stroke="#D91E18" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="5 7" />
              <path d="M32 44 H56 M44 32 V56 M404 44 H428 M416 32 V56 M32 296 H56 M44 284 V308 M404 296 H428 M416 284 V308" stroke="#D91E18" strokeWidth="2" />
            </svg>
            <svg
              ref={chamberFrameBRef}
              viewBox="0 0 320 320"
              className="pointer-events-none absolute h-[min(60vw,320px)] w-[min(60vw,320px)] will-change-transform"
            >
              <rect x="64" y="64" width="192" height="192" fill="none" stroke={chamberRule} strokeOpacity="0.18" strokeWidth="1.2" transform="rotate(45 160 160)" />
            </svg>
          </>
        )}

        {variant === 'aperture' && (
          <>
            <svg
              ref={chamberFrameARef}
              viewBox="0 0 420 420"
              className="pointer-events-none absolute h-[min(78vw,430px)] w-[min(78vw,430px)] will-change-transform"
            >
              <rect x="44" y="44" width="332" height="332" fill="none" stroke={chamberRule} strokeOpacity="0.18" strokeWidth="1" />
              <line x1="44" y1="44" x2="112" y2="112" stroke="#D91E18" strokeOpacity="0.7" strokeWidth="1.5" />
              <line x1="376" y1="44" x2="308" y2="112" stroke="#D91E18" strokeOpacity="0.7" strokeWidth="1.5" />
              <line x1="44" y1="376" x2="112" y2="308" stroke="#D91E18" strokeOpacity="0.7" strokeWidth="1.5" />
              <line x1="376" y1="376" x2="308" y2="308" stroke="#D91E18" strokeOpacity="0.7" strokeWidth="1.5" />
              <path d="M18 18 H62 M18 18 V62 M402 18 H358 M402 18 V62 M18 402 H62 M18 402 V358 M402 402 H358 M402 402 V358" fill="none" stroke={chamberRule} strokeOpacity="0.45" strokeWidth="2" />
            </svg>
            <svg
              ref={chamberFrameBRef}
              viewBox="0 0 280 280"
              className="pointer-events-none absolute h-[min(54vw,290px)] w-[min(54vw,290px)] will-change-transform"
            >
              <polygon points="140,14 266,86 266,194 140,266 14,194 14,86" fill="none" stroke="#D91E18" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="8 6" />
            </svg>
          </>
        )}

        {variant === 'diagonal' && (
          <>
            <svg
              ref={chamberFrameARef}
              viewBox="0 0 500 360"
              className="pointer-events-none absolute h-[min(72vw,390px)] w-[min(92vw,520px)] will-change-transform"
            >
              <line x1="310" y1="0" x2="190" y2="360" stroke="#D91E18" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="8 8" />
              <line x1="250" y1="0" x2="130" y2="360" stroke={chamberRule} strokeOpacity="0.16" strokeWidth="1" />
              <line x1="370" y1="0" x2="250" y2="360" stroke={chamberRule} strokeOpacity="0.16" strokeWidth="1" />
              <rect x="28" y="28" width="444" height="304" fill="none" stroke={chamberRule} strokeOpacity="0.15" strokeWidth="1" />
            </svg>
            <svg
              ref={chamberFrameBRef}
              viewBox="0 0 360 280"
              className="pointer-events-none absolute h-[min(56vw,300px)] w-[min(78vw,400px)] will-change-transform"
            >
              <path d="M16 56 V16 H56 M344 224 V264 H304" fill="none" stroke="#D91E18" strokeWidth="2.5" />
            </svg>
          </>
        )}

        {variant === 'accordion' && (
          <>
            <svg
              ref={chamberFrameARef}
              viewBox="0 0 480 340"
              className="pointer-events-none absolute h-[min(68vw,380px)] w-[min(92vw,520px)] will-change-transform"
            >
              <rect x="18" y="18" width="444" height="304" fill="none" stroke={chamberRule} strokeOpacity="0.16" strokeWidth="1" />
              <line x1="18" y1="90" x2="462" y2="90" stroke={chamberRule} strokeOpacity="0.12" strokeWidth="1" />
              <line x1="18" y1="250" x2="462" y2="250" stroke={chamberRule} strokeOpacity="0.12" strokeWidth="1" />
              <line x1="18" y1="170" x2="54" y2="170" stroke="#D91E18" strokeWidth="2.2" />
              <line x1="426" y1="170" x2="462" y2="170" stroke="#D91E18" strokeWidth="2.2" />
            </svg>
            <svg
              ref={chamberFrameBRef}
              viewBox="0 0 360 220"
              className="pointer-events-none absolute h-[min(46vw,250px)] w-[min(72vw,390px)] will-change-transform"
            >
              <rect x="16" y="16" width="328" height="188" fill="none" stroke="#D91E18" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="6 8" />
            </svg>
          </>
        )}

        {/* Revealed Chapter Statement Monument */}
        <div
          ref={chamberCopyRef}
          className="relative z-10 flex flex-col items-center px-6 text-center opacity-0 will-change-transform"
        >
          <span className="font-mono text-xs tracking-[0.26em] text-[#D91E18]">
            Chapter {chapterNumber}
          </span>
          <p
            className={`mt-2 font-display text-[clamp(3.2rem,11vw,8rem)] font-bold leading-[0.88] tracking-[-0.04em] ${chamberTextMain}`}
          >
            {chapterNumber}
          </p>
          <p className={`mt-3 font-serif text-[clamp(1.25rem,3vw,2.2rem)] italic ${chamberTextSub}`}>
            {tagline}
          </p>
          <p className={`mt-2 font-mono text-[10px] uppercase tracking-[0.2em] ${chamberTextMeta}`}>
            {meta}
          </p>
        </div>

        {/* === VARIANT 1: 'blinds' — 5 Vertical Paper Louver Blades Flipping in 3D === */}
        {variant === 'blinds' && (
          <>
            <div
              className="pointer-events-none absolute inset-0 z-20 flex"
              style={{ perspective: '1600px' }}
            >
              {Array.from({ length: BLIND_COUNT }).map((_, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    blindRefs.current[i] = el;
                  }}
                  style={{
                    transformOrigin: 'left center',
                    backfaceVisibility: 'hidden',
                  }}
                  className={`relative h-full flex-1 overflow-hidden border-r border-[#141413]/15 will-change-transform ${
                    i % 2 === 0 ? 'bg-[#F4F1EA]' : 'bg-[#ECE7DD]'
                  }`}
                >
                  {/* Full-stage word sliced seamlessly across all 5 vertical blades */}
                  <div
                    className="absolute inset-y-0 flex items-center justify-center"
                    style={{
                      width: `${BLIND_COUNT * 100}%`,
                      left: `${-i * 100}%`,
                    }}
                  >
                    {renderWord('text-[#141413]')}
                  </div>

                  {i === 0 && (
                    <>
                      <span className="absolute left-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#57544F] sm:inline">
                        {fromLabel} →
                      </span>
                      <div className="absolute bottom-8 left-5 hidden h-5 w-5 border-b-2 border-l-2 border-[#D91E18] sm:block" />
                    </>
                  )}
                  {i === BLIND_COUNT - 1 && (
                    <>
                      <span className="absolute right-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#D91E18] sm:inline">
                        {chapterNumber} · {label}
                      </span>
                      <div className="absolute bottom-8 right-5 hidden h-5 w-5 border-b-2 border-r-2 border-[#141413] sm:block" />
                    </>
                  )}
                </div>
              ))}
            </div>
            {/* Razor horizontal crimson unlock bar */}
            <div
              ref={seamRef}
              className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[3px] -translate-y-1/2 bg-[#D91E18] will-change-transform"
            />
          </>
        )}

        {/* === VARIANT 2: 'guillotine' — Vertical Letterpress Charcoal Platens === */}
        {variant === 'guillotine' && (
          <>
            {/* Top press platen */}
            <div
              ref={topPlateRef}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-1/2 items-end justify-center overflow-hidden border-b border-white/15 bg-[#111111] will-change-transform"
            >
              <span className="absolute left-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#B8B4AC] sm:inline">
                {fromLabel} →
              </span>
              <span className="absolute right-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#D91E18] sm:inline">
                {chapterNumber} · {label}
              </span>
              <div className="absolute left-5 top-1/2 hidden h-5 w-5 -translate-y-1/2 border-l-2 border-t-2 border-[#D91E18] sm:block" />
              <div className="translate-y-1/2">{renderWord('text-[#F4F1EA]')}</div>
            </div>

            {/* Bottom press platen */}
            <div
              ref={bottomPlateRef}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-1/2 items-start justify-center overflow-hidden border-t border-white/15 bg-[#141413] will-change-transform"
            >
              <div className="-translate-y-1/2">{renderWord('text-[#F4F1EA]')}</div>
              <div className="absolute bottom-8 left-5 hidden h-5 w-5 border-b-2 border-l-2 border-[#F4F1EA]/40 sm:block" />
              <div className="absolute bottom-8 right-5 hidden h-5 w-5 border-b-2 border-r-2 border-[#D91E18] sm:block" />
            </div>

            {/* Razor horizontal crimson seam */}
            <div
              ref={seamRef}
              className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[3px] -translate-y-1/2 bg-[#D91E18] will-change-transform"
            />
          </>
        )}

        {/* === VARIANT 3: 'aperture' — 4-Corner Paper Bulkhead Retraction === */}
        {variant === 'aperture' && (
          <>
            {/* NW Quadrant */}
            <div
              ref={quadNWRef}
              className="pointer-events-none absolute left-0 top-0 z-20 h-1/2 w-1/2 overflow-hidden border-b border-r border-[#141413]/15 bg-[#F4F1EA] will-change-transform"
            >
              <div className="absolute left-0 top-0 flex h-[200%] w-[200%] items-center justify-center">
                {renderWord('text-[#141413]')}
              </div>
              <span className="absolute left-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#57544F] sm:inline">
                {fromLabel} →
              </span>
            </div>

            {/* NE Quadrant */}
            <div
              ref={quadNERef}
              className="pointer-events-none absolute right-0 top-0 z-20 h-1/2 w-1/2 overflow-hidden border-b border-l border-[#141413]/15 bg-[#ECE7DD] will-change-transform"
            >
              <div className="absolute right-0 top-0 flex h-[200%] w-[200%] items-center justify-center">
                {renderWord('text-[#141413]')}
              </div>
              <span className="absolute right-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#D91E18] sm:inline">
                {chapterNumber} · {label}
              </span>
            </div>

            {/* SW Quadrant */}
            <div
              ref={quadSWRef}
              className="pointer-events-none absolute bottom-0 left-0 z-20 h-1/2 w-1/2 overflow-hidden border-r border-t border-[#141413]/15 bg-[#ECE7DD] will-change-transform"
            >
              <div className="absolute bottom-0 left-0 flex h-[200%] w-[200%] items-center justify-center">
                {renderWord('text-[#141413]')}
              </div>
              <div className="absolute bottom-8 left-5 hidden h-5 w-5 border-b-2 border-l-2 border-[#D91E18] sm:block" />
            </div>

            {/* SE Quadrant */}
            <div
              ref={quadSERef}
              className="pointer-events-none absolute bottom-0 right-0 z-20 h-1/2 w-1/2 overflow-hidden border-l border-t border-[#141413]/15 bg-[#F4F1EA] will-change-transform"
            >
              <div className="absolute bottom-0 right-0 flex h-[200%] w-[200%] items-center justify-center">
                {renderWord('text-[#141413]')}
              </div>
              <div className="absolute bottom-8 right-5 hidden h-5 w-5 border-b-2 border-r-2 border-[#141413] sm:block" />
            </div>

            {/* Center crimson crosshair reticle unlocking the 4 locks */}
            <div
              ref={seamRef}
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-10 w-10 -translate-x-1/2 -translate-y-1/2 will-change-transform"
            >
              <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#D91E18]" />
              <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#D91E18]" />
            </div>
          </>
        )}

        {/* === VARIANT 4: 'diagonal' — Angled Charcoal Monolith Shear === */}
        {variant === 'diagonal' && (
          <>
            <div
              ref={diagLeftRef}
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#111111] will-change-transform"
              style={{ clipPath: 'polygon(0 0, 62% 0, 38% 100%, 0 100%)' }}
            >
              {renderWord('text-[#F4F1EA]')}
              <span className="absolute left-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#B8B4AC] sm:inline">
                {fromLabel} →
              </span>
              <div className="absolute bottom-8 left-5 hidden h-5 w-5 border-b-2 border-l-2 border-[#D91E18] sm:block" />
            </div>

            <div
              ref={diagRightRef}
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#151514] will-change-transform"
              style={{ clipPath: 'polygon(62% 0, 100% 0, 100% 100%, 38% 100%)' }}
            >
              {renderWord('text-[#F4F1EA]')}
              <span className="absolute right-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#D91E18] sm:inline">
                {chapterNumber} · {label}
              </span>
              <div className="absolute bottom-8 right-5 hidden h-5 w-5 border-b-2 border-r-2 border-[#F4F1EA]/40 sm:block" />
            </div>

            {/* Razor diagonal crimson cut line aligned exactly to 62% -> 38% */}
            <svg
              ref={seamSvgRef}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-30 h-full w-full will-change-transform"
            >
              <line
                x1="62"
                y1="0"
                x2="38"
                y2="100"
                stroke="#D91E18"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </>
        )}

        {/* === VARIANT 5: 'accordion' — 6 Horizontal Paper Folio Bands Unzipping === */}
        {variant === 'accordion' && (
          <>
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col">
              {Array.from({ length: STRIP_COUNT }).map((_, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    stripRefs.current[i] = el;
                  }}
                  className={`relative w-full flex-1 overflow-hidden border-b border-[#141413]/12 will-change-transform ${
                    i % 2 === 0 ? 'bg-[#F4F1EA]' : 'bg-[#ECE7DD]'
                  }`}
                >
                  {/* Full-stage word sliced seamlessly across all 6 horizontal bands */}
                  <div
                    className="absolute inset-x-0 flex items-center justify-center"
                    style={{
                      height: `${STRIP_COUNT * 100}%`,
                      top: `${-i * 100}%`,
                    }}
                  >
                    {renderWord('text-[#141413]')}
                  </div>

                  {i === 0 && (
                    <>
                      <span className="absolute left-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#57544F] sm:inline">
                        {fromLabel} →
                      </span>
                      <span className="absolute right-5 top-8 hidden font-mono text-[10px] tracking-[0.2em] text-[#D91E18] sm:inline">
                        {chapterNumber} · {label}
                      </span>
                    </>
                  )}
                  {i === STRIP_COUNT - 1 && (
                    <>
                      <div className="absolute bottom-8 left-5 hidden h-5 w-5 border-b-2 border-l-2 border-[#D91E18] sm:block" />
                      <div className="absolute bottom-8 right-5 hidden h-5 w-5 border-b-2 border-r-2 border-[#141413] sm:block" />
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Razor center vertical crimson zipper seam */}
            <div
              ref={seamRef}
              className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[3px] -translate-x-1/2 bg-[#D91E18] will-change-transform"
            />
          </>
        )}

        {/* Bottom Progress Hairline */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex w-[min(76vw,320px)] -translate-x-1/2 flex-col items-center gap-2">
          <div className={`h-[2px] w-full ${isLightChamber ? 'bg-[#141413]/15' : 'bg-white/15'}`}>
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-[#D91E18] will-change-transform"
              style={{ transform: 'scaleX(0.02)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
