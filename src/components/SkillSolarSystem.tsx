import { useCallback, useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  ArrowLeft,
  ArrowRight,
  CloseSquare,
  ExportSquare,
  Pause,
  Play,
  Refresh,
  SearchZoomIn,
  SearchZoomOut,
} from 'iconsax-reactjs';
import { ORBIT_SKILLS, type OrbitSkill } from '../data/portfolio';
import { EDITORIAL_EASE, prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';
import { SkillMark } from './SkillMarks';

interface SkillSolarSystemProps {
  onSelectProject?: (projectId: string) => void;
}

type RingFilter = 'all' | 1 | 2 | 3;

const RING_RADII: Record<1 | 2 | 3, number> = {
  1: 128,
  2: 212,
  3: 298,
};

const RING_SPEEDS: Record<1 | 2 | 3, number> = {
  1: 0.56, // rad/sec (lively inner ring at 1x)
  2: -0.36, // counter-rotating middle ring
  3: 0.24, // steady outer ring
};

const RING_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Frontend',
  2: 'Backend & APIs',
  3: 'AI & Data',
};

const MIN_ZOOM = 0.6;
const MAX_ZOOM = 1.9;

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

export function SkillSolarSystem({ onSelectProject }: SkillSolarSystemProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const planetRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const ringSvgRef = useRef<SVGSVGElement | null>(null);
  const sunRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion());
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [ringFilter, setRingFilter] = useState<RingFilter>('all');
  const [wheelZoomActive, setWheelZoomActive] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoomReadout, setZoomReadout] = useState(1);

  // Mutable physics state (zero React re-renders during drag/orbit)
  const physRef = useRef({
    globalAngle: 0.35, // extra user spin offset (rad)
    ringAngles: { 1: 0, 2: 0, 3: 0 } as Record<1 | 2 | 3, number>,
    velocitySpin: 0, // flick momentum (rad/s)
    tilt: 0.44, // vertical squash ratio (0.20 edge-on .. 0.92 top-down)
    zoom: 1,
    panX: 0,
    panY: 0,
    dragging: false,
    dragMoved: false,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    pinchDist: 0,
  });

  // Refs mirroring React toggles so rAF loop stays current without restarting
  const stateMirrorRef = useRef({
    isPlaying,
    speed,
    ringFilter,
    selectedId,
    hoveredId,
  });

  useEffect(() => {
    stateMirrorRef.current = { isPlaying, speed, ringFilter, selectedId, hoveredId };
  }, [isPlaying, speed, ringFilter, selectedId, hoveredId]);

  const activeCameraAnimRef = useRef<ReturnType<typeof animate> | null>(null);

  const animateCameraTo = useCallback(
    (targetZoom: number, targetPanX: number, targetPanY: number, targetTilt?: number) => {
      activeCameraAnimRef.current?.pause();
      const phys = physRef.current;
      const goal = {
        zoom: clamp(targetZoom, MIN_ZOOM, MAX_ZOOM),
        panX: targetPanX,
        panY: targetPanY,
        tilt: targetTilt !== undefined ? clamp(targetTilt, 0.2, 0.92) : phys.tilt,
      };
      activeCameraAnimRef.current = animate(phys, {
        zoom: goal.zoom,
        panX: goal.panX,
        panY: goal.panY,
        tilt: goal.tilt,
        duration: 620,
        ease: EDITORIAL_EASE,
        onComplete: () => {
          setZoomReadout(Number(phys.zoom.toFixed(2)));
        },
      });
      setZoomReadout(Number(goal.zoom.toFixed(2)));
    },
    []
  );

  // Main 60fps orbital physics & 3D depth-sorting loop
  useEffect(() => {
    let rafId: number | null = null;
    let prevTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prevTs) / 1000);
      prevTs = now;

      const phys = physRef.current;
      const { isPlaying: playing, speed: spd, ringFilter: rf, selectedId: sel, hoveredId: hov } =
        stateMirrorRef.current;

      // Advance orbital rings when playing and not actively focused on a planet
      if (playing && !phys.dragging && !sel) {
        const mult = hov ? spd * 0.28 : spd;
        phys.ringAngles[1] += RING_SPEEDS[1] * dt * mult;
        phys.ringAngles[2] += RING_SPEEDS[2] * dt * mult;
        phys.ringAngles[3] += RING_SPEEDS[3] * dt * mult;
      }

      // Apply drag flick inertia
      if (!phys.dragging && Math.abs(phys.velocitySpin) > 0.002) {
        phys.globalAngle += phys.velocitySpin * dt;
        phys.velocitySpin *= Math.pow(0.08, dt);
      } else if (!phys.dragging) {
        phys.velocitySpin = 0;
      }

      const vw = viewportRef.current?.clientWidth ?? 900;
      const responsiveScale = vw < 520 ? 0.54 : vw < 768 ? 0.72 : vw < 1024 ? 0.86 : 1;

      // Update camera container transform
      if (sceneRef.current) {
        sceneRef.current.style.transform = `translate3d(${phys.panX.toFixed(2)}px, ${phys.panY.toFixed(2)}px, 0) scale(${(phys.zoom * responsiveScale).toFixed(4)})`;
      }

      // Update SVG orbital ring ellipses to match live camera tilt
      const svgEl = ringSvgRef.current;
      if (svgEl) {
        ([1, 2, 3] as const).forEach((ringNum) => {
          const el = svgEl.querySelector<SVGEllipseElement>(`[data-ring="${ringNum}"]`);
          if (!el) return;
          const r = RING_RADII[ringNum];
          el.setAttribute('rx', `${r}`);
          el.setAttribute('ry', `${(r * phys.tilt).toFixed(2)}`);
          const isHighlighted = rf === 'all' || rf === ringNum;
          el.setAttribute('stroke-opacity', isHighlighted ? (rf === ringNum ? '0.78' : '0.26') : '0.07');
        });
      }

      // Position central sun
      if (sunRef.current) {
        sunRef.current.style.zIndex = '100';
      }

      // Position every planet with true depth sorting, scale & opacity attenuation
      for (const skill of ORBIT_SKILLS) {
        const el = planetRefs.current[skill.id];
        if (!el) continue;
        const r = RING_RADII[skill.ring];
        const baseRad = (skill.angleOffset * Math.PI) / 180;
        const theta = baseRad + phys.ringAngles[skill.ring] + phys.globalAngle;
        const x = Math.cos(theta) * r;
        const y = Math.sin(theta) * r * phys.tilt;
        const depth = Math.sin(theta); // -1 (far back) .. +1 (front)

        const isSelected = sel === skill.id;
        const isHovered = hov === skill.id;
        const inActiveRing = rf === 'all' || rf === skill.ring;

        const baseDepthScale = 0.78 + ((depth + 1) / 2) * 0.34;
        const scale = isSelected ? 1.24 : isHovered ? baseDepthScale * 1.16 : baseDepthScale;
        const opacity = isSelected
          ? 1
          : !inActiveRing
          ? 0.14
          : sel
          ? 0.35
          : 0.56 + ((depth + 1) / 2) * 0.44;
        const zIndex = isSelected ? 260 : isHovered ? 240 : Math.round(100 + depth * 90);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = `${zIndex}`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      activeCameraAnimRef.current?.pause();
    };
  }, []);

  // Compute current planet world offset so focusing centers it cleanly
  const focusSkill = useCallback(
    (skill: OrbitSkill) => {
      const phys = physRef.current;
      const vw = viewportRef.current?.clientWidth ?? 900;
      const responsiveScale = vw < 520 ? 0.54 : vw < 768 ? 0.72 : vw < 1024 ? 0.86 : 1;
      const r = RING_RADII[skill.ring];
      const baseRad = (skill.angleOffset * Math.PI) / 180;
      const theta = baseRad + phys.ringAngles[skill.ring] + phys.globalAngle;
      const x = Math.cos(theta) * r;
      const y = Math.sin(theta) * r * phys.tilt;

      const targetZoom = vw < 640 ? 1.28 : 1.48;
      // Bias slightly left on desktop so inspector card on right has breathing room
      const biasX = vw >= 1024 ? -120 : 0;
      const targetPanX = -x * targetZoom * responsiveScale + biasX;
      const targetPanY = -y * targetZoom * responsiveScale;

      setSelectedId(skill.id);
      setRingFilter(skill.ring);
      animateCameraTo(targetZoom, targetPanX, targetPanY);
    },
    [animateCameraTo]
  );

  const resetView = useCallback(() => {
    setSelectedId(null);
    setRingFilter('all');
    physRef.current.velocitySpin = 0;
    animateCameraTo(1, 0, 0, 0.44);
  }, [animateCameraTo]);

  const handleZoomBy = (delta: number) => {
    const next = clamp(physRef.current.zoom + delta, MIN_ZOOM, MAX_ZOOM);
    animateCameraTo(next, physRef.current.panX, physRef.current.panY);
  };

  // Drag-to-orbit / tilt & pinch-zoom handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-skill-node]')) return;
    activeCameraAnimRef.current?.pause();
    const phys = physRef.current;
    phys.dragging = true;
    phys.dragMoved = false;
    phys.lastX = e.clientX;
    phys.lastY = e.clientY;
    phys.lastTime = performance.now();
    phys.velocitySpin = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const phys = physRef.current;
    if (!phys.dragging) return;
    const dx = e.clientX - phys.lastX;
    const dy = e.clientY - phys.lastY;
    const now = performance.now();
    const dt = Math.max(8, now - phys.lastTime) / 1000;

    if (Math.hypot(dx, dy) > 3) phys.dragMoved = true;

    const dAngle = dx * 0.0085;
    phys.globalAngle += dAngle;
    phys.velocitySpin = clamp(dAngle / dt, -5, 5);
    phys.tilt = clamp(phys.tilt + dy * 0.0032, 0.2, 0.92);

    phys.lastX = e.clientX;
    phys.lastY = e.clientY;
    phys.lastTime = now;
  };

  const handlePointerUp = () => {
    physRef.current.dragging = false;
  };

  // Wheel zoom: active when user holds Ctrl/Meta/Alt OR toggles "Wheel Zoom"
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (!wheelZoomActive && !e.ctrlKey && !e.metaKey && !e.altKey) return;
      e.preventDefault();
      activeCameraAnimRef.current?.pause();
      const phys = physRef.current;
      const factor = e.deltaY < 0 ? 1.1 : 0.91;
      phys.zoom = clamp(phys.zoom * factor, MIN_ZOOM, MAX_ZOOM);
      setZoomReadout(Number(phys.zoom.toFixed(2)));
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        physRef.current.pinchDist = Math.hypot(dx, dy);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && physRef.current.pinchDist > 0) {
        e.preventDefault();
        activeCameraAnimRef.current?.pause();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const ratio = dist / physRef.current.pinchDist;
        physRef.current.zoom = clamp(physRef.current.zoom * ratio, MIN_ZOOM, MAX_ZOOM);
        physRef.current.pinchDist = dist;
        setZoomReadout(Number(physRef.current.zoom.toFixed(2)));
      }
    };

    const onTouchEnd = () => {
      physRef.current.pinchDist = 0;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [wheelZoomActive]);

  const selectedSkill = selectedId ? ORBIT_SKILLS.find((s) => s.id === selectedId) ?? null : null;

  const stepSelected = (direction: -1 | 1) => {
    const idx = selectedId ? ORBIT_SKILLS.findIndex((s) => s.id === selectedId) : -1;
    const nextIdx = (idx + direction + ORBIT_SKILLS.length) % ORBIT_SKILLS.length;
    focusSkill(ORBIT_SKILLS[nextIdx]);
  };

  const cycleSpeed = () => {
    setSpeed((prev) => (prev === 0.5 ? 1 : prev === 1 ? 2 : 0.5));
  };

  return (
    <div className="mt-10">
      {/* Top Interactive Controls Bar */}
      <div className="flex flex-col justify-between gap-4 border border-white/12 bg-[#111111]/90 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:px-5">
        {/* Ring Focus Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter orbital skill rings"
          className="flex flex-wrap items-center gap-1"
        >
          {(
            [
              { id: 'all', label: 'All Orbits' },
              { id: 1, label: 'Frontend' },
              { id: 2, label: 'Backend' },
              { id: 3, label: 'AI & Data' },
            ] as const
          ).map((tab) => {
            const active = ringFilter === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setRingFilter(tab.id);
                  if (tab.id !== 'all' && selectedSkill && selectedSkill.ring !== tab.id) {
                    setSelectedId(null);
                  }
                }}
                className={`cursor-pointer whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#D91E18] text-white'
                    : 'text-[#B8B4AC] hover:bg-white/5 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Playback, Zoom & Reset Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause orbital motion' : 'Play orbital motion'}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 border border-white/15 bg-[#191918] px-2.5 text-xs text-white transition-colors hover:border-[#D91E18]"
          >
            {isPlaying ? (
              <Pause size={14} color="currentColor" variant="Linear" />
            ) : (
              <Play size={14} color="currentColor" variant="Linear" />
            )}
            <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Orbit'}</span>
          </button>

          <button
            type="button"
            onClick={cycleSpeed}
            aria-label={`Change orbital speed (currently ${speed}x)`}
            className="h-8 cursor-pointer border border-white/15 bg-[#191918] px-2.5 font-mono text-[11px] tabular-nums text-[#F4F1EA] transition-colors hover:border-[#D91E18]"
          >
            {speed}×
          </button>

          <button
            type="button"
            onClick={() => setWheelZoomActive((w) => !w)}
            aria-pressed={wheelZoomActive}
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 border px-2.5 text-xs transition-colors ${
              wheelZoomActive
                ? 'border-[#D91E18] bg-[#D91E18]/20 text-white'
                : 'border-white/15 bg-[#191918] text-[#B8B4AC] hover:text-white'
            }`}
          >
            <span>Wheel Zoom</span>
          </button>

          <div className="flex items-center border border-white/15 bg-[#191918]">
            <button
              type="button"
              onClick={() => handleZoomBy(-0.2)}
              aria-label="Zoom out"
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-white transition-colors hover:bg-[#D91E18]"
            >
              <SearchZoomOut size={15} color="currentColor" variant="Linear" />
            </button>
            <span className="w-12 text-center font-mono text-[11px] tabular-nums text-[#B8B4AC]">
              {Math.round(zoomReadout * 100)}%
            </span>
            <button
              type="button"
              onClick={() => handleZoomBy(0.2)}
              aria-label="Zoom in"
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-white transition-colors hover:bg-[#D91E18]"
            >
              <SearchZoomIn size={15} color="currentColor" variant="Linear" />
            </button>
          </div>

          <button
            type="button"
            onClick={resetView}
            aria-label="Reset solar system camera view"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 border border-white/15 bg-[#191918] px-2.5 text-xs text-[#F4F1EA] transition-colors hover:border-[#D91E18] hover:bg-[#D91E18]"
          >
            <Refresh size={14} color="currentColor" variant="Linear" />
            <span className="hidden md:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Observatory Viewport */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[460px] w-full cursor-grab overflow-hidden border-x border-b border-white/12 bg-[#0D0D0C] select-none active:cursor-grabbing sm:h-[540px] lg:h-[600px]"
        style={{
          touchAction: wheelZoomActive ? 'none' : 'pan-y',
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(217,30,24,0.14) 0%, rgba(17,17,17,0.45) 38%, rgba(11,11,10,0.96) 80%)',
        }}
        role="region"
        aria-label="Interactive solar system of Umar Fadahunsi's major technical skills. Drag to spin and tilt, zoom to inspect, click any skill node for details."
      >
        {/* Subtle Architectural Four-Point Starfield Backdrop */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
          <defs>
            <pattern id="solar-starfield" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="18" cy="24" r="0.9" fill="#F4F1EA" fillOpacity="0.45" />
              <circle cx="88" cy="14" r="0.6" fill="#F4F1EA" fillOpacity="0.3" />
              <circle cx="62" cy="76" r="1" fill="#F4F1EA" fillOpacity="0.35" />
              <circle cx="104" cy="96" r="0.7" fill="#D91E18" fillOpacity="0.55" />
              <path
                d="M38 92C38.2 94.4 39.6 95.8 42 96C39.6 96.2 38.2 97.6 38 100C37.8 97.6 36.4 96.2 34 96C36.4 95.8 37.8 94.4 38 92Z"
                fill="#F4F1EA"
                fillOpacity="0.28"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#solar-starfield)" />
        </svg>

        {/* Crosshair Calibration Guides */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-full w-px bg-white/[0.04]" />
          <div className="absolute h-px w-full bg-white/[0.04]" />
        </div>

        {/* Camera Pan/Zoom Container */}
        <div
          ref={sceneRef}
          className="absolute left-1/2 top-1/2 h-0 w-0 will-change-transform"
        >
          {/* SVG Elliptical Orbital Rings */}
          <svg
            ref={ringSvgRef}
            viewBox="-340 -340 680 680"
            className="pointer-events-none absolute left-0 top-0 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 overflow-visible"
            aria-hidden="true"
          >
            <ellipse
              data-ring="3"
              cx="0"
              cy="0"
              rx={RING_RADII[3]}
              ry={RING_RADII[3] * 0.44}
              fill="none"
              stroke="#F4F1EA"
              strokeWidth="1"
              strokeDasharray="4 6"
              strokeOpacity="0.26"
            />
            <ellipse
              data-ring="2"
              cx="0"
              cy="0"
              rx={RING_RADII[2]}
              ry={RING_RADII[2] * 0.44}
              fill="none"
              stroke="#F4F1EA"
              strokeWidth="1"
              strokeOpacity="0.26"
            />
            <ellipse
              data-ring="1"
              cx="0"
              cy="0"
              rx={RING_RADII[1]}
              ry={RING_RADII[1] * 0.44}
              fill="none"
              stroke="#D91E18"
              strokeWidth="1.2"
              strokeOpacity="0.38"
            />
          </svg>

          {/* Central Solar Core (UF Monogram Sun) */}
          <div
            ref={sunRef}
            className="pointer-events-none absolute left-0 top-0 flex h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#D91E18]/70 bg-[#141413] shadow-[0_0_64px_rgba(217,30,24,0.42)]"
            style={{
              clipPath: 'polygon(14% 0%, 86% 0%, 100% 14%, 100% 86%, 86% 100%, 14% 100%, 0% 86%, 0% 14%)',
            }}
          >
            <div className="flex flex-col items-center justify-center gap-1">
              <MonogramUF size={34} animateOnMount={false} className="text-white" />
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#B8B4AC]">
                Core
              </span>
            </div>
          </div>

          {/* Orbiting Skill Planets */}
          {ORBIT_SKILLS.map((skill) => {
            const isSelected = selectedId === skill.id;
            const isHovered = hoveredId === skill.id;

            return (
              <button
                key={skill.id}
                ref={(el) => {
                  planetRefs.current[skill.id] = el;
                }}
                type="button"
                data-skill-node
                onClick={(e) => {
                  e.stopPropagation();
                  if (selectedId === skill.id) {
                    resetView();
                  } else {
                    focusSkill(skill);
                  }
                }}
                onMouseEnter={() => setHoveredId(skill.id)}
                onMouseLeave={() => setHoveredId((h) => (h === skill.id ? null : h))}
                aria-label={`Inspect ${skill.name} (${skill.category})`}
                aria-pressed={isSelected}
                className="group absolute left-0 top-0 flex cursor-pointer flex-col items-center justify-center will-change-transform focus-visible:outline-2 focus-visible:outline-[#D91E18]"
              >
                <span
                  className={`flex items-center justify-center border transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#D91E18] bg-[#1F1413] text-white shadow-[0_0_28px_rgba(217,30,24,0.55)]'
                      : isHovered
                      ? 'border-[#D91E18] bg-[#1A1918] text-white'
                      : 'border-white/25 bg-[#151514]/95 text-[#F4F1EA]'
                  }`}
                  style={{
                    width: `${skill.size}px`,
                    height: `${skill.size}px`,
                  }}
                >
                  <SkillMark id={skill.id} size={Math.round(skill.size * 0.5)} />
                </span>

                {/* Clean Unboxed Planet Label */}
                <span
                  className={`mt-1.5 whitespace-nowrap px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide transition-colors ${
                    isSelected || isHovered
                      ? 'bg-[#D91E18] text-white'
                      : 'bg-[#111111]/85 text-[#F4F1EA]'
                  }`}
                >
                  {skill.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom-Left Subtle Legend / Interaction Hint */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-[280] flex flex-wrap items-end justify-between gap-4 sm:bottom-5 sm:left-5 sm:right-5">
          <div className="flex flex-wrap items-center gap-3 bg-[#111111]/80 px-3 py-1.5 font-mono text-[10px] text-[#B8B4AC] backdrop-blur-sm">
            <span>Drag to spin &amp; tilt</span>
            <span aria-hidden="true" className="text-[#D91E18]">·</span>
            <span>Click any planet to zoom</span>
            <span aria-hidden="true" className="text-[#D91E18] hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              {wheelZoomActive ? 'Scroll to zoom active' : 'Alt/Ctrl + Scroll to zoom'}
            </span>
          </div>

          <div className="hidden items-center gap-3 bg-[#111111]/80 px-3 py-1.5 font-mono text-[10px] text-[#B8B4AC] backdrop-blur-sm md:flex">
            {([1, 2, 3] as const).map((r) => (
              <span key={r} className="inline-flex items-center gap-1.5">
                <span
                  className={`h-1.5 w-1.5 ${r === 1 ? 'bg-[#D91E18]' : 'bg-[#F4F1EA]/70'}`}
                  aria-hidden="true"
                />
                <span>{RING_LABELS[r]}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Focused Skill Editorial Inspector Card (appears when a planet is clicked) */}
        {selectedSkill && (
          <aside
            aria-label={`${selectedSkill.name} details`}
            className="absolute inset-x-4 bottom-14 z-[300] border border-white/20 bg-[#141413]/95 p-5 text-white shadow-[0_24px_64px_rgba(0,0,0,0.72)] backdrop-blur-md sm:inset-x-auto sm:bottom-auto sm:right-5 sm:top-5 sm:w-[310px]"
          >
            <div className="h-0.5 w-full bg-[#D91E18] mb-4" aria-hidden="true" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#1B1B19]">
                  <SkillMark id={selectedSkill.id} size={22} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D91E18]">
                    {selectedSkill.category}
                  </p>
                  <h4 className="font-display text-lg font-bold leading-tight text-white">
                    {selectedSkill.name}
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={resetView}
                aria-label="Close skill inspector and reset zoom"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-white/15 text-[#B8B4AC] transition-colors hover:border-[#D91E18] hover:text-white"
              >
                <CloseSquare size={16} color="currentColor" variant="Linear" />
              </button>
            </div>

            <p className="mt-3.5 text-xs leading-[1.65] text-[#D8D4CC]">
              {selectedSkill.summary}
            </p>

            <div className="mt-4 border-t border-white/12 pt-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A867E]">
                Applied In
              </p>
              <p className="mt-1 text-xs font-medium text-[#F4F1EA]">
                {selectedSkill.usedIn.join(' · ')}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/12 pt-3.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepSelected(-1)}
                  aria-label="Previous skill planet"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-white transition-colors hover:border-[#D91E18] hover:bg-[#D91E18]"
                >
                  <ArrowLeft size={14} color="currentColor" variant="Linear" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSelected(1)}
                  aria-label="Next skill planet"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-white transition-colors hover:border-[#D91E18] hover:bg-[#D91E18]"
                >
                  <ArrowRight size={14} color="currentColor" variant="Linear" />
                </button>
              </div>

              {selectedSkill.relatedProjectId && onSelectProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(selectedSkill.relatedProjectId!)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 bg-[#D91E18] px-3 text-[11px] font-medium text-white transition-colors hover:bg-[#B81611]"
                >
                  <span>View Project</span>
                  <ExportSquare size={12} color="currentColor" variant="Linear" />
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
