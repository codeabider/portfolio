// Shared scroll-linked two-way fade engine (Reveal.svelte + RevealProse.svelte).
// Each registered node's opacity/translateY is derived purely from its current
// viewport position on one rAF-throttled scroll listener: it fades in as it
// enters from the bottom edge (or back in from the top edge when scrolling up)
// and dims as it leaves past the top — fully reversible in both directions.
//
// Deliberately stateless: there is no "seen once" flag, so client-side route
// changes, scroll restoration and programmatic jumps can never leave a node
// stuck opaque or stuck hidden. Content is visible by default in CSS; JS only
// sets inline styles after the node is registered, so no-JS and reduced-motion
// never hide anything.

const nodes: HTMLElement[] = [];
let listening = false;
let raf = 0;

/** How far (px) content fades over as it crosses a viewport edge. */
export function fadeBand(vh: number): number {
  return Math.min(280, Math.max(160, vh * 0.3));
}

function updateNode(node: HTMLElement) {
  const vh = window.innerHeight;
  const rect = node.getBoundingClientRect();
  const fade = fadeBand(vh);
  // inP: 1 once the top is `fade` px inside the viewport (so anything in the
  // upper part of the screen is fully opaque), 0 at the bottom edge.
  const inP = Math.min(1, Math.max(0, (vh - rect.top) / fade));
  // outP: 1 until the bottom enters the top `fade` band, 0 above the viewport.
  const outP = Math.min(1, Math.max(0, rect.bottom / fade));
  const p = Math.min(inP, outP);
  node.style.opacity = p.toFixed(3);
  node.style.transform = inP < 1 ? `translateY(${((1 - inP) * 26).toFixed(1)}px)` : '';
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
  if (raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

/** Register an element for the shared fade; returns an unregister function. */
export function registerFade(node: HTMLElement): () => void {
  nodes.push(node);
  attach();
  schedule();
  // Safety net for client-side navigation: SvelteKit resets the scroll
  // position just after the new page mounts. Re-measure shortly after in
  // case that reset did not produce a frame we caught.
  const settle = window.setTimeout(schedule, 90);
  let active = true;
  return () => {
    if (!active) return;
    active = false;
    window.clearTimeout(settle);
    const i = nodes.indexOf(node);
    if (i >= 0) nodes.splice(i, 1);
    node.style.opacity = '';
    node.style.transform = '';
    if (!nodes.length) detach();
  };
}
