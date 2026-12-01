// Scroll motion for the whole site: Lenis smooth scrolling plus GSAP reveals.
// Pages read like a comic: art panels wipe in as you reach them, headings rise,
// and lists come in one item at a time.
//
// Hooks you can put in the markup:
//   data-panel           wipe a picture in from the left (data-panel="right" for the other way)
//   data-stagger         bring the children in one after another
//   data-stagger="pop"   same, but each item pops like a speech balloon
// h1 and h2 headings in <main> rise in on their own.
//
// Nothing runs for visitors who ask for reduced motion: the page stays still and fully visible.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

declare global {
  interface Window { __ojMotion?: boolean }
}

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  window.__ojMotion = true;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling. Cmd + wheel zooms the map on the home page, so leave that gesture alone.
  const lenis = new Lenis({
    autoRaf: false,
    anchors: true,
    lerp: 0.1,
    virtualScroll: ({ event }) => !(event as WheelEvent).metaKey,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const below = (el: Element) => ({ trigger: el, start: 'top 88%', once: true });

  // Comic panels: the frame wipes open and the art settles into it.
  gsap.utils.toArray<HTMLElement>('[data-panel]').forEach((panel) => {
    const fromRight = panel.dataset.panel === 'right';
    const img = panel.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: below(panel) });
    tl.fromTo(
      panel,
      { autoAlpha: 1, clipPath: fromRight ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut', clearProps: 'clipPath' },
    );
    if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' }, 0);
  });

  // Headings rise into place (not the hidden ones, and not the cards on the map).
  gsap.utils
    .toArray<HTMLElement>('main h1, main h2')
    .filter((h) => !h.closest('[data-world], [data-stagger], [data-panel]') && !h.classList.contains('sr'))
    .forEach((h) => {
      gsap.fromTo(h, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform', scrollTrigger: below(h) });
    });

  // Lists, one item at a time, as each batch scrolls into view.
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((list) => {
    const pop = list.dataset.stagger === 'pop';
    const items = [...list.children] as HTMLElement[];
    gsap.set(items, pop ? { autoAlpha: 0, scale: 0.85, y: 12 } : { autoAlpha: 0, y: 28 });
    ScrollTrigger.batch(items, {
      start: 'top 92%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: pop ? 0.5 : 0.7,
          ease: pop ? 'back.out(2.2)' : 'power3.out',
          stagger: pop ? 0.04 : 0.12,
          clearProps: 'transform',
        }),
    });
  });

  // Home page map: fade the world in, drop the pins, then show the controls.
  const world = document.querySelector<HTMLElement>('[data-world]');
  if (world) {
    const viewport = world.querySelector('[data-viewport]');
    const spots = world.querySelectorAll('[data-spot]');
    const chrome = world.querySelectorAll('[data-controls], .hint');
    gsap.timeline({ delay: 0.1 })
      .fromTo(viewport, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.1, ease: 'power2.out', clearProps: 'opacity,visibility' })
      .fromTo(spots, { scale: 0 }, { scale: 1, duration: 0.45, ease: 'back.out(3)', stagger: 0.07, clearProps: 'transform' }, '-=0.4')
      .fromTo(chrome, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', clearProps: 'opacity,visibility' }, '-=0.3');
    // clearProps hands opacity back to the map's own CSS, which hides the hint while exploring.

    // As you scroll on into the book, the night closes over the map like turning a page.
    gsap.to(world, {
      '--fade': 0.75,
      ease: 'none',
      scrollTrigger: { trigger: world, start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // Everything is set up, so hand visibility over to the animations.
  root.classList.remove('motion');
}
