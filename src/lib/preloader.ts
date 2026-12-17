/**
 * The handshake between the preloader (components/chrome/Preloader.astro) and
 * everything that must wait for it.
 *
 * <html data-preloader> is set by the inline head script in Base.astro, before
 * first paint, on the first page of a session:
 *   "active"  the overlay is up and covers the page
 *   "reveal"  the portal is opening; entrances may play
 *   "open"    the page fills most of the screen; the overlay is nearly gone
 *   (absent)  no preloader, or it has finished
 */
export const REVEAL = 'zenova:preloader-reveal';
export const DONE = 'zenova:preloader-done';

/** Backstop only. The preloader reveals by ~4s, and Base's failsafe clears it at 8s. */
const BACKSTOP_MS = 9000;

/**
 * Resolves once the page is visible enough for entrance animations to be seen:
 * straight away unless the preloader is still "active". Mid-exit ("reveal")
 * the REVEAL event has already fired, so waiting for it would never end.
 */
export function whenRevealed(): Promise<void> {
  if (document.documentElement.dataset.preloader !== 'active') return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      clearTimeout(timer);
      removeEventListener(REVEAL, done);
      resolve();
    };
    const timer = setTimeout(done, BACKSTOP_MS);
    addEventListener(REVEAL, done, { once: true });
  });
}
