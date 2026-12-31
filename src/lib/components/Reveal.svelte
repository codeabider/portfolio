<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';

  let {
    children,
    delay = 0,
    stagger = false
  }: { children: Snippet; delay?: number; stagger?: boolean } = $props();
  let el: HTMLElement | undefined = $state();

  // Shared rAF loop: every Reveal's opacity/transform is derived from its
  // viewport position each frame — fade in from below, dim out past the top,
  // fully reversible in both scroll directions. Content is visible by default
  // in CSS, so no-JS and reduced-motion never hide anything.
  const nodes: HTMLElement[] = [];
  const decided: HTMLElement[] = [];
  const entered: HTMLElement[] = [];
  let listening = false;
  let raf = 0;
  let mountScrollY = 0;
  let restoreCheckPending = false;

  function updateNode(node: HTMLElement) {
    const vh = window.innerHeight;
    const rect = node.getBoundingClientRect();
    // A tight edge band: content fades over the last ~140px of entering and
    // leaving, so most of the viewport is always fully opaque.
    const fade = Math.min(180, Math.max(90, vh * 0.16));
    // Decide once per node: content already on screen when the page loads
    // (or restored mid-page) is fully opaque — it never "fades in", so the
    // first viewport is never half-dimmed and visible text never sits below
    // contrast thresholds. Everything else brightens as it enters.
    if (!decided.includes(node)) {
      decided.push(node);
      if (rect.top < vh) entered.push(node);
    }
    const isEntered = entered.includes(node);
    const inP = isEntered ? 1 : Math.min(1, Math.max(0, (vh - rect.top) / fade));
    const outP = Math.min(1, Math.max(0, rect.bottom / fade));
    const p = Math.min(inP, outP);
    node.style.opacity = p.toFixed(3);
    node.style.transform = inP < 1 ? `translateY(${((1 - inP) * 26).toFixed(1)}px)` : '';
  }

  // A large external scroll right after mount (SvelteKit scroll restore on
  // Back/Forward) re-decides still-undecided nodes by their restored position.
  function restoreCheck() {
    if (!restoreCheckPending) return;
    restoreCheckPending = false;
    window.removeEventListener('scroll', restoreCheck, true);
    if (Math.abs(window.scrollY - mountScrollY) < 400) return;
    const vh = window.innerHeight;
    for (const node of nodes) {
      if (decided.includes(node)) continue;
      decided.push(node);
      if (node.getBoundingClientRect().top < vh) entered.push(node);
    }
  }

  function updateAll() {
    raf = 0;
    for (const node of nodes) updateNode(node);
  }

  function schedule() {
    if (!raf && nodes.length) raf = requestAnimationFrame(updateAll);
  }

  function attach() {
    if (listening) return;
    listening = true;
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }

  function detach() {
    if (!listening) return;
    listening = false;
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('scroll', restoreCheck, true);
    restoreCheckPending = false;
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  onMount(() => {
    const node = el;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-visible');
      return;
    }
    if (!nodes.length) {
      // First node on this page: remember the mount scroll position so a
      // large restore jump can re-decide undecided nodes.
      mountScrollY = window.scrollY;
      restoreCheckPending = true;
      window.addEventListener('scroll', restoreCheck, { capture: true, passive: true });
    }
    nodes.push(node);
    attach();
    schedule();
    // The child cascade (stagger) fires once, on first visibility.
    if (stagger) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 }
      );
      observer.observe(node);
      const fallback = window.setTimeout(() => {
        if (node.getBoundingClientRect().top < window.innerHeight) node.classList.add('is-visible');
      }, 900);
      return () => {
        observer.disconnect();
        window.clearTimeout(fallback);
        nodes.splice(nodes.indexOf(node), 1);
        if (!nodes.length) {
          detach();
          decided.length = 0;
          entered.length = 0;
        }
      };
    }
    return () => {
      nodes.splice(nodes.indexOf(node), 1);
      if (!nodes.length) {
        detach();
        decided.length = 0;
        entered.length = 0;
      }
    };
  });
</script>

<div
  bind:this={el}
  class={stagger ? 'reveal stagger' : 'reveal'}
  style={`--reveal-delay: ${delay}ms`}
>
  {@render children()}
</div>
