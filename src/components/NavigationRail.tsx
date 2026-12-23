import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { CloseSquare, ExportSquare, HamburgerMenu } from 'iconsax-reactjs';
import { IDENTITY } from '../data/portfolio';
import { EDITORIAL_EASE, prefersReducedMotion } from '../utils/motion';
import { MonogramUF } from './MonogramUF';

interface NavSection {
  id: string;
  index: string;
  label: string;
  description: string;
}

const NAV_SECTIONS: NavSection[] = [
  { id: 'hero', index: '01', label: 'Installation', description: 'Scroll-driven layered datum' },
  { id: 'projects', index: '02', label: 'Projects', description: 'Selected work & case studies' },
  { id: 'practice', index: '03', label: 'Practice', description: 'Engineering principles & scope' },
  { id: 'experience', index: '04', label: 'Experience', description: 'Roles & career ledger' },
  { id: 'toolbox', index: '05', label: 'Toolbox', description: 'Verified technical stack' },
  { id: 'about', index: '06', label: 'About', description: 'Background & approach' },
  { id: 'contact', index: '07', label: 'Contact', description: 'Links & resume brief' },
];

export function NavigationRail() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Track active section and overall page scroll progress
  useEffect(() => {
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = NAV_SECTIONS[0].id;
      for (const section of NAV_SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= probe) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  // Animate drawer open/close using Anime.js
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const drawerEl = drawerRef.current;
    const backdropEl = backdropRef.current;

    if (drawerEl && backdropEl && !prefersReducedMotion()) {
      animate(backdropEl, {
        opacity: [0, 1],
        duration: 280,
        ease: EDITORIAL_EASE,
      });
      animate(drawerEl, {
        translateX: ['100%', '0%'],
        duration: 420,
        ease: EDITORIAL_EASE,
      });
      const items = drawerEl.querySelectorAll('[data-nav-item]');
      animate(items, {
        opacity: [0, 1],
        translateX: [24, 0],
        duration: 420,
        delay: stagger(45, { start: 110 }),
        ease: EDITORIAL_EASE,
      });
    }

    // Focus first link inside drawer
    const firstLink = drawerEl?.querySelector<HTMLAnchorElement>('a[data-nav-item]');
    firstLink?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    const drawerEl = drawerRef.current;
    const backdropEl = backdropRef.current;

    if (drawerEl && backdropEl && !prefersReducedMotion()) {
      animate(backdropEl, {
        opacity: [1, 0],
        duration: 220,
        ease: EDITORIAL_EASE,
      });
      animate(drawerEl, {
        translateX: ['0%', '100%'],
        duration: 260,
        ease: EDITORIAL_EASE,
        onComplete: () => {
          setMenuOpen(false);
          if (window.innerWidth >= 1024) {
            triggerRef.current?.focus();
          } else {
            mobileTriggerRef.current?.focus();
          }
        },
      });
    } else {
      setMenuOpen(false);
    }
  };

  const navigateTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (menuOpen) {
      setMenuOpen(false);
    }
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const activeSection = NAV_SECTIONS.find((s) => s.id === activeId) ?? NAV_SECTIONS[0];

  return (
    <>
      {/* Desktop Fixed 64px Vertical Right Rail */}
      <aside
        aria-label="Primary site navigation rail"
        className="fixed right-0 top-0 bottom-0 z-40 hidden w-16 flex-col items-center justify-between border-l border-white/10 bg-[#111111]/95 py-6 backdrop-blur-sm lg:flex"
      >
        {/* Crisp 4px saturated red vertical accent strip along inner edge */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-1 bg-[#D91E18]"
        />

        {/* Top: Custom monogram button */}
        <a
          href="#hero"
          onClick={(e) => navigateTo(e, 'hero')}
          className="flex h-11 w-11 items-center justify-center text-white transition-transform duration-200 hover:scale-105"
          aria-label="Return to top — Umar Fadahunsi"
        >
          <MonogramUF size={32} animateOnMount />
        </a>

        {/* Middle: Menu Toggle & Active Chapter Readout */}
        <div className="flex flex-col items-center gap-6">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            aria-expanded={menuOpen}
            aria-controls="editorial-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center border border-white/15 bg-[#191918] text-white transition-colors duration-200 hover:border-[#D91E18] hover:bg-[#D91E18]"
          >
            {menuOpen ? (
              <CloseSquare size={22} color="currentColor" variant="Linear" />
            ) : (
              <HamburgerMenu size={22} color="currentColor" variant="Linear" />
            )}
          </button>

          <div className="flex flex-col items-center gap-2.5">
            {/* Live scroll-synchronized rotating azimuth dial */}
            <svg
              viewBox="0 0 36 36"
              aria-hidden="true"
              className="h-9 w-9"
              style={{
                transform: `rotate(${Math.round(scrollProgress * 360)}deg)`,
                transition: 'transform 120ms ease-out',
              }}
            >
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(244,241,234,0.2)" strokeWidth="1" />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="#D91E18"
                strokeWidth="1.8"
                strokeDasharray="94.25"
                strokeDashoffset={94.25 * (1 - scrollProgress)}
                transform="rotate(-90 18 18)"
              />
              <line x1="18" y1="2" x2="18" y2="8" stroke="#D91E18" strokeWidth="1.8" />
              <circle cx="18" cy="18" r="2" fill="#F4F1EA" />
            </svg>
            <span className="font-mono text-[11px] font-medium tabular-nums text-[#F4F1EA]">
              {activeSection.index}
            </span>
            <div className="relative h-24 w-[2px] bg-white/15" aria-hidden="true">
              <div
                className="absolute left-0 top-0 w-full bg-[#D91E18] transition-transform duration-150 ease-out"
                style={{
                  height: '100%',
                  transformOrigin: 'top',
                  transform: `scaleY(${Math.max(0.04, scrollProgress)})`,
                }}
              />
            </div>
            <span className="font-mono text-[9px] tabular-nums text-[#8A867E]">
              {Math.round(scrollProgress * 360)}°
            </span>
          </div>
        </div>

        {/* Bottom: Rotated short identity mark */}
        <a
          href="#contact"
          onClick={(e) => navigateTo(e, 'contact')}
          className="flex h-24 items-center justify-center font-mono text-[10px] tracking-[0.22em] text-[#B8B4AC] transition-colors duration-200 hover:text-white"
          style={{ writingMode: 'vertical-rl' }}
        >
          Contact
        </a>
      </aside>

      {/* Mobile / Tablet Compact Top-Right Floating Control (well under 15% viewport height) */}
      <div className="fixed right-4 top-4 z-40 flex items-center lg:hidden">
        <button
          ref={mobileTriggerRef}
          type="button"
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          aria-expanded={menuOpen}
          aria-controls="editorial-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-12 items-center gap-2.5 border border-white/15 bg-[#111111]/95 px-3.5 text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#D91E18]"
        >
          <span className="h-5 w-1 bg-[#D91E18]" aria-hidden="true" />
          <span className="font-mono text-[11px] tabular-nums text-[#B8B4AC]">
            {activeSection.index}
          </span>
          {menuOpen ? (
            <CloseSquare size={20} color="currentColor" variant="Linear" />
          ) : (
            <HamburgerMenu size={20} color="currentColor" variant="Linear" />
          )}
        </button>
      </div>

      {/* Editorial Navigation Drawer Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          id="editorial-nav-drawer"
        >
          <div
            ref={backdropRef}
            onClick={closeMenu}
            className="absolute inset-0 bg-[#0A0A0A]/80 backdrop-blur-[2px]"
          />

          <div
            ref={drawerRef}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col justify-between border-l border-white/10 bg-[#111111] px-7 py-7 sm:px-10 sm:py-9 lg:mr-16"
          >
            {/* Top Row */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <MonogramUF size={28} animateOnMount={false} />
                <div>
                  <p className="font-display text-sm font-semibold tracking-tight text-white">
                    {IDENTITY.name}
                  </p>
                  <p className="text-xs text-[#B8B4AC]">{IDENTITY.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 text-white transition-colors hover:border-[#D91E18] hover:bg-[#D91E18]"
              >
                <CloseSquare size={20} color="currentColor" variant="Linear" />
              </button>
            </div>

            {/* Primary Navigation Links */}
            <nav aria-label="Section index" className="my-auto py-8">
              <ul className="divide-y divide-white/10">
                {NAV_SECTIONS.map((section) => {
                  const isActive = section.id === activeId;
                  return (
                    <li key={section.id}>
                      <a
                        data-nav-item
                        href={`#${section.id}`}
                        onClick={(e) => navigateTo(e, section.id)}
                        className={`group flex items-baseline justify-between py-3.5 transition-colors duration-200 ${
                          isActive ? 'text-white' : 'text-[#B8B4AC] hover:text-white'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono text-xs tabular-nums transition-colors ${
                              isActive ? 'text-[#D91E18]' : 'text-[#8A867E] group-hover:text-[#D91E18]'
                            }`}
                          >
                            {section.index}
                          </span>
                          <div>
                            <span className="font-display text-2xl font-semibold tracking-tight sm:text-[26px]">
                              {section.label}
                            </span>
                            <p className="text-xs text-[#8A867E] transition-colors group-hover:text-[#B8B4AC]">
                              {section.description}
                            </p>
                          </div>
                        </div>
                        <ExportSquare
                          size={16}
                          color="currentColor"
                          variant="Linear"
                          className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            isActive ? 'text-[#D91E18]' : 'opacity-40 group-hover:opacity-100'
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#B8B4AC]">
              <span>Editorial Engineering Index</span>
              <span className="font-mono tabular-nums text-[#8A867E]">
                Press Esc to close
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
