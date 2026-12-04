'use client';

import { useEffect } from 'react';

/**
 * Restrained scroll reveal. Content is fully visible without JavaScript;
 * once mounted we hide only what is still below the fold and fade it in.
 * Respects prefers-reduced-motion.
 */
export default function RevealController() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const fold = window.innerHeight * 0.92;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < fold) el.classList.add('is-visible');
    });
    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    els.filter((el) => !el.classList.contains('is-visible')).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
