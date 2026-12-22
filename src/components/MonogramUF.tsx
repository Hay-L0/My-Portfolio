import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { prefersReducedMotion } from '../utils/motion';

interface MonogramUFProps {
  className?: string;
  size?: number;
  animateOnMount?: boolean;
}

/**
 * Custom architectural UF monogram authored as clean geometric vector artwork
 * (SVGator-compatible structure with named layers for round-trip authoring).
 * Stroke entrance is orchestrated by Anime.js without conflicting CSS animations.
 */
export function MonogramUF({ className = '', size = 34, animateOnMount = true }: MonogramUFProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!animateOnMount || !svgRef.current || prefersReducedMotion()) return;
    const strokes = svgRef.current.querySelectorAll<SVGGeometryElement>('[data-draw-stroke]');
    const anims: ReturnType<typeof animate>[] = [];

    strokes.forEach((el, index) => {
      const length = el.getTotalLength();
      el.style.strokeDasharray = `${length}`;
      el.style.strokeDashoffset = `${length}`;
      const anim = animate(el, {
        strokeDashoffset: [length, 0],
        duration: 850,
        delay: 120 + index * 90,
        ease: 'cubicBezier(0.16, 1, 0.3, 1)',
      });
      anims.push(anim);
    });

    return () => {
      anims.forEach((a) => {
        try {
          a.revert();
        } catch {
          // Safe cleanup
        }
      });
    };
  }, [animateOnMount]);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Umar Fadahunsi monogram"
      role="img"
    >
      {/* Stepped outer editorial registration frame */}
      <path
        data-draw-stroke
        d="M3 3H30V10H37V37H10V30H3V3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.38"
      />
      {/* Letter U architectural path */}
      <path
        data-draw-stroke
        d="M11 11V24.5C11 26.433 12.567 28 14.5 28H17.5C19.433 28 21 26.433 21 24.5V11"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      {/* Letter F crisp Swiss stroke */}
      <path
        data-draw-stroke
        d="M25 28V11H31.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        data-draw-stroke
        d="M25 19.5H30.5"
        stroke="#D91E18"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      {/* Precision registration datum */}
      <rect x="33" y="3" width="4" height="4" fill="#D91E18" />
    </svg>
  );
}
