<script lang="ts">
  import { onMount } from 'svelte';
  import type { GalleryItem } from '$lib/types';
  import { withBase } from '$lib/paths';

  interface Props {
    items: GalleryItem[];
    index: number | null;
    onClose: () => void;
    onNavigate: (index: number) => void;
  }
  let { items, index, onClose, onNavigate }: Props = $props();
  let dialog: HTMLDivElement | undefined = $state();
  let previousFocus: HTMLElement | null = null;

  const current = $derived(index === null ? undefined : items[index]);

  function enabledFocusables(): HTMLElement[] {
    if (!dialog) return [];
    return [...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea, [tabindex]')]
      .filter((el) => !el.hasAttribute('disabled') && el.tabIndex >= 0 && el.getClientRects().length > 0);
  }

  $effect(() => {
    if (index !== null) {
      // Only remember the trigger on the initial open; arrow-key navigation
      // re-runs this effect with focus already inside the dialog.
      if (!previousFocus) previousFocus = document.activeElement as HTMLElement | null;
      // Lock background: inert header/main/footer and prevent body scroll.
      for (const selector of ['header', 'main', 'footer']) {
        document.querySelector(selector)?.setAttribute('inert', '');
      }
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog?.querySelector<HTMLButtonElement>('[data-close]')?.focus();
      return () => {
        for (const selector of ['header', 'main', 'footer']) {
          document.querySelector(selector)?.removeAttribute('inert');
        }
        document.body.style.overflow = previousOverflow;
      };
    } else if (previousFocus) {
      previousFocus.focus();
      previousFocus = null;
    }
  });

  onMount(() => {
    const onKey = (event: KeyboardEvent) => {
      if (index === null) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((index + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((index - 1 + items.length) % items.length);
      } else if (event.key === 'Tab') {
        const focusables = enabledFocusables();
        if (!focusables.length) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeElement = document.activeElement as HTMLElement | null;
        if (!activeElement || !dialog?.contains(activeElement)) {
          // Focus escaped the dialog: pull it back inside.
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const backdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) onClose();
  };
</script>

{#if index !== null && current}
  <div class="backdrop" onclick={backdropClick} role="presentation">
    <div
      bind:this={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${index + 1} of ${items.length}: ${current.alt}`}
      class="dialog"
    >
      <div class="toolbar">
        <span class={current.kind === "screenshot" ? "badge badge-accent" : "badge"}>
          {current.kind === 'screenshot' ? 'Screenshot' : 'Illustrative preview'}
        </span>
        <span class="counter">{index + 1} / {items.length}</span>
        <button type="button" class="nav-btn" aria-label="Previous image" disabled={items.length < 2}
          onclick={() => onNavigate((index - 1 + items.length) % items.length)}>←</button>
        <button type="button" class="nav-btn" aria-label="Next image" disabled={items.length < 2}
          onclick={() => onNavigate((index + 1) % items.length)}>→</button>
        <button type="button" data-close class="nav-btn" aria-label="Close preview" onclick={onClose}>✕</button>
      </div>
      <img src={withBase(current.src)} width={current.width} height={current.height} alt={current.alt} />
      <p class="caption">{current.caption}</p>
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    background: rgba(5, 7, 6, 0.88);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }
  .dialog {
    max-width: min(1000px, 100%);
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: var(--shadow);
  }
  .toolbar {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.7rem 0.9rem;
    border-bottom: 1px solid var(--border);
  }
  .counter {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--sage);
    margin-right: auto;
  }
  .nav-btn {
    width: 2.2rem;
    height: 2.2rem;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    background: transparent;
    color: var(--ink);
    cursor: pointer;
    font-size: 1rem;
  }
  .nav-btn:hover:not(:disabled) {
    border-color: var(--accent);
    color: var(--accent);
  }
  .nav-btn:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .dialog img {
    width: 100%;
    height: auto;
    max-height: 70vh;
    object-fit: contain;
    background: var(--bg-2);
  }
  .caption {
    padding: 0.9rem 1.1rem;
    margin: 0;
    font-size: 0.9rem;
  }
</style>
