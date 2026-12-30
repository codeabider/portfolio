<script lang="ts">
  import { onMount } from 'svelte';

  let ring: HTMLDivElement | undefined = $state();
  let active = $state(false);

  onMount(() => {
    const node = ring;
    if (!node) return;
    // Safe only on fine pointers without reduced motion. Native cursor stays.
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    active = true;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    let hover = false;
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${hover ? 1.6 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      hover = !!(e.target as HTMLElement)?.closest?.('a, button, input, select, [role="button"], summary');
    };
    const onLeave = () => {
      x = -100;
      y = -100;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  });
</script>

{#if active}
  <div bind:this={ring} class="cursor-ring" aria-hidden="true"></div>
{/if}

<style>
  .cursor-ring {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 200;
    width: 34px;
    height: 34px;
    border: 1.5px solid rgba(47, 230, 255, 0.75);
    border-radius: 50%;
    pointer-events: none;
    /* Small magenta centre dot, offset+blur free: plain ring, no halo */
    box-shadow: inset 0 0 0 4px rgba(5, 7, 13, 0.35);
    opacity: 0.9;
  }
  @media (pointer: coarse) {
    .cursor-ring {
      display: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .cursor-ring {
      display: none;
    }
  }
</style>
