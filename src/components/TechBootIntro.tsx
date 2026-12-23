import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, createTimeline } from 'animejs';
import { prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

interface TechBootIntroProps {
  onComplete?: () => void;
}

const BOOT_STAGES = [
  'INITIALIZING INTERFACE',
  'ONLINE · GREETING',
  'LOADING WORK INDEX',
  'SYSTEM READY',
];

const TICK_COUNT = 36;

/**
 * TechBootIntro — Tactical HUD Opening Sequence (~5.4s paced experience)
 *
 * 1. Reticle lock, scanline sweep & concentric counter-rotating reactor rings
 * 2. Playful geometric visor face (blinking eyes + drawn smile arc) with "WHAT'S UP Y'ALL"
 * 3. Smooth morph handoff into the diamond reticle & UF monogram held at 100%
 * 4. Crimson shockwave pulse & parting top/bottom charcoal shutter doors
 */
export function TechBootIntro({ onComplete }: TechBootIntroProps) {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());

  const rootRef = useRef<HTMLDivElement | null>(null);
  const topShutterRef = useRef<HTMLDivElement | null>(null);
  const bottomShutterRef = useRef<HTMLDivElement | null>(null);
  const seamLineRef = useRef<HTMLDivElement | null>(null);
  const scanlineRef = useRef<HTMLDivElement | null>(null);
  const hudClusterRef = useRef<HTMLDivElement | null>(null);
  const outerRingRef = useRef<SVGGElement | null>(null);
  const midRingRef = useRef<SVGGElement | null>(null);
  const innerRingRef = useRef<SVGCircleElement | null>(null);
  const outerDrawRef = useRef<SVGCircleElement | null>(null);

  // Greeting ref
  const greetingRef = useRef<HTMLDivElement | null>(null);

  // Logo handoff refs
  const diamondRef = useRef<HTMLDivElement | null>(null);
  const coreLogoRef = useRef<HTMLDivElement | null>(null);
  const shockwaveRef = useRef<HTMLDivElement | null>(null);
  const cornerGroupRef = useRef<HTMLDivElement | null>(null);
  const readoutGroupRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const stageLabelRef = useRef<HTMLSpanElement | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);

  const dismissedRef = useRef(false);
  const timelineRef = useRef<ReturnType<typeof createTimeline> | null>(null);

  const finishIntro = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    document.body.style.overflow = '';
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (dismissedRef.current) return;
    timelineRef.current?.pause();
    if (!rootRef.current) {
      finishIntro();
      return;
    }
    animate(rootRef.current, {
      opacity: [1, 0],
      duration: 280,
      ease: 'outQuad',
      onComplete: finishIntro,
    });
  }, [finishIntro]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, handleSkip]);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const progressObj = { value: 0 };
    let lastStage = -1;

    const tl = createTimeline({
      defaults: { ease: 'outExpo' },
      onComplete: finishIntro,
    });
    timelineRef.current = tl;

    // 1. Tactical corner L-reticles snap inward
    if (cornerGroupRef.current) {
      const corners = cornerGroupRef.current.querySelectorAll('[data-reticle]');
      tl.add(
        corners,
        {
          opacity: [0, 1],
          scale: [1.4, 1],
          duration: 620,
        },
        0
      );
    }

    // 2. Crimson scanline sweeps smoothly down the viewport
    if (scanlineRef.current) {
      tl.add(
        scanlineRef.current,
        {
          translateY: ['-10vh', '110vh'],
          opacity: [0, 0.9, 0.7, 0],
          duration: 1400,
          ease: 'inOutCubic',
        },
        80
      );
    }

    // 3. Outer HUD Reactor circle draws in & rotates smoothly across full boot
    if (outerDrawRef.current) {
      tl.add(
        outerDrawRef.current,
        {
          strokeDashoffset: [754, 0],
          duration: 1500,
          ease: 'inOutQuart',
        },
        100
      );
    }

    if (outerRingRef.current) {
      tl.add(
        outerRingRef.current,
        {
          rotate: [-30, 165],
          opacity: [0, 1],
          duration: 4300,
          ease: 'outCubic',
        },
        80
      );
    }

    // 4. Middle segmented arcs counter-rotate continuously
    if (midRingRef.current) {
      tl.add(
        midRingRef.current,
        {
          rotate: [60, -290],
          scale: [0.65, 1],
          opacity: [0, 1],
          duration: 4300,
          ease: 'outCubic',
        },
        160
      );
    }

    // 5. Inner dashed telemetry ring locks into center
    if (innerRingRef.current) {
      tl.add(
        innerRingRef.current,
        {
          scale: [0.4, 1.1, 1],
          opacity: [0, 0.95],
          duration: 950,
        },
        240
      );
    }

    // 6. Boot readout fades in early & calibrates smoothly across ~3.9s
    if (readoutGroupRef.current) {
      tl.add(
        readoutGroupRef.current,
        {
          opacity: [0, 1],
          translateY: [14, 0],
          duration: 500,
        },
        360
      );
    }

    if (progressBarRef.current) {
      tl.add(
        progressBarRef.current,
        {
          scaleX: [0, 1],
          duration: 3820,
          ease: 'inOutCubic',
        },
        380
      );
    }

    tl.add(
      progressObj,
      {
        value: 100,
        duration: 3820,
        ease: 'inOutCubic',
        onUpdate: () => {
          const val = Math.round(progressObj.value);
          if (percentRef.current) {
            percentRef.current.textContent = `${String(val).padStart(2, '0')}%`;
          }
          const stageIdx = val < 22 ? 0 : val < 64 ? 1 : val < 94 ? 2 : 3;
          if (stageIdx !== lastStage && stageLabelRef.current) {
            lastStage = stageIdx;
            stageLabelRef.current.textContent = BOOT_STAGES[stageIdx];
          }
        },
      },
      380
    );

    // 7. ACT A: Bold "WHAT'S UP Y'ALL!" greeting arrives cleanly inside the spinning HUD
    if (greetingRef.current) {
      tl.add(
        greetingRef.current,
        {
          opacity: [0, 1],
          translateY: [22, 0],
          scale: [0.9, 1],
          duration: 560,
        },
        720
      );
      tl.add(
        greetingRef.current,
        {
          opacity: [1, 0],
          translateY: [0, -16],
          duration: 380,
          ease: 'inCubic',
        },
        2700
      );
    }

    // 8. ACT B: Crimson diamond reticle & UF monogram ignite and hold cleanly at 100%
    if (diamondRef.current) {
      tl.add(
        diamondRef.current,
        {
          rotate: [0, 45],
          scale: [0.25, 1.12, 1],
          opacity: [0, 1],
          duration: 680,
        },
        2920
      );
    }

    if (coreLogoRef.current) {
      tl.add(
        coreLogoRef.current,
        {
          scale: [0.45, 1.12, 1],
          opacity: [0, 1],
          duration: 640,
        },
        3040
      );
    }

    // 9. Peak shockwave pulse & shutter exit reveal after holding logo cleanly
    if (shockwaveRef.current) {
      tl.add(
        shockwaveRef.current,
        {
          scale: [0.4, 3.8],
          opacity: [0.95, 0],
          duration: 660,
          ease: 'outExpo',
        },
        4520
      );
    }

    if (hudClusterRef.current) {
      tl.add(
        hudClusterRef.current,
        {
          scale: [1, 1.28],
          opacity: [1, 0],
          duration: 460,
          ease: 'inCubic',
        },
        4540
      );
    }

    if (readoutGroupRef.current) {
      tl.add(
        readoutGroupRef.current,
        {
          opacity: [1, 0],
          translateY: [0, 18],
          duration: 340,
          ease: 'inCubic',
        },
        4500
      );
    }

    if (skipBtnRef.current) {
      tl.add(
        skipBtnRef.current,
        {
          opacity: [1, 0],
          duration: 220,
        },
        4500
      );
    }

    if (seamLineRef.current) {
      tl.add(
        seamLineRef.current,
        {
          scaleX: [0, 1],
          opacity: [1, 1, 0],
          duration: 440,
          ease: 'outExpo',
        },
        4560
      );
    }

    if (topShutterRef.current) {
      tl.add(
        topShutterRef.current,
        {
          translateY: ['0%', '-102%'],
          duration: 720,
          ease: 'inOutQuart',
        },
        4680
      );
    }

    if (bottomShutterRef.current) {
      tl.add(
        bottomShutterRef.current,
        {
          translateY: ['0%', '102%'],
          duration: 720,
          ease: 'inOutQuart',
        },
        4680
      );
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      try {
        tl.revert();
      } catch {
        // Safe cleanup
      }
    };
  }, [visible, finishIntro, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Umar Fadahunsi portfolio"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Top Shutter Door */}
      <div
        ref={topShutterRef}
        className="absolute inset-x-0 top-0 h-1/2 border-b border-white/10 bg-[#0D0D0C] will-change-transform"
      >
        <div
          aria-hidden="true"
          className="h-full w-full opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244,241,234,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Bottom Shutter Door */}
      <div
        ref={bottomShutterRef}
        className="absolute inset-x-0 bottom-0 h-1/2 border-t border-white/10 bg-[#0D0D0C] will-change-transform"
      >
        <div
          aria-hidden="true"
          className="h-full w-full opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244,241,234,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Sweeping Horizontal Crimson Scanline */}
      <div
        ref={scanlineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-[#D91E18] opacity-0 shadow-[0_0_24px_rgba(217,30,24,0.95)] will-change-transform"
      />

      {/* Horizontal Split Ignition Seam */}
      <div
        ref={seamLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[2px] -translate-y-1/2 origin-center bg-[#D91E18] shadow-[0_0_20px_rgba(217,30,24,0.9)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Tactical Corner L-Reticles */}
      <div ref={cornerGroupRef} aria-hidden="true" className="pointer-events-none absolute inset-5 z-20 sm:inset-8">
        <span data-reticle className="absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 border-[#D91E18] opacity-0" />
        <span data-reticle className="absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 border-[#F4F1EA]/65 opacity-0" />
        <span data-reticle className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-[#F4F1EA]/65 opacity-0" />
        <span data-reticle className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-[#D91E18] opacity-0" />
      </div>

      {/* Subtle Skip Button */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkip}
        className="absolute right-6 top-6 z-40 cursor-pointer border border-white/20 bg-[#141413]/90 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#D8D4CC] transition-colors hover:border-[#D91E18] hover:text-white sm:right-9 sm:top-9"
      >
        SKIP [ESC]
      </button>

      {/* Side Tactical Coordinates */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-7 top-1/2 z-20 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.22em] text-[#8A867E] md:inline"
        style={{ writingMode: 'vertical-rl' }}
      >
        UF // 2026
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-7 top-1/2 z-20 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.22em] text-[#8A867E] md:inline"
        style={{ writingMode: 'vertical-rl' }}
      >
        LAGOS · NG
      </span>

      {/* Center Content Stack: HUD Reactor + Greeting + Readout */}
      <div className="relative z-30 flex flex-col items-center gap-6 px-6">
        {/* Concentric Jarvis-Style Vector HUD Reactor */}
        <div
          ref={hudClusterRef}
          className="relative flex h-[228px] w-[228px] items-center justify-center will-change-transform sm:h-[272px] sm:w-[272px]"
        >
          {/* Expanding Crimson Shockwave Pulse */}
          <div
            ref={shockwaveRef}
            aria-hidden="true"
            className="pointer-events-none absolute h-28 w-28 rounded-full border-2 border-[#D91E18] opacity-0 will-change-transform"
          />

          <svg viewBox="0 0 280 280" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {/* Outer Precision Drawn Circle */}
            <circle
              ref={outerDrawRef}
              cx="140"
              cy="140"
              r="120"
              fill="none"
              stroke="#F4F1EA"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="754"
              strokeDashoffset="754"
              transform="rotate(-90 140 140)"
            />

            {/* Outer Rotating Radial Tick Ring */}
            <g ref={outerRingRef} style={{ transformOrigin: '140px 140px', opacity: 0 }}>
              {Array.from({ length: TICK_COUNT }).map((_, i) => {
                const angle = (i / TICK_COUNT) * 360;
                const major = i % 3 === 0;
                const r1 = major ? 110 : 114;
                const r2 = 122;
                const rad = (angle * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1={140 + Math.cos(rad) * r1}
                    y1={140 + Math.sin(rad) * r1}
                    x2={140 + Math.cos(rad) * r2}
                    y2={140 + Math.sin(rad) * r2}
                    stroke={major ? '#D91E18' : '#F4F1EA'}
                    strokeOpacity={major ? 0.95 : 0.35}
                    strokeWidth={major ? 2 : 1}
                  />
                );
              })}
            </g>

            {/* Middle Counter-Rotating Segmented Arcs */}
            <g ref={midRingRef} style={{ transformOrigin: '140px 140px', opacity: 0 }}>
              <circle
                cx="140"
                cy="140"
                r="92"
                fill="none"
                stroke="#D91E18"
                strokeWidth="3.5"
                strokeDasharray="96 82 54 110"
                strokeLinecap="butt"
              />
              <circle
                cx="140"
                cy="140"
                r="82"
                fill="none"
                stroke="#F4F1EA"
                strokeOpacity="0.6"
                strokeWidth="1.2"
                strokeDasharray="42 46 120 40"
              />
            </g>

            {/* Inner Dashed Telemetry Ring */}
            <circle
              ref={innerRingRef}
              cx="140"
              cy="140"
              r="62"
              fill="none"
              stroke="#F4F1EA"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              style={{ transformOrigin: '140px 140px', opacity: 0 }}
            />

          </svg>

          {/* ACT B: Diamond Reticle Core */}
          <div
            ref={diamondRef}
            aria-hidden="true"
            className="pointer-events-none absolute h-[74px] w-[74px] border border-[#D91E18] bg-[#141413]/75 opacity-0 will-change-transform sm:h-[84px] sm:w-[84px]"
          />

          {/* ACT B: UF Monogram Core */}
          <div
            ref={coreLogoRef}
            className="relative z-10 flex items-center justify-center opacity-0 will-change-transform"
          >
            <MonogramUF size={44} animateOnMount={false} className="text-white" />
          </div>
        </div>

        {/* Dedicated greeting slot right beneath reactor */}
        <div className="relative flex h-10 w-full items-center justify-center">
          <div
            ref={greetingRef}
            className="font-display text-xl font-bold tracking-[0.08em] text-white opacity-0 will-change-transform sm:text-2xl"
          >
            WHAT&apos;S UP Y&apos;ALL<span className="text-[#D91E18]">!</span>
          </div>
        </div>

        {/* Minimal Tactical Boot Readout */}
        <div
          ref={readoutGroupRef}
          className="flex w-[min(78vw,320px)] flex-col gap-2.5 opacity-0 will-change-transform"
        >
          <div className="flex items-baseline justify-between font-mono text-[11px] tracking-[0.14em]">
            <span ref={stageLabelRef} className="text-[#F4F1EA]">
              {BOOT_STAGES[0]}
            </span>
            <span ref={percentRef} className="font-medium tabular-nums text-[#D91E18]">
              00%
            </span>
          </div>

          <div className="relative h-[2px] w-full bg-white/15">
            <div
              ref={progressBarRef}
              className="absolute inset-0 origin-left bg-[#D91E18] will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <p className="text-center font-mono text-[9px] tracking-[0.26em] text-[#8A867E]">
            UMAR FADAHUNSI · ENGINEER
          </p>
        </div>
      </div>
    </div>
  );
}
