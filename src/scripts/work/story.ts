/**
 * Screen story: marks the step whose text sits at the middle of the viewport, and CSS changes the screen on the shared
 * stage (see CaseStory.astro). Below the wide layout the classes have no effect, so nothing needs to be undone when a
 * tablet is rotated.
 */
import { $$ } from './common';

export function initStory(): void {
  $$('[data-story]').forEach((story) => {
    const texts = $$('[data-step-text]', story);
    const figs = $$('[data-step-fig]', story);
    const show = (active: number) => {
      texts.forEach((el, i) => el.classList.toggle('is-on', i === active));
      figs.forEach((el, i) => {
        el.classList.toggle('is-on', i === active);
        el.classList.toggle('is-past', i < active);
      });
    };
    show(0);
    story.classList.add('is-live');
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) show(texts.indexOf(hit.target as HTMLElement));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    texts.forEach((el) => observer.observe(el));
  });
}
