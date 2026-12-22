import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { prefersReducedMotion } from '../utils/motion';

interface LayerSpec {
  id: string;
  anchorX: number;
  anchorY: number;
  radius: number;
  strengthX: number;
  strengthY: number;
  rotateFactor: number;
  skewFactor: number;
}

const LAYER_SPECS: LayerSpec[] = [
  { id: 'slab-red-upper', anchorX: 0.78, anchorY: 0.18, radius: 760, strengthX: 32, strengthY: 24, rotateFactor: 1.5, skewFactor: 1.3 },
  { id: 'slab-charcoal-step', anchorX: 0.22, anchorY: 0.34, radius: 720, strengthX: -26, strengthY: 20, rotateFactor: -1.1, skewFactor: 0.9 },
  { id: 'pixel-cutout-cluster', anchorX: 0.62, anchorY: 0.56, radius: 640, strengthX: 38, strengthY: -28, rotateFactor: 1.9, skewFactor: -1.5 },
  { id: 'slab-red-lower', anchorX: 0.14, anchorY: 0.82, radius: 780, strengthX: -32, strengthY: -22, rotateFactor: 1.3, skewFactor: 1.1 },
  { id: 'star-register-field', anchorX: 0.5, anchorY: 0.5, radius: 980, strengthX: 14, strengthY: 12, rotateFactor: 0.4, skewFactor: 0 },
];

export function GlobalGeometricField() {
  const layerRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const currentOffsets = LAYER_SPECS.reduce<Record<string, { x: number; y: number; r: number; sk: number }>>(
      (acc, spec) => {
        acc[spec.id] = { x: 0, y: 0, r: 0, sk: 0 };
        return acc;
      },
      {}
    );

    const targetOffsets = LAYER_SPECS.reduce<Record<string, { x: number; y: number; r: number; sk: number }>>(
      (acc, spec) => {
        acc[spec.id] = { x: 0, y: 0, r: 0, sk: 0 };
        return acc;
      },
      {}
    );

    let rafId: number | null = null;
    let activeReturnAnims: ReturnType<typeof animate>[] = [];
    let isPointerActive = false;

    const cancelReturnAnims = () => {
      activeReturnAnims.forEach((a) => {
        try {
          a.pause();
        } catch {
          // Safe cleanup
        }
      });
      activeReturnAnims = [];
    };

    const applyTransform = (id: string, state: { x: number; y: number; r: number; sk: number }) => {
      const el = layerRefs.current[id];
      if (!el) return;
      el.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotate(${state.r.toFixed(2)}deg) skewX(${state.sk.toFixed(2)}deg)`;
    };

    const stepFrame = () => {
      let maxDelta = 0;
      for (const spec of LAYER_SPECS) {
        const cur = currentOffsets[spec.id];
        const tgt = targetOffsets[spec.id];
        const lerp = 0.085;
        cur.x += (tgt.x - cur.x) * lerp;
        cur.y += (tgt.y - cur.y) * lerp;
        cur.r += (tgt.r - cur.r) * lerp;
        cur.sk += (tgt.sk - cur.sk) * lerp;
        applyTransform(spec.id, cur);

        maxDelta = Math.max(
          maxDelta,
          Math.abs(tgt.x - cur.x),
          Math.abs(tgt.y - cur.y),
          Math.abs(tgt.r - cur.r)
        );
      }

      if (maxDelta > 0.06 || isPointerActive) {
        rafId = window.requestAnimationFrame(stepFrame);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(stepFrame);
      }
    };

    const updateFromClientCoords = (clientX: number, clientY: number) => {
      cancelReturnAnims();
      isPointerActive = true;
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);

      for (const spec of LAYER_SPECS) {
        const ax = spec.anchorX * vw;
        const ay = spec.anchorY * vh;
        const dx = clientX - ax;
        const dy = clientY - ay;
        const dist = Math.hypot(dx, dy);
        const falloff = Math.max(0, 1 - dist / spec.radius);
        const weight = falloff * falloff;
        const nx = (clientX / vw - 0.5) * 2;
        const ny = (clientY / vh - 0.5) * 2;

        targetOffsets[spec.id] = {
          x: nx * spec.strengthX * (0.35 + weight * 0.65),
          y: ny * spec.strengthY * (0.35 + weight * 0.65),
          r: nx * spec.rotateFactor * weight,
          sk: ny * spec.skewFactor * weight,
        };
      }
      ensureLoop();
    };

    const settleToRest = () => {
      isPointerActive = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      cancelReturnAnims();

      for (const spec of LAYER_SPECS) {
        targetOffsets[spec.id] = { x: 0, y: 0, r: 0, sk: 0 };
        const cur = currentOffsets[spec.id];
        const anim = animate(cur, {
          x: 0,
          y: 0,
          r: 0,
          sk: 0,
          duration: 1100,
          ease: 'cubicBezier(0.16, 1, 0.3, 1)',
          onUpdate: () => applyTransform(spec.id, cur),
        });
        activeReturnAnims.push(anim);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updateFromClientCoords(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches.length) return;
      const touch = e.touches[0];
      updateFromClientCoords(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => settleToRest();

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', settleToRest, { passive: true });
    window.addEventListener('blur', settleToRest, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      cancelReturnAnims();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', settleToRest);
      window.removeEventListener('blur', settleToRest);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, []);

  const setRef = (id: string) => (el: HTMLElement | null) => {
    layerRefs.current[id] = el;
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[#111111]" />

      {/* Subtle architectural hairline coordinate grid across whole viewport */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F4F1EA 1px, transparent 1px), linear-gradient(to bottom, #F4F1EA 1px, transparent 1px)',
          backgroundSize: '120px 120px',
        }}
      />

      {/* Repeating small four-point star register across darker surfaces */}
      <div
        ref={setRef('star-register-field')}
        className="absolute -inset-8 will-change-transform opacity-[0.42]"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="four-point-star-grid"
              x="0"
              y="0"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M36 28C36.3 32.6 39.4 35.7 44 36C39.4 36.3 36.3 39.4 36 44C35.7 39.4 32.6 36.3 28 36C32.6 35.7 35.7 32.6 36 28Z"
                fill="#F4F1EA"
                fillOpacity="0.28"
              />
              <path
                d="M0 0H5M0 0V5"
                stroke="#D91E18"
                strokeOpacity="0.32"
                strokeWidth="0.85"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#four-point-star-grid)" />
        </svg>
      </div>

      {/* Large upper-right saturated red stepped architectural surface */}
      <div
        ref={setRef('slab-red-upper')}
        className="absolute -right-[6vw] -top-[4vh] h-[66vh] w-[58vw] max-w-[840px] will-change-transform opacity-[0.34] md:opacity-[0.42]"
      >
        <svg viewBox="0 0 600 500" className="h-full w-full" preserveAspectRatio="none">
          <path
            d="M120 0H600V380H480V440H320V500H180V400H60V240H0V110H120V0Z"
            fill="#D91E18"
          />
          <rect x="120" y="110" width="44" height="44" fill="#111111" />
          <rect x="164" y="154" width="44" height="44" fill="#111111" />
          <rect x="480" y="336" width="44" height="44" fill="#111111" />
          <rect x="524" y="292" width="32" height="32" fill="#111111" />
        </svg>
      </div>

      {/* Mid-left stepped charcoal monolithic boundary */}
      <div
        ref={setRef('slab-charcoal-step')}
        className="absolute -left-[4vw] top-[20vh] h-[58vh] w-[48vw] max-w-[700px] will-change-transform"
      >
        <svg viewBox="0 0 520 460" className="h-full w-full" preserveAspectRatio="none">
          <path
            d="M0 0H340V80H420V190H520V350H390V460H0V0Z"
            fill="#1A1A19"
            fillOpacity="0.9"
          />
          <path
            d="M0 0H340V80H420V190H520V350H390V460"
            fill="none"
            stroke="#F4F1EA"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <rect x="340" y="74" width="80" height="8" fill="#D91E18" fillOpacity="0.9" />
          <rect x="420" y="184" width="100" height="4" fill="#F4F1EA" fillOpacity="0.25" />
        </svg>
      </div>

      {/* Floating asymmetrical pixel-cutout cluster */}
      <div
        ref={setRef('pixel-cutout-cluster')}
        className="absolute right-[8vw] top-[46vh] h-[250px] w-[280px] will-change-transform opacity-[0.65] md:opacity-[0.85]"
      >
        <svg viewBox="0 0 260 240" className="h-full w-full">
          <rect x="40" y="20" width="36" height="36" fill="#D91E18" fillOpacity="0.78" />
          <rect x="76" y="56" width="36" height="36" fill="#F4F1EA" fillOpacity="0.12" />
          <rect x="112" y="56" width="72" height="36" fill="#1E1E1C" stroke="#F4F1EA" strokeOpacity="0.24" strokeWidth="1" />
          <rect x="184" y="20" width="36" height="36" fill="#D91E18" fillOpacity="0.45" />
          <rect x="112" y="128" width="36" height="36" fill="#D91E18" fillOpacity="0.95" />
          <rect x="148" y="164" width="52" height="24" fill="#1E1E1C" stroke="#D91E18" strokeOpacity="0.65" strokeWidth="1" />
          <path d="M22 140C22.4 146 26 149.6 32 150C26 150.4 22.4 154 22 160C21.6 154 18 150.4 12 150C18 149.6 21.6 146 22 140Z" fill="#F4F1EA" fillOpacity="0.65" />
        </svg>
      </div>

      {/* Lower-left saturated crimson stepped anchor */}
      <div
        ref={setRef('slab-red-lower')}
        className="absolute -bottom-[8vh] -left-[4vw] h-[46vh] w-[46vw] max-w-[680px] will-change-transform opacity-[0.28] md:opacity-[0.34]"
      >
        <svg viewBox="0 0 500 360" className="h-full w-full" preserveAspectRatio="none">
          <path
            d="M0 90H110V30H240V0H340V140H500V240H410V360H0V90Z"
            fill="#A81410"
          />
          <rect x="240" y="60" width="40" height="40" fill="#111111" />
          <rect x="280" y="100" width="40" height="40" fill="#111111" />
        </svg>
      </div>

      {/* Subtle depth vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 0%, rgba(17,17,17,0.22) 66%, rgba(17,17,17,0.58) 100%)',
        }}
      />

      {/* Film grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.04] mix-blend-screen" xmlns="http://www.w3.org/2000/svg">
        <filter id="editorial-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorial-grain)" />
      </svg>
    </div>
  );
}
