import { scrollBus } from './bus';

export type SettleSnapState = {
  /** Opacity (0–1) of the element that currently owns the viewport centre. */
  fade: number;
  /** Scroll positions where that element is fully in view. */
  targets: number[];
};

export type SettleSnapOptions = {
  /** Quiet time after the last scroll event before considering a snap. */
  idleMs?: number;
};

/**
 * Idle "settle snap": when scrolling stops and the element owning the viewport
 * centre is sitting half-faded, glide the page to the nearest settled position
 * for that element so nothing is ever left ghosted mid-transition. It never
 * moves the page while the user is scrolling (wheel glide, touch, keys), only
 * once the scroll has come to rest, and any new input cancels it.
 *
 * `resolve` is called on idle; return `null` to opt out (e.g. the active
 * element is fully opaque, or snapping is disabled for this layout).
 */
export function installSettleSnap(
  resolve: () => SettleSnapState | null,
  options: SettleSnapOptions = {}
): () => void {
  const idleMs = options.idleMs ?? 140;
  let timer = 0;
  let raf = 0;
  let animating = false;
  let touching = false;
  let disposed = false;

  function cancelAnim() {
    if (!animating) return;
    animating = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    scrollBus.snapping = false;
  }

  function animateTo(from: number, to: number, distance: number) {
    const duration = Math.min(520, Math.max(240, 220 + distance * 0.25));
    const t0 = performance.now();
    animating = true;
    scrollBus.snapping = true;
    const step = (now: number) => {
      if (!animating) return;
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      window.scrollTo({ top: Math.round(from + (to - from) * eased), behavior: 'instant' });
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        animating = false;
        raf = 0;
        scrollBus.snapping = false;
      }
    };
    raf = requestAnimationFrame(step);
  }

  function trySnap() {
    timer = 0;
    if (disposed || animating) return;
    if (touching || scrollBus.gliding) {
      schedule();
      return;
    }
    const state = resolve();
    if (!state || state.fade >= 0.985 || !state.targets.length) return;
    const y = window.scrollY;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let target = Math.max(0, Math.min(max, state.targets[0] ?? y));
    for (const candidate of state.targets) {
      const c = Math.max(0, Math.min(max, candidate));
      if (Math.abs(c - y) < Math.abs(target - y)) target = c;
    }
    const distance = Math.abs(target - y);
    if (distance < 2) return;
    animateTo(y, target, distance);
  }

  function schedule() {
    if (disposed) return;
    if (timer) clearTimeout(timer);
    timer = window.setTimeout(trySnap, idleMs);
  }

  const onScroll = () => {
    if (!scrollBus.snapping) schedule();
  };
  const onWheel = () => cancelAnim();
  const onTouchStart = () => {
    touching = true;
    cancelAnim();
  };
  const onTouchEnd = () => {
    touching = false;
    schedule();
  };
  const onKeyDown = () => {
    cancelAnim();
    schedule();
  };
  const onResize = () => cancelAnim();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', onResize);

  return () => {
    disposed = true;
    if (timer) clearTimeout(timer);
    cancelAnim();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('resize', onResize);
  };
}
