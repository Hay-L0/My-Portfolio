import { animate, stagger } from 'animejs';

export const EDITORIAL_EASE = 'cubicBezier(0.16, 1, 0.3, 1)';
export const MECHANICAL_EASE = 'cubicBezier(0.25, 1, 0.5, 1)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reliable scroll reveal using IntersectionObserver to trigger crisp Anime.js v5
 * compositor entrances. Content starts readable and is NEVER trapped invisible.
 */
export function registerSectionReveals(container: HTMLElement | null) {
  if (!container || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    return () => {};
  }

  const targets = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
  const anims: ReturnType<typeof animate>[] = [];
  const revealed = new WeakSet<HTMLElement>();

  // Prepare subtle initial offset without hiding content completely
  targets.forEach((el) => {
    el.style.transform = 'translate3d(0, 18px, 0)';
    el.style.opacity = '0.92';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        if (revealed.has(el)) return;
        revealed.add(el);
        observer.unobserve(el);

        const delayVal = Number(el.dataset.revealDelay ?? 0);
        const anim = animate(el, {
          opacity: [0.35, 1],
          translateY: [22, 0],
          duration: 620,
          delay: Math.min(delayVal, 240),
          ease: EDITORIAL_EASE,
        });
        anims.push(anim);
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
    anims.forEach((a) => {
      try {
        a.revert();
      } catch {
        // Safe cleanup
      }
    });
    targets.forEach((el) => {
      el.style.transform = '';
      el.style.opacity = '';
    });
  };
}

/**
 * Runs a crisp staggered reveal for menu drawer items or modal content.
 */
export function playStaggerEntrance(elements: Element[] | NodeListOf<Element>, offsetMs = 45) {
  if (!elements.length || prefersReducedMotion()) return null;
  return animate(elements, {
    opacity: [0, 1],
    translateY: [18, 0],
    duration: 520,
    delay: stagger(offsetMs, { start: 40 }),
    ease: EDITORIAL_EASE,
  });
}
