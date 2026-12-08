'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * First-view drawing. Every element marked data-fig holds CSS animations that
 * would otherwise run on load. This pauses and rewinds them, then plays each
 * figure once, the first time 20% of it is in the viewport.
 *
 * Without JavaScript the animations simply run on load, and with
 * prefers-reduced-motion the stylesheet removes them, so the page always
 * reads completely.
 */
export default function FigureMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !document.getAnimations) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const held = new Map<Element, Animation[]>();
    document.querySelectorAll('[data-fig]').forEach((figure) => {
      const animations = figure.getAnimations({ subtree: true });
      if (!animations.length) return;
      animations.forEach((animation) => {
        animation.pause();
        animation.currentTime = 0;
      });
      held.set(figure, animations);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          held.get(entry.target)?.forEach((animation) => animation.play());
          held.delete(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 },
    );
    held.forEach((_, figure) => observer.observe(figure));

    return () => {
      observer.disconnect();
      // Never leave a figure half-drawn if the effect is torn down early.
      held.forEach((animations) => animations.forEach((animation) => animation.finish()));
    };
  }, [pathname]);

  return null;
}
