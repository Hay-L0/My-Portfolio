import { animate, stagger, type AnimationParams } from 'animejs';

export const EDITORIAL_EASE = 'cubicBezier(0.16, 1, 0.3, 1)';
export const MECHANICAL_EASE = 'cubicBezier(0.25, 1, 0.5, 1)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Registers Anime.js v5 scroll-driven reveals and continuous zoom parallax.
 * Uses direct passive scroll + rAF seeking for `zoom` and IntersectionObserver
 * for one-shot reveals so every effect works reliably across phones, laptops,
 * desktops, and embedded iframes.
 */
export function registerSectionReveals(container: HTMLElement | null) {
  if (!container || prefersReducedMotion()) return () => {};

  const targets = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
  const cleanups: Array<() => void> = [];
  const zoomItems: Array<{
    el: HTMLElement;
    frameEl: HTMLElement;
    anim: ReturnType<typeof animate>;
    duration: number;
    current: number;
  }> = [];

  targets.forEach((el) => {
    const mode = el.dataset.reveal || 'rise';
    const delayVal = Math.min(Number(el.dataset.revealDelay ?? 0), 260);

    // Continuous scroll-scrubbed push-in parallax for images / visual frames
    if (mode === 'zoom') {
      const anim = animate(el, {
        scale: [1.07, 1.15],
        translateY: [-5, 6],
        duration: 1000,
        ease: 'linear',
        autoplay: false,
      });
      const frameEl = el.parentElement ?? el;
      zoomItems.push({
        el,
        frameEl,
        anim,
        duration: anim.duration || 1000,
        current: 0,
      });

      cleanups.push(() => {
        try {
          anim.revert();
        } catch {
          // Safe cleanup
        }
      });
      return;
    }

    // One-shot crisp push-in / directional reveals powered by Anime.js
    let triggered = false;
    const fromTransform: AnimationParams =
      mode === 'push'
        ? { scale: [0.92, 1], translateY: [26, 0] }
        : mode === 'left'
        ? { translateX: [-28, 0], translateY: [0, 0] }
        : mode === 'right'
        ? { translateX: [28, 0], translateY: [0, 0] }
        : { translateY: [24, 0] };

    if (mode === 'push') {
      el.style.transform = 'translate3d(0, 20px, 0) scale(0.95)';
    } else if (mode === 'left') {
      el.style.transform = 'translate3d(-20px, 0, 0)';
    } else if (mode === 'right') {
      el.style.transform = 'translate3d(20px, 0, 0)';
    } else {
      el.style.transform = 'translate3d(0, 18px, 0)';
    }
    el.style.opacity = '0.88';

    let activeAnim: ReturnType<typeof animate> | null = null;
    const runReveal = () => {
      if (triggered) return;
      triggered = true;
      activeAnim = animate(el, {
        opacity: [0.35, 1],
        ...fromTransform,
        duration: mode === 'push' ? 700 : 620,
        delay: delayVal,
        ease: EDITORIAL_EASE,
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runReveal();
            io.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);

    // If element is already inside viewport on mount, play immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      runReveal();
      io.disconnect();
    }

    cleanups.push(() => {
      io.disconnect();
      try {
        activeAnim?.revert();
      } catch {
        // Safe cleanup
      }
      el.style.transform = '';
      el.style.opacity = '';
    });
  });

  // Shared rAF loop for continuous scroll-linked zoom parallax
  if (zoomItems.length > 0) {
    let rafId = 0;

    const tickZoom = () => {
      const vh = window.innerHeight || 1;
      let keepGoing = false;

      zoomItems.forEach((item) => {
        const rect = item.frameEl.getBoundingClientRect();
        const span = vh + rect.height;
        const target = span > 0 ? Math.max(0, Math.min(1, (vh - rect.top) / span)) : 0;
        const delta = target - item.current;

        if (Math.abs(delta) > 0.0008) {
          item.current += delta * 0.18;
          keepGoing = true;
        } else {
          item.current = target;
        }
        item.anim.seek(item.duration * item.current);
      });

      rafId = keepGoing ? window.requestAnimationFrame(tickZoom) : 0;
    };

    const scheduleZoom = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tickZoom);
    };

    // Snap immediately on mount
    zoomItems.forEach((item) => {
      const rect = item.frameEl.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = vh + rect.height;
      item.current = span > 0 ? Math.max(0, Math.min(1, (vh - rect.top) / span)) : 0;
      item.anim.seek(item.duration * item.current);
    });

    window.addEventListener('scroll', scheduleZoom, { passive: true });
    window.addEventListener('resize', scheduleZoom, { passive: true });

    cleanups.push(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleZoom);
      window.removeEventListener('resize', scheduleZoom);
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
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

export interface ScrollScrubOptions {
  /** Offset ratio where progress reaches 0 (default 0.92 = when top enters lower viewport) */
  startViewportRatio?: number;
  /** Offset ratio where progress reaches 1 (default 0.25 = when element reaches upper viewport) */
  endViewportRatio?: number;
  /** Use bottom of element reaching endViewportRatio instead of element top */
  spanElementHeight?: boolean;
  /** Smoothing factor per frame (0.1–0.28, default 0.16) */
  damping?: number;
  /** Optional callback receiving normalized 0..1 smoothed progress */
  onProgress?: (progress: number) => void;
}

/**
 * Links any paused Anime.js v5 timeline or animation directly to viewport scroll
 * using smooth rAF damping. Immune to iframe/sticky observer edge cases.
 */
export function attachScrollScrub(
  triggerEl: HTMLElement | null,
  playable: { seek: (time: number) => unknown; duration?: number; revert?: () => unknown },
  options: ScrollScrubOptions = {}
) {
  if (!triggerEl || prefersReducedMotion()) return () => {};

  const {
    startViewportRatio = 0.9,
    endViewportRatio = 0.22,
    spanElementHeight = false,
    damping = 0.16,
    onProgress,
  } = options;

  const totalDuration = playable.duration || 1000;
  let targetProgress = 0;
  let currentProgress = 0;
  let rafId = 0;

  const compute = () => {
    const rect = triggerEl.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const startY = vh * startViewportRatio;
    const endY = vh * endViewportRatio;
    const travel = spanElementHeight
      ? Math.max(1, startY - endY + rect.height * 0.65)
      : Math.max(1, startY - endY);
    const raw = (startY - rect.top) / travel;
    return Math.max(0, Math.min(1, raw));
  };

  const apply = (p: number) => {
    playable.seek(totalDuration * p);
    onProgress?.(p);
  };

  const tick = () => {
    const delta = targetProgress - currentProgress;
    if (Math.abs(delta) < 0.0005) {
      currentProgress = targetProgress;
      apply(currentProgress);
      rafId = 0;
      return;
    }
    currentProgress += delta * damping;
    apply(currentProgress);
    rafId = window.requestAnimationFrame(tick);
  };

  const schedule = () => {
    targetProgress = compute();
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  };

  targetProgress = compute();
  currentProgress = targetProgress;
  apply(currentProgress);

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    try {
      playable.revert?.();
    } catch {
      // Safe cleanup
    }
  };
}

