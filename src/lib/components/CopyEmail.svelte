<script lang="ts">
  import { profile } from '$lib/content';

  let copied = $state(false);
  let failed = $state(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      copied = true;
      failed = false;
    } catch {
      // Clipboard API unavailable (e.g. non-secure context): fall back to
      // selecting the address in the readonly input.
      failed = true;
      const input = document.getElementById('email-field') as HTMLInputElement | null;
      input?.select();
    }
    window.setTimeout(() => {
      copied = false;
      failed = false;
    }, 3000);
  }
</script>

<div class="copy-row">
  <input
    id="email-field"
    type="text"
    readonly
    value={profile.email}
    aria-label="Email address"
    onclick={(event) => (event.currentTarget as HTMLInputElement).select()}
  />
  <button type="button" class="btn" onclick={copy} aria-live="polite">
    {#if copied}Copied ✓{:else if failed}Select &amp; copy manually{:else}Copy email{/if}
  </button>
</div>
<p class="status" role="status" aria-live="polite">
  {#if copied}Email copied to clipboard.{/if}
  {#if failed}Clipboard unavailable — your email is selected, press Ctrl/Cmd + C.{/if}
</p>

<style>
  .copy-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    max-width: 32rem;
  }
  input {
    flex: 1 1 16rem;
    font-family: var(--font-mono);
    font-size: 0.95rem;
    color: var(--ink);
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    padding: 0.7rem 1.1rem;
  }
  .status {
    min-height: 1.4rem;
    font-size: 0.9rem;
    color: var(--accent);
  }
</style>
