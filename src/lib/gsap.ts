import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Runs a callback after fonts + first paint, then refreshes ScrollTrigger.
 * Video/image-heavy pages need this so reveal measurements are correct.
 */
export function useGsapReady(callback: () => void | (() => void), deps: unknown[] = []) {
  useEffect(() => {
    let cleanup: (() => void) | void;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      cleanup = callback();
      ScrollTrigger.refresh();
    };

    if (document.fonts && document.fonts.status !== 'loaded') {
      document.fonts.ready.then(run);
    } else {
      const t = requestAnimationFrame(run);
      return () => {
        cancelled = true;
        cancelAnimationFrame(t);
      };
    }
    return () => {
      cancelled = true;
      if (typeof cleanup === 'function') cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
