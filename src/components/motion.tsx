import { useEffect, useRef, useState } from 'react';

const REVEAL_SELECTOR = [
  '.eco-copy > *', '.eco-diagram', '.section-heading', '.pillar', '.service-tile', '.about-image', '.about-copy',
  '.numbers-strip > *', '.journey-head', '.journey-steps li', '.journey > .text-link',
  '.audience-section > .eyebrow', '.audience-section > h2', '.audience-row', '.connect-banner',
  '.content-section > div:first-child', '.item-list > div', '.vision-grid article', '.partnership-note',
  '.services-list details', '.process-list article', '.process-list > h3', '.contact-section > h2', '.partner-panel',
  '.contact-grid article', '.contact-pending', '.footer-grid > div',
].join(',');

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fades sections in as they scroll into view. Anything already on screen stays visible. */
export function useScrollReveal() {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    // Uses the Web Animations API so no attributes change on server-rendered markup.
    const seen = new WeakSet<Element>();
    const waiting = new WeakMap<Element, Animation>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        waiting.get(entry.target)?.play();
        waiting.delete(entry.target);
        io.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    let frame = 0;
    const scan = () => {
      frame = 0;
      const limit = window.innerHeight * 0.95;
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top < limit) return;
        let index = 0;
        let prev = el.previousElementSibling;
        while (prev && index < 4) { index += 1; prev = prev.previousElementSibling; }
        const animation = el.animate(
          [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 950, delay: index * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
        );
        animation.pause();
        waiting.set(el, animation);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(() => { if (!frame) frame = requestAnimationFrame(scan); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, []);
}

/** Counts up to a number the first time it scrolls into view. */
export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    let raf = 0;
    setShown(0);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1600);
        setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{shown}{suffix}</span>;
}

/** Mouse-led touches: a glow that follows the pointer, light inside cards and a gentle tilt on the hero photo. */
export function usePointerEffects() {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const glow = document.querySelector<HTMLElement>('.bd-pointer');
      if (glow) {
        glow.style.opacity = '1';
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      const card = e.target instanceof Element ? e.target.closest<HTMLElement>('.spot') : null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const clamp = (v: number) => Math.max(-1, Math.min(1, v));
        el.style.setProperty('--tx', clamp((e.clientX - (r.left + r.width / 2)) / window.innerWidth * 2).toFixed(3));
        el.style.setProperty('--ty', clamp((e.clientY - (r.top + r.height / 2)) / window.innerHeight * 2).toFixed(3));
      });
    };
    const onMove = (e: PointerEvent) => { last = e; if (!frame) frame = requestAnimationFrame(apply); };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); if (frame) cancelAnimationFrame(frame); };
  }, []);
}
