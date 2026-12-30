/**
 * Plays each client drawing (components/work/signatures) from its starting state to the finished one in the markup,
 * tied to the scroll so it also runs backwards. Each drawing also has a short encore: it plays once when the drawing
 * is finished, and again when a mouse enters the drawing or a finger taps it. Encores last under five seconds and move
 * other elements or properties than the scroll timeline does, so the two never fight.
 */
import type { Motion } from '../motion';
import { $, $$ } from './common';

type Timeline = ReturnType<Motion['gsap']['timeline']>;
type Play = (tl: Timeline, art: HTMLElement) => void;

const zones: Play = (tl, art) => {
  const dots = $$<SVGRectElement>('[data-dot]', art);
  const offset = (i: number, axis: 0 | 1) => Number(dots[i].dataset.dot?.split(',')[axis]);
  tl.from(dots, { x: (i) => offset(i, 0), y: (i) => offset(i, 1), duration: 1, ease: 'power3.inOut', stagger: 0.002 })
    .from($('[data-dots]', art), { opacity: 1, duration: 0.4 }, 0.9)
    .from($$('[data-zone]', art), { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.03 }, 0.8)
    .from($$('[data-count-zone]', art), { opacity: 0, duration: 0.2, stagger: 0.03 }, 1)
    .from($$('[data-link]', art), { opacity: 0, duration: 0.3, stagger: 0.02 }, 1.1)
    .from($('[data-path]', art), { strokeDashoffset: 1, duration: 0.8, ease: 'none' }, 1.5);
};

const rays: Play = (tl, art) => {
  tl.from($('[data-mark]', art), { rotation: -180, svgOrigin: '310 310', duration: 1.6, ease: 'power2.out' })
    .from($$('[data-ray]', art), { attr: { y1: 120, y2: 132 }, opacity: 0.25, duration: 0.3, stagger: 0.022 }, 0.1)
    .from($('[data-gauge]', art), { rotation: -40, svgOrigin: '310 310', duration: 1.6 }, 0);
};

const tasks: Play = (tl, art) => {
  const checks = $$('[data-check]', art);
  tl.from($$('[data-task]', art), { y: 90, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'power3.out' })
    .from($('[data-line]', art), { strokeDashoffset: 1, duration: 1.4, ease: 'none' }, 0.4)
    .from(checks, { scale: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.32, ease: 'back.out(2.4)' }, 0.6);
};

const threads: Play = (tl, art) => {
  tl.from($('[data-rail]', art), { strokeDashoffset: 1, duration: 0.9, ease: 'none' });
  $$('[data-post]', art).forEach((post, i) => {
    const at = 0.15 + i * 0.16;
    const svgOrigin = post.dataset.origin;
    tl.from(post, { scaleY: 0, opacity: 0, svgOrigin, duration: 0.5, ease: 'power3.out' }, at)
      .fromTo(
        post,
        { rotation: i % 2 ? -9 : 9 },
        { rotation: 0, svgOrigin, duration: 0.9, ease: 'elastic.out(1,0.5)' },
        at,
      )
      .from(
        $('[data-check]', post),
        { scale: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)' },
        1.3 + i * 0.1,
      );
  });
};

const plays: Record<string, Play> = { rays, tasks, threads, zones };

/* ---------- encores ---------- */

/** A packet travels the allowed path and every zone it crosses lights up. */
const zonesEncore: Play = (tl, art) => {
  const packet = $('[data-packet]', art);
  const zoneEls = $$('[data-zone]', art);
  const stops = ($('[data-path]', art)?.dataset.stops ?? '').split(' ').map((s) => s.split(',').map(Number));
  tl.set(packet, { x: 0, y: 0, opacity: 1 });
  stops.forEach(([x, y, zone], i) => {
    if (i) tl.to(packet, { x, y, duration: 0.42, ease: 'power1.inOut' });
    tl.fromTo(
      zoneEls[zone],
      { attr: { r: 58 } },
      { attr: { r: 65 }, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' },
      i ? '-=0.12' : 0,
    );
  });
  tl.to(packet, { opacity: 0, duration: 0.2 });
};

/** A wave runs around the gauge, twice. */
const raysEncore: Play = (tl, art) => {
  tl.to($$('[data-ray]', art), {
    strokeWidth: 19,
    duration: 0.3,
    ease: 'sine.inOut',
    stagger: { each: 0.026, repeat: 1, yoyo: true },
  }).to($('[data-mark]', art), { scale: 1.08, svgOrigin: '310 310', duration: 0.5, yoyo: true, repeat: 1 }, 0.4);
};

/** The four icons jump in the order the tasks are done. */
const tasksEncore: Play = (tl, art) => {
  tl.to($$('[data-icon]', art), {
    y: -20,
    duration: 0.26,
    ease: 'power2.out',
    stagger: { each: 0.2, repeat: 1, yoyo: true },
  }).to(
    $$('[data-check]', art),
    { rotation: 360, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(1.4)', stagger: 0.2 },
    0.2,
  );
};

/** A breeze crosses the week. */
const threadsEncore: Play = (tl, art) => {
  $$('[data-post]', art).forEach((post, i) => {
    const svgOrigin = post.dataset.origin;
    tl.to(
      $('[data-sway]', post),
      { keyframes: { rotation: [0, 7, -5, 3, -1.5, 0] }, svgOrigin, duration: 2.8, ease: 'sine.inOut' },
      i * 0.12,
    );
  });
};

const encores: Record<string, Play> = {
  rays: raysEncore,
  tasks: tasksEncore,
  threads: threadsEncore,
  zones: zonesEncore,
};

export function initSignature({ gsap }: Motion): void {
  $$('[data-signature]').forEach((section) => {
    const art = $('[data-art]', section);
    const theme = section.dataset.signature ?? '';
    const play = plays[theme];
    if (!art || !play) return;
    const main = gsap.timeline({ scrollTrigger: { trigger: art, start: 'top 85%', end: 'center 55%', scrub: 0.8 } });
    play(main, art);

    const encore = gsap.timeline({ paused: true });
    encores[theme](encore, art);
    const again = () => {
      if (main.progress() > 0.98 && !encore.isActive()) encore.restart();
    };
    let played = false;
    main.eventCallback('onComplete', () => {
      if (!played) again();
      played = true;
    });
    art.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') again();
    });
    art.addEventListener('click', again);
  });
}
