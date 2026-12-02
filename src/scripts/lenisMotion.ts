import 'lenis/dist/lenis.css';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function setupLenisAndMotion(): () => void {
  const lenis = new Lenis({
    respectReducedMotion: false,
    lerp: 0.06,
    wheelMultiplier: 1.1,
    overscroll: true,
    smoothWheel: true,
    syncTouch: true,
    syncTouchLerp: 0.075,
    touchMultiplier: 1.5,
    autoRaf: false,
    prevent: (node: Element) => Boolean(node.closest('[data-lenis-prevent], .review-lightbox.active'))
  });

  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number): void => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    const heroPhoto = document.querySelector<HTMLElement>('.hero__foto');
    if (heroPhoto) {
      gsap.to(heroPhoto, {
        yPercent: 10,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero__moldura',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    gsap.utils.toArray<HTMLElement>('.revela').forEach((el, idx) => {
      gsap.from(el, {
        y: 24,
        scale: 0.985,
        opacity: 0.92,
        duration: 0.7,
        delay: (idx % 3) * 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        }
      });
    });
  });

  const ro = new ResizeObserver(() => {
    ScrollTrigger.refresh();
  });
  ro.observe(document.body);

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector<HTMLElement>(targetId);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -84, duration: 1.15 });
    });
  });

  return () => {
    ro.disconnect();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.off('scroll', ScrollTrigger.update);
    lenis.destroy();
  };
}
