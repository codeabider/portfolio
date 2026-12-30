<script lang="ts">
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
      // select the address in the readonly input so it can be copied by hand.
      copied = false;
      failed = true;
      const input = document.getElementById('email-field') as HTMLInputElement | null;
      input?.focus();
      input?.select();
    }
    timer = window.setTimeout(() => {
      copied = false;
      failed = false;
    }, 4000);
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
  <button type="button" class="btn" onclick={copy}>Copy email</button>
</div>
<!-- One live region only; the button label stays constant so nothing is announced twice. -->
<p class={failed ? 'status failed' : 'status'} role="status">
  {#if copied}Email copied to clipboard.{:else if failed}Couldn't copy automatically — the address is selected, press
    Ctrl/Cmd + C.{/if}
</p>

<style>
  .copy-row {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    max-width: 22rem;
  }
  input {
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
  .copy-row .btn {
    width: 100%;
  }
  .status {
    min-height: 1.5rem;
    margin: 0.6rem 0 0;
    font-size: 0.9rem;
    color: var(--accent);
    max-width: 34rem;
  }
  .status.failed {
    color: var(--warn);
  }
</style>
