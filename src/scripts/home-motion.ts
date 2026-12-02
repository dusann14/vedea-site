import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** The motion of the home page. Runs only when the visitor accepts motion; the page is complete without it. */
export function start(): void {
  gsap.defaults({ ease: 'power3.out', duration: 0.7 });

  // The events in the window title bar pass once and the last one stays.
  const events = gsap.utils.toArray<HTMLElement>('[data-live] .ev');
  events.forEach((item, i) => gsap.delayedCall(i === 0 ? 0 : 1.6 + i * 2.2, () => events.forEach((e) => e.classList.toggle('on', e === item))));

  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    gsap.to('.hero-phone', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '[data-stage]', start: 'top 70%', end: 'bottom top', scrub: 0.6 } });
    gsap.to('.stage-box > [data-plane] .browser', { yPercent: 3, ease: 'none', scrollTrigger: { trigger: '[data-stage]', start: 'top 60%', end: 'bottom top', scrub: 0.6 } });
    gsap.fromTo('.ph.mid', { y: 26 }, { y: -14, ease: 'none', scrollTrigger: { trigger: '[data-phones]', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
  gsap.from('.ph', { autoAlpha: 0, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: '[data-phones]', start: 'top 80%', once: true } });

  // The matter in the middle, its parts around it.
  const hub = document.querySelector('[data-hub]');
  if (hub) {
    gsap.set('.hub-lines line', { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.timeline({ scrollTrigger: { trigger: hub, start: 'top 72%', once: true } })
      .from('.hub-core', { autoAlpha: 0, scale: 0.9, duration: 0.5 })
      .to('.hub-lines line', { strokeDashoffset: 0, duration: 0.6, stagger: 0.07, ease: 'power2.inOut' }, '-=0.15')
      .from('.hub-node', { autoAlpha: 0, duration: 0.4, stagger: 0.07 }, '-=0.75');
  }

  // How it works: the line fills with the scroll and each step brings its own picture.
  const root = document.querySelector<HTMLElement>('[data-process]');
  if (root) {
    const steps = gsap.utils.toArray<HTMLElement>('.step', root);
    const slots = gsap.utils.toArray<HTMLElement>('.slot', root);
    slots.forEach((slot) => slot.querySelectorAll<HTMLElement>('.row').forEach((row, i) => row.style.setProperty('--r', String(i))));
    const show = (n: number) => {
      steps.forEach((s, i) => { s.classList.toggle('active', i === n); s.classList.toggle('done', i < n); });
      slots.forEach((s, i) => s.classList.toggle('active', i === n));
    };
    steps.forEach((step, i) => ScrollTrigger.create({ trigger: step, start: 'top 55%', end: 'bottom 55%', onEnter: () => show(i), onEnterBack: () => show(i) }));
    gsap.to('.fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.querySelector('.rail'), start: 'top 55%', end: 'bottom 55%', scrub: 0.4 } });
  }

  // Security: each picture builds up the way the rule works.
  const once = (trigger: string) => ({ trigger, start: 'top 78%', once: true });
  gsap.from('[data-sec] .card', { autoAlpha: 0, y: 18, stagger: 0.09, scrollTrigger: once('[data-sec]') });
  gsap.from('.mk.on', { scale: 0, stagger: 0.035, duration: 0.35, scrollTrigger: once('.roles table') });
  gsap.from('.wall', { scaleY: 0, duration: 0.7, scrollTrigger: once('.split .wall') });
  gsap.from('.log li', { autoAlpha: 0, x: -10, stagger: 0.12, duration: 0.5, scrollTrigger: once('.log') });
  gsap.from('.box.me span', { autoAlpha: 0, y: 8, stagger: 0.1, duration: 0.45, scrollTrigger: once('.inst') });

  // Pictures change the height of the page while they load.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
