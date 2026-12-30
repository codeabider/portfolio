<script lang="ts">
  // Thin cyan scroll-progress line across the very top of the viewport.
  // Purely positional (no animation), updated on rAF from scroll/resize;
  // hidden when the page does not scroll (e.g. the 404).
  $effect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.getElementById('scroll-progress');
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    const loop = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', loop, { passive: true });
    window.addEventListener('resize', loop);
    return () => {
      window.removeEventListener('scroll', loop);
      window.removeEventListener('resize', loop);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<div id="scroll-progress" class="scroll-progress" aria-hidden="true"></div>

<style>
  .scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 60;
    background: var(--accent);
    box-shadow: 0 0 12px rgba(47, 230, 255, 0.45);
    transform: scaleX(0);
    transform-origin: 0 50%;
    pointer-events: none;
  }
</style>
