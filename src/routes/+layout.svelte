<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { profile } from '$lib/content';
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
  let menuOpen = $state(false);
  let menuButton: HTMLButtonElement | undefined = $state();

  function isCurrent(href: string): boolean {
    const pathname = $page.url.pathname;
    return pathname === href || (href !== `${base}/` && pathname.startsWith(href));
  }

  const nav = [
    { label: 'Work', href: `${base}/projects/` },
    { label: 'Experience', href: `${base}/experience/` },
    { label: 'About', href: `${base}/about/` },
    { label: 'Contact', href: `${base}/contact/` }
  ];

  function closeMenu(returnFocus = true) {
    menuOpen = false;
    if (returnFocus) menuButton?.focus();
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && menuOpen) closeMenu();
  }

  $effect(() => {
    // Close the mobile menu on navigation (reads the store to re-run).
    if ($page.url.pathname) menuOpen = false;
  });
</script>

<svelte:window onkeydown={onKeydown} />

<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header">
  <div class="wrap header-inner">
    <a class="wordmark" href={`${base}/`} aria-label="Harshdeep Bilaiya — home">
      <span class="monogram" aria-hidden="true">HB</span>
      <span class="name">{profile.name}</span>
    </a>
    <nav class="desktop-nav" aria-label="Primary">
      {#each nav as item}
        <a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a>
      {/each}
    </nav>
    <button
      bind:this={menuButton}
      type="button"
      class="menu-btn"
      aria-expanded={menuOpen}
      aria-controls="mobile-nav"
      aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      onclick={() => (menuOpen = !menuOpen)}
    >
      <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
    </button>
  </div>
  {#if menuOpen}
    <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile">
      {#each nav as item}
        <a href={item.href} onclick={() => closeMenu(false)} aria-current={isCurrent(item.href) ? 'page' : undefined}>
          {item.label}
        </a>
      {/each}
    </nav>
  {/if}
</header>

<main id="main" tabindex="-1">{@render children()}</main>

<footer class="site-footer">
  <div class="wrap footer-inner">
    <div>
      <p class="footer-name">{profile.name}</p>
      <p class="footer-role">{profile.role} · {profile.location}</p>
    </div>
    <nav aria-label="Footer">
      <a href={`mailto:${profile.email}`}>Email</a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
    </nav>
    <p class="copyright">© {new Date().getFullYear()} {profile.name}. Built with SvelteKit, hosted on GitHub Pages.</p>
  </div>
</footer>

<style>
  .site-header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 50;
    height: var(--header-h);
    background: rgba(10, 14, 11, 0.78);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .header-inner {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 2rem;
  }
  .wordmark {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    text-decoration: none;
    font-weight: 600;
  }
  .monogram {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border-radius: 8px;
    background: var(--accent);
    color: var(--accent-ink);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 700;
  }
  .desktop-nav {
    margin-left: auto;
    display: flex;
    gap: 1.8rem;
  }
  .desktop-nav a {
    text-decoration: none;
    font-size: 0.95rem;
    color: var(--ink-2);
  }
  .desktop-nav a:hover,
  .desktop-nav a[aria-current='page'] {
    color: var(--accent);
  }
  .menu-btn {
    display: none;
    margin-left: auto;
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    background: transparent;
    color: var(--ink);
    font-size: 1.1rem;
    cursor: pointer;
  }
  .mobile-nav {
    display: none;
    border-top: 1px solid var(--border);
    background: rgba(10, 14, 11, 0.95);
    padding: 0.5rem 1.25rem 1.25rem;
  }
  .mobile-nav a {
    display: block;
    padding: 0.8rem 0;
    text-decoration: none;
    font-size: 1.1rem;
  }
  .mobile-nav a[aria-current='page'] {
    color: var(--accent);
  }
  @media (max-width: 720px) {
    .desktop-nav,
    .name {
      display: none;
    }
    .menu-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .mobile-nav {
      display: block;
    }
    .site-header {
      height: auto;
      padding: 0.6rem 0;
    }
  }
  .site-footer {
    border-top: 1px solid var(--border);
    margin-top: var(--space-5);
    padding: var(--space-4) 0 var(--space-5);
    position: relative;
    z-index: 1;
  }
  .footer-inner {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 3rem;
    align-items: baseline;
  }
  .footer-name {
    font-family: var(--font-display);
    font-size: 1.25rem;
    color: var(--ink);
    margin: 0;
  }
  .footer-role {
    margin: 0;
    font-size: 0.9rem;
  }
  .site-footer nav {
    display: flex;
    gap: 1.4rem;
    margin-left: auto;
  }
  .site-footer nav a {
    text-decoration: none;
    color: var(--ink-2);
  }
  .site-footer nav a:hover {
    color: var(--accent);
  }
  .copyright {
    width: 100%;
    margin: 0;
    font-size: 0.85rem;
    color: var(--sage-dim);
  }
</style>
