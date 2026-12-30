<script lang="ts">
  import { tick } from 'svelte';
  import { profile } from '$lib/content';

  let copied = $state(false);
  let failed = $state(false);
  let timer: number | undefined;

  async function copy() {
    window.clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(profile.email);
      copied = true;
      failed = false;
    } catch {
      // Any failure (permission denied, insecure context, unsupported API):
      // reveal the readonly field below and select the address for manual copy.
      copied = false;
      failed = true;
      await tick();
      const input = document.getElementById('email-field') as HTMLInputElement | null;
      input?.focus();
      input?.select();
    }
    timer = window.setTimeout(() => {
      copied = false;
      failed = false;
    }, 4000);
  }

  function selectAll(event: MouseEvent) {
    (event.currentTarget as HTMLInputElement).select();
  }
</script>

<button type="button" class="btn copy-btn" onclick={copy} aria-label="Copy email address">Copy</button>
<!-- One live region only; the button label stays constant so nothing is announced twice. -->
<p class={failed ? 'status failed' : 'status'} role="status">
  {#if copied}Email copied to clipboard.{:else if failed}Couldn't copy automatically — the address is selected, press
    Ctrl/Cmd + C.{/if}
</p>
{#if failed}
  <input
    id="email-field"
    type="text"
    readonly
    value={profile.email}
    aria-label="Email address"
    onclick={selectAll}
  />
{/if}

<style>
  .copy-btn {
    min-height: 2.75rem;
    padding: 0.35rem 1rem;
    font-size: 0.9rem;
  }
  .status {
    flex: 1 0 100%;
    min-height: 1.5rem;
    margin: 0.15rem 0 0;
    font-size: 0.9rem;
    color: var(--accent);
    max-width: 34rem;
  }
  .status.failed {
    color: var(--warn);
  }
  input {
    flex: 1 0 100%;
    width: 100%;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 0.95rem;
    color: var(--ink);
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    padding: 0.7rem 1.1rem;
  }
</style>
