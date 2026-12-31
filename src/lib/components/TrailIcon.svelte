<script lang="ts">
  import type { TrailIconName } from '../../../content/skills';

  // Small line icons for the Skill Trail: personal tags, skill branches and
  // achievement medallions. Decorative only (aria-hidden); every icon sits
  // next to a visible text label.
  let { name, size = 24 }: { name: TrailIconName; size?: number } = $props();
</script>

<svg
  class="trail-icon"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.7"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  focusable="false"
>
  {#if name === 'bike'}
    <circle cx="5.6" cy="16.4" r="3.6" />
    <circle cx="18.4" cy="16.4" r="3.6" />
    <path d="M5.6 16.4 9 10h5.2l4.2 6.4M9 10l3.2 6.4H5.6M12.2 16.4 14.2 10M8 10h3.2M14.8 7.6h3.2" />
  {:else if name === 'gamepad'}
    <path
      d="M7.4 8.4h9.2a4.4 4.4 0 0 1 4.3 5.3l-.5 2.5a2.5 2.5 0 0 1-4.5 1L14.4 15.6H9.6L8.1 17.2a2.5 2.5 0 0 1-4.5-1l-.5-2.5a4.4 4.4 0 0 1 4.3-5.3Z"
    />
    <path d="M8 10.9v3M6.5 12.4h3" />
    <circle cx="15.4" cy="11.4" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="17.4" cy="13" r="0.9" fill="currentColor" stroke="none" />
  {:else if name === 'book'}
    <rect x="6" y="2.6" width="12" height="18.8" rx="2.4" />
    <path d="M9.4 6.8h5.2M9.4 10h5.2M9.4 13.2h3.2" />
    <circle cx="16" cy="17.6" r="0.7" fill="currentColor" stroke="none" />
  {:else if name === 'web'}
    <path d="m8 7-4.6 5L8 17M16 7l4.6 5L16 17M13.5 4.2 10.5 19.8" />
  {:else if name === 'framework'}
    <path d="m12 3 8.6 4.6L12 12.2 3.4 7.6 12 3Z" />
    <path d="m4.3 12 7.7 4.1 7.7-4.1M4.3 16.3 12 20.4l7.7-4.1" />
  {:else if name === 'state'}
    <path d="M9.2 3h5.6M10 3v5.2l-4.8 8.6a2 2 0 0 0 1.8 3h10a2 2 0 0 0 1.8-3L14 8.2V3" />
    <path d="M7.4 15.2h9.2" />
  {:else if name === 'tools'}
    <path d="m12 2.4 8 4.4v9.4l-8 4.4-8-4.4V6.8l8-4.4Z" />
    <path d="M4.3 7 12 11.3 19.7 7M12 11.3v9.2" />
  {:else if name === 'shield'}
    <path d="M12 3 5 6v5.1c0 4.3 2.9 8 7 9.8 4.1-1.8 7-5.5 7-9.8V6l-7-3Z" />
    <path d="m9 12 2.1 2.1 4.1-4.3" />
  {:else if name === 'split'}
    <rect x="3.2" y="3.4" width="5.6" height="5.6" rx="1.2" />
    <rect x="15.2" y="3.4" width="5.6" height="5.6" rx="1.2" />
    <rect x="9.2" y="15" width="5.6" height="5.6" rx="1.2" />
    <path d="M6 9v3.4h12V9M12 12.4V15" />
  {:else if name === 'levelup'}
    <path d="M3.8 18.2 9.4 12l3.8 3.8 6.8-8.6" />
    <path d="M15 7.2h5v5" />
  {:else if name === 'graph'}
    <circle cx="5.2" cy="16.8" r="2.2" />
    <circle cx="12" cy="5.6" r="2.2" />
    <circle cx="18.8" cy="12.4" r="2.2" />
    <circle cx="11.4" cy="18.6" r="1.7" />
    <path d="m6.9 15.2 3.9-7.6M13.8 7.1l3.7 3.9M16.7 13.6l-3.6 3.7M7.2 16.6l2.6 1.3" />
  {:else if name === 'flag'}
    <path d="M6 21V3.8M6 4.4h11.4l-2.2 4 2.2 4H6" />
  {/if}
</svg>

<style>
  .trail-icon {
    flex: none;
    display: block;
  }
</style>
