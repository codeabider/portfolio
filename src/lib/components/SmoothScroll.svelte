<script lang="ts">
  // Inertial wheel glide: wheel/trackpad input is animated with eased momentum
  // instead of hard wheel jumps, so long pages feel continuous. Everything
  // else stays native — touch panning, keyboard scrolling, scrollbar drags,
  // anchor jumps and programmatic (SvelteKit) scrolls are never intercepted,
  // and the whole effect is skipped for coarse pointers and reduced motion.
  $effect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let raf = 0;
    let animating = false;
    let targetY = window.scrollY;
    let lastSetY = window.scrollY;
    let last = 0;

    const clamp = (y: number) => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      return Math.min(Math.max(0, y), max);
    };

    const frame = (time: number) => {
      raf = 0;
      if (!animating) return;
      const dt = last ? Math.min(64, time - last) : 16.7;
      last = time;
      const current = window.scrollY;
      const remaining = targetY - current;
      // Exponential approach (~110ms time constant): fast start, soft stop.
      // Snap the last few px so the glide always lands exactly on target.
      if (Math.abs(remaining) < 0.5) {
        animating = false;
        last = 0;
        window.scrollTo({ top: targetY, behavior: 'instant' });
        return;
      }
      const next = Math.abs(remaining) < 4 ? targetY : current + remaining * (1 - Math.exp(-dt / 110));
      lastSetY = next;
      window.scrollTo({ top: next, behavior: 'instant' });
      raf = requestAnimationFrame(frame);
    };

    const begin = () => {
      if (!animating) {
        animating = true;
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const stopHere = () => {
      animating = false;
      last = 0;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      targetY = window.scrollY;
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
      if (!animating) targetY = window.scrollY;
      targetY = clamp(targetY + dy);
      begin();
    };

    const onScroll = () => {
      // Follow external scrolling instead of fighting it: scrollbar drags,
      // keyboard, anchor jumps and SvelteKit navigation.
      if (!animating) {
        targetY = window.scrollY;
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
