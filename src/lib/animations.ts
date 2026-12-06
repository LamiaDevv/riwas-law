import { gsap, useGsapReady } from './gsap';

/**
 * Adds scroll-reveal animation to descendants marked with data-reveal.
 * Variants: "up" (default) | "fade" | "line".
 * data-parallax elements get a gentle scrub parallax.
 */
export function useScrollReveal(rootRef: React.RefObject<HTMLElement | null>) {
  useGsapReady(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const variant = el.dataset.reveal || 'up';
        if (variant === 'fade') {
          gsap.fromTo(
            el,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 1.2,
              ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 88%' },
            }
          );
        } else if (variant === 'line') {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: 'right center' },
            {
              scaleX: 1,
              duration: 1.1,
              ease: 'power3.inOut',
              scrollTrigger: { trigger: el, start: 'top 90%' },
            }
          );
        } else {
          gsap.fromTo(
            el,
            { opacity: 0, y: 44 },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 88%' },
            }
          );
        }
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const depth = parseFloat(el.dataset.parallax || '0.2');
        gsap.fromTo(
          el,
          { yPercent: -depth * 10 },
          {
            yPercent: depth * 10,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  });
}
