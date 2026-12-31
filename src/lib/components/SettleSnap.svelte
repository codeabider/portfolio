<script lang="ts">
  import { onMount } from 'svelte';
  import { installSettleSnap } from '$lib/scroll/snap';

  // Inner pages: every block wrapped in <Reveal snap> is a chapter. While
  // scrolling, chapters fade in/out (Reveal's scroll-linked opacity, which
  // only runs in the last `fade` px at each viewport edge). When scrolling
  // comes to rest with a chapter still half-faded at an edge, nudge the page
  // by the smallest amount that resolves it — either fully into view or fully
  // out — so cards never stay ghosted after a scroll stops mid-transition.
  // Reduced motion opts out (Reveal is static there, so there is no fade).
  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stop = installSettleSnap(() => {
      const vh = window.innerHeight;
      const fade = Math.min(320, Math.max(140, vh * 0.3));
      const max = Math.max(0, document.documentElement.scrollHeight - vh);
      const y = window.scrollY;
      let ghost: {
        top: number;
        bottom: number;
        opacity: number;
        move: number;
      } | null = null;
      for (const el of Array.from(document.querySelectorAll<HTMLElement>('[data-snap]'))) {
        const r = el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= vh) continue;
        const op = parseFloat(el.style.opacity || '1');
        if (!(op > 0.025 && op < 0.985)) continue;
        let move: number;
        if (r.top > vh - fade) {
          // Entering from the bottom edge: pull fully in, or push back out.
          const pullIn = r.top - (vh - fade);
          const pushOut = -(vh - r.top);
          move = Math.abs(pullIn) <= Math.abs(pushOut) ? pullIn : pushOut;
        } else if (r.bottom < fade) {
          // Leaving through the top edge: pull back in, or push fully out.
          const pullIn = r.bottom - fade;
          const pushOut = r.bottom;
          move = Math.abs(pullIn) <= Math.abs(pushOut) ? pullIn : pushOut;
        } else {
          // Inside the clear zone but still faded (e.g. a stale frame):
          // resolve to its nearest fully-visible position.
          const h = r.height;
          move = h <= vh * 0.8 ? r.top - (vh - h) / 2 : r.top - 86;
        }
        if (Math.abs(move) > 0.5 && (!ghost || op > ghost.opacity)) {
          ghost = { top: r.top, bottom: r.bottom, opacity: op, move };
        }
      }
      if (!ghost) return null;
      const target = Math.max(0, Math.min(max, y + ghost.move));
      if (Math.abs(target - y) < 2) return null;
      return { fade: ghost.opacity, targets: [Math.round(target)] };
    });
    return stop;
  });
</script>
