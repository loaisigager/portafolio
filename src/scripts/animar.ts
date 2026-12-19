import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

export { gsap, ScrollTrigger };
export const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const conRaton = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Aparición al entrar en pantalla. Sin JS o con movimiento reducido, el contenido se ve igual. */
export function entrar(sel: string, desde: gsap.TweenVars, escalon = 0.12) {
  if (sinMovimiento) return;
  gsap.utils.toArray<HTMLElement>(sel).forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, duration: 0.8, ease: 'power3.out', delay: (i % 4) * escalon, ...desde,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

/** Inclinación 3D que sigue al ratón, con un brillo en la posición del puntero. */
export function inclinar(el: HTMLElement, grados = 7) {
  if (sinMovimiento || !conRaton) return;
  gsap.set(el, { transformPerspective: 900 });
  const x = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power2.out' });
  const y = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power2.out' });
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    y((px - 0.5) * grados * 2);
    x((0.5 - py) * grados * 2);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  });
  el.addEventListener('mouseleave', () => { x(0); y(0); });
}
