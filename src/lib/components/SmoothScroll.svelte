<script lang="ts">
  import { scrollBus } from '$lib/scroll/bus';

  // Inertial wheel glide: wheel/trackpad input is animated with eased momentum
  // instead of hard wheel jumps, so long pages feel continuous. Everything
  // else stays native — touch panning, keyboard scrolling, scrollbar drags,
  // anchor jumps and programmatic (SvelteKit) scrolls are never intercepted,
  // and the whole effect is skipped for coarse pointers and reduced motion.
  // Tuned light: a ~120ms time constant and a cap on how far one burst of
  // wheel input can lead the page (~0.85 viewport), so a single flick never
  // skips whole sections.
  $effect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let raf = 0;
    let animating = false;
    // posY is the float-precision animation position (source of truth):
    // Chrome floors fractional scrollTo targets, so the tail must be tracked
    // here and issued as rounded offsets or it would stall below 1px/frame.
    let posY = window.scrollY;
    let targetY = window.scrollY;
    let lastSetY = window.scrollY;
    let last = 0;
    // One wheel "gesture" (a burst of wheel/trackpad events) can lead the
    // position where it started by at most ~0.85 viewport, so a single flick
    // never skips through the whole page.
    let lastWheelAt = 0;
    let gestureStartY = window.scrollY;

    const clamp = (y: number) => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      return Math.min(Math.max(0, y), max);
    };

    const frame = (time: number) => {
      raf = 0;
      if (!animating) return;
      const dt = last ? Math.min(64, time - last) : 16.7;
      last = time;
      const remaining = targetY - posY;
      // Exponential approach (~120ms time constant): responsive and smooth,
      // landing precisely. The last few px snap onto the target so the tail
      // never stalls below one device pixel per frame.
      if (Math.abs(remaining) < 0.5) {
        animating = false;
        scrollBus.gliding = false;
        last = 0;
        posY = targetY;
        window.scrollTo({ top: targetY, behavior: 'instant' });
        return;
      }
      posY = Math.abs(remaining) < 5 ? targetY : posY + remaining * (1 - Math.exp(-dt / 120));
      lastSetY = Math.round(posY);
      window.scrollTo({ top: lastSetY, behavior: 'instant' });
      raf = requestAnimationFrame(frame);
    };

    const begin = () => {
      if (!animating) {
        animating = true;
        scrollBus.gliding = true;
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const stopHere = () => {
      animating = false;
      scrollBus.gliding = false;
      last = 0;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      targetY = window.scrollY;
      posY = window.scrollY;
      lastSetY = window.scrollY;
    };

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return; // pinch-zoom, gestures
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return; // horizontal: galleries stay native
      if (document.body.style.overflow === 'hidden') return; // lightbox open
      const dy =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;
      if (!dy) return;
      event.preventDefault();
      if (!animating) {
        // Resync from the real position: a settle-snap or native scroll may
        // have moved the page since the last glide.
        posY = window.scrollY;
        targetY = posY;
        lastSetY = posY;
      }
      // Momentum accumulates on the target, not on the lagging position, but
      // one gesture can only travel ~0.85 of a viewport from where it began.
      const now = performance.now();
      if (now - lastWheelAt > 200) gestureStartY = window.scrollY;
      lastWheelAt = now;
      const maxLead = Math.max(320, window.innerHeight * 0.85);
      targetY = Math.min(Math.max(targetY + dy, gestureStartY - maxLead), gestureStartY + maxLead);
      targetY = clamp(targetY);
      begin();
    };

    const onScroll = () => {
      // A settle-snap animation owns the scroll position right now: ignore it.
      if (scrollBus.snapping) return;
      // Follow external scrolling instead of fighting it: scrollbar drags,
      // keyboard, anchor jumps and SvelteKit navigation.
      if (!animating) {
        targetY = window.scrollY;
        posY = window.scrollY;
        lastSetY = window.scrollY;
      } else if (Math.abs(window.scrollY - lastSetY) > 3) {
        stopHere();
      }
    };

    const onKey = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowUp' ||
        event.key === 'ArrowDown' ||
        event.key === 'PageUp' ||
        event.key === 'PageDown' ||
        event.key === 'Home' ||
        event.key === 'End' ||
        event.key === ' ' ||
        event.key === 'Spacebar'
      ) {
        stopHere();
      }
    };

    const onTouch = () => stopHere();

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouch, { passive: true });
    return () => {
      stopHere();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouch);
    };
  });
</script>
