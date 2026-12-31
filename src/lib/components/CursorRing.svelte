<script lang="ts">
  import { onMount } from 'svelte';

  // "Pastel pebble": a soft iris ring trails the pointer while a smaller
  // terracotta dot sits just inside it. On interactive elements the ring
  // opens up and tints; the native cursor is always kept.
  let root: HTMLDivElement | undefined = $state();
  let dot: HTMLSpanElement | undefined = $state();
  let hover = $state(false);
  let active = $state(false);

  onMount(() => {
    const wrap = root;
    const inner = dot;
    if (!wrap || !inner) return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      wrap.style.display = 'none';
      return;
    }
    wrap.classList.add('is-on');
    let x = -100;
    let y = -100;
    let dx = -100;
    let dy = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      dx += (tx - dx) * 0.42;
      dy += (ty - dy) * 0.42;
      wrap.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${active ? 0.8 : hover ? 1.75 : 1})`;
      inner.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${active ? 1.5 : hover ? 0.55 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      active = e.buttons > 0;
      hover = !!(e.target as HTMLElement)?.closest?.(
        'a, button, input, select, summary, label, [role="button"], [role="slider"]'
      );
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') active = true;
    };
    const onUp = () => {
      active = false;
    };
    const onLeave = () => {
      x = dx = tx = -100;
      y = dy = ty = -100;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  });
</script>

<div
  bind:this={root}
  class="cursor-pebble {hover ? 'is-hover' : ''} {active ? 'is-active' : ''}"
  aria-hidden="true"
>
  <span class="cursor-ring"></span>
  <span bind:this={dot} class="cursor-dot"></span>
</div>

<style>
  /* Hidden until JS confirms a fine pointer without reduced motion, so
     nothing is ever painted at the unpositioned top-left corner. */
  .cursor-pebble {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 200;
    pointer-events: none;
    will-change: transform;
  }
  .cursor-pebble:global(.is-on) {
    display: block;
  }
  .cursor-ring,
  .cursor-dot {
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 50%;
    pointer-events: none;
  }
  .cursor-ring {
    width: 30px;
    height: 30px;
    border: 1.5px solid var(--cursor-ring);
    background: transparent;
    transition:
      background-color 0.25s var(--ease-out),
      border-color 0.25s var(--ease-out);
  }
  .cursor-dot {
    width: 6px;
    height: 6px;
    background: var(--cursor-dot);
    will-change: transform;
  }
  .cursor-pebble.is-hover .cursor-ring {
    background: var(--cursor-ring-hover);
    border-color: var(--cursor-dot);
  }
  @media (pointer: coarse), (prefers-reduced-motion: reduce) {
    .cursor-pebble {
      display: none;
    }
  }
</style>
