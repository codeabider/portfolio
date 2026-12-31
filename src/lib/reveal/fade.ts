// Shared scroll-linked two-way fade engine (Reveal.svelte + RevealProse.svelte).
// Each registered node's opacity/translateY is derived from its viewport
// position on one rAF-throttled scroll listener: it fades in as it enters from
// the bottom edge (or back in from the top edge when scrolling up) and dims as
// it leaves past the top — fully reversible in both scroll directions.
// Content is visible by default in CSS; JS only sets inline styles after the
// node is registered, so no-JS and reduced-motion never hide anything.

const nodes: HTMLElement[] = [];
const decided = new Set<HTMLElement>();
const entered = new Set<HTMLElement>();
let listening = false;
let raf = 0;
let mountScrollY = 0;
let restoreCheckPending = false;

/** How far (px) content fades over as it crosses a viewport edge. */
export function fadeBand(vh: number): number {
  return Math.min(280, Math.max(160, vh * 0.3));
}

function updateNode(node: HTMLElement) {
  const vh = window.innerHeight;
  const rect = node.getBoundingClientRect();
  const fade = fadeBand(vh);
  // Decide once per node: content already on screen when the page loads (or
  // restored mid-page) is fully opaque — it never "fades in", so the first
  // viewport is never half-dimmed. Everything else brightens as it enters.
  if (!decided.has(node)) {
    decided.add(node);
    if (rect.top < vh) entered.add(node);
  }
  const isEntered = entered.has(node);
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
    if (decided.has(node)) continue;
    decided.add(node);
    if (node.getBoundingClientRect().top < vh) entered.add(node);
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

/** Register an element for the shared fade; returns an unregister function. */
export function registerFade(node: HTMLElement): () => void {
  if (!nodes.length) {
    // First node on this page: remember the mount scroll position so a large
    // restore jump can re-decide undecided nodes.
    mountScrollY = window.scrollY;
    restoreCheckPending = true;
    window.addEventListener('scroll', restoreCheck, { capture: true, passive: true });
  }
  nodes.push(node);
  attach();
  schedule();
  let active = true;
  return () => {
    if (!active) return;
    active = false;
    const i = nodes.indexOf(node);
    if (i >= 0) nodes.splice(i, 1);
    decided.delete(node);
    entered.delete(node);
    node.style.opacity = '';
    node.style.transform = '';
    if (!nodes.length) {
      detach();
      decided.clear();
      entered.clear();
    }
  };
}
