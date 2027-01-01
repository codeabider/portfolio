<script lang="ts">
  import type { GalleryItem } from '$lib/types';
  import { withBase } from '$lib/paths';

  interface Props {
    items: GalleryItem[];
    index: number | null;
    onClose: () => void;
    onNavigate: (index: number) => void;
    videoSrc?: string | null;
  }
  let { items, index, onClose, onNavigate, videoSrc = null }: Props = $props();
  let dialog: HTMLDivElement | undefined = $state();
  let previousFocus: HTMLElement | null = null;

  const current = $derived(index === null ? undefined : items[index]);
  const multiple = $derived(items.length > 1);

  function enabledFocusables(): HTMLElement[] {
    if (!dialog) return [];
    return [...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea, [tabindex]')]
      .filter((el) => !el.hasAttribute('disabled') && el.tabIndex >= 0 && el.getClientRects().length > 0);
  }

  let wasOpen = false;
  $effect(() => {
    if (index !== null) {
      const opening = !wasOpen;
      wasOpen = true;
      // Only remember the trigger on the initial open; arrow-key navigation
      // re-runs this effect with focus already inside the dialog.
      if (!previousFocus) previousFocus = document.activeElement as HTMLElement | null;
      // Lock background: inert header/footer and main's children EXCEPT the
      // backdrop itself (the lightbox renders inside <main>, so inerting
      // main would inert the dialog too).
      const inerted: Element[] = [];
      const setInert = (el: Element | null) => {
        if (el && !el.hasAttribute('inert')) {
          el.setAttribute('inert', '');
          inerted.push(el);
        }
      };
      setInert(document.querySelector('header'));
      setInert(document.querySelector('footer'));
      setInert(document.querySelector('.skip-link'));
      const main = document.querySelector('main');
      const backdrop = document.querySelector('.backdrop');
      if (main) {
        for (const child of [...main.children]) {
          if (child !== backdrop) setInert(child);
        }
      }
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      // Focus the close button on open only (not on arrow-key navigation).
      // Deferred one tick so the dialog DOM is guaranteed present.
      if (opening) {
        window.setTimeout(
          () => document.querySelector<HTMLButtonElement>('[role="dialog"] [data-close]')?.focus(),
          0
        );
      }
      return () => {
        for (const el of inerted) el.removeAttribute('inert');
        document.body.style.overflow = previousOverflow;
      };
    } else {
      wasOpen = false;
      // Return focus to the opener. Fall back to the preview trigger when
      // the opener was the body (e.g. keyboard/programmatic activation).
      if (previousFocus && previousFocus !== document.body) previousFocus.focus();
      else document.querySelector<HTMLElement>('.main-preview')?.focus();
      previousFocus = null;
    }
  });

  // Register the key handler only while open, keyed on the live index, so
  // arrow navigation and the focus trap always see current state (an
  // onMount listener would close over the initial null index).
  $effect(() => {
    if (index === null) return;
    const currentIndex = index;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onNavigate((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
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
      aria-label={multiple ? `Preview ${index + 1} of ${items.length}: ${current.alt}` : `Preview: ${current.alt}`}
      class="dialog"
    >
      <div class="toolbar">
        {#if multiple}
          <span class="counter" aria-hidden="true">{index + 1} / {items.length}</span>
          <span class="spacer" aria-hidden="true"></span>
          <button type="button" class="nav-btn" aria-label="Previous image"
            onclick={() => onNavigate((index - 1 + items.length) % items.length)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button type="button" class="nav-btn" aria-label="Next image"
            onclick={() => onNavigate((index + 1) % items.length)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        {:else}
          <span class="spacer" aria-hidden="true"></span>
        {/if}
        <button type="button" data-close class="nav-btn" aria-label="Close preview" onclick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      {#if videoSrc && index === 0}
        <video
          src={videoSrc}
          poster={withBase(current.src)}
          controls
          autoplay
          muted
          playsinline
          width={current.width}
          height={current.height}
          aria-label={current.alt}
        ></video>
      {:else}
        <img
          src={withBase(current.src)}
          srcset={current.srcSmall ? `${withBase(current.srcSmall)} ${current.srcSmallWidth ?? 720}w, ${withBase(current.src)} ${current.width}w` : undefined}
          sizes="100vw"
          width={current.width}
          height={current.height}
          alt={current.alt}
        />
      {/if}
      <p class="caption">{current.caption}</p>
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    background: var(--backdrop);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }
  .dialog {
    display: flex;
    flex-direction: column;
    width: 100%;
    /* Wider than the 1120px inline preview so "Enlarge" enlarges on desktop. */
    max-width: min(1400px, 100%);
    max-height: calc(100dvh - 2rem);
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-lift);
  }
  .toolbar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.65rem 0.8rem;
    border-bottom: 1px solid var(--border);
    flex: none;
  }
  .spacer {
    flex: 1;
  }
  .counter {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--muted);
  }
  .nav-btn {
    width: 2.75rem;
    height: 2.75rem;
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    background: var(--control-bg);
    color: var(--ink);
    cursor: pointer;
    transition:
      border-color var(--dur-2) var(--ease-out),
      color var(--dur-2) var(--ease-out);
  }
  .nav-btn svg {
    width: 1.15rem;
    height: 1.15rem;
  }
  .nav-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .nav-btn:focus-visible {
    border-radius: 50%;
  }
  .dialog img,
  .dialog video {
    display: block;
    width: 100%;
    height: auto;
    max-height: min(82vh, calc(100dvh - 10rem));
    object-fit: contain;
    background: #000;
    margin-inline: auto;
  }
  .caption {
    margin: 0;
    padding: 0.9rem 1.1rem 1.1rem;
    font-size: 0.9rem;
    color: var(--ink-2);
  }
  /* Phones (portrait or landscape): full-bleed dialog. The image takes the
     full viewport width (bigger than the inline preview) and the dialog hugs
     the content: no empty letterbox bands. In landscape, where the natural
     image is taller than the viewport, the image shrinks inside its box with
     object-fit: contain. */
  @media (max-width: 640px), (max-height: 500px) {
    .backdrop {
      padding: 0;
    }
    .dialog {
      max-width: none;
      width: 100%;
      height: auto;
      max-height: 100vh;
      max-height: 100dvh;
      border: none;
      border-radius: 0;
    }
    .dialog img {
      flex: 0 1 auto;
      min-height: 0;
      width: 100%;
      height: auto;
      max-height: none;
      object-fit: contain;
    }
  }
</style>
