<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { profile } from '$lib/content';
  import CursorRing from '$lib/components/CursorRing.svelte';
  import SmoothScroll from '$lib/components/SmoothScroll.svelte';
  import ScrollProgress from '$lib/components/ScrollProgress.svelte';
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
<CursorRing />
<SmoothScroll />
<ScrollProgress />

<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header {menuOpen ? 'menu-open' : ''}">
  <div class="wrap header-inner">
    <a class="wordmark" href={`${base}/`} aria-label="Harshdeep Bilaiya — home">
      <span class="monogram" aria-hidden="true">HB<span class="monogram-dot"></span></span>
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
      {#if menuOpen}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <path d="M4 4l12 12M16 4L4 16" />
        </svg>
      {:else}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <path d="M3 6h14M3 10h14M3 14h9" />
        </svg>
      {/if}
    </button>
  </div>
  <!-- Always rendered: CSS shows it when .menu-open, and @media (scripting: none)
       shows it (and hides the button) so no-JS mobile visitors can navigate. -->
  <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile">
    <div class="wrap">
      {#each nav as item}
        <a href={item.href} onclick={() => closeMenu(false)} aria-current={isCurrent(item.href) ? 'page' : undefined}>
          {item.label}
        </a>
      {/each}
    </div>
  </nav>
</header>

<main id="main" tabindex="-1">{@render children()}</main>

<footer class="site-footer">
  <div class="wrap footer-inner">
    <div>
      <p class="footer-name">{profile.name}<span class="footer-dot" aria-hidden="true"></span></p>
      <p class="footer-role">{profile.role} · {profile.location}</p>
    </div>
    <nav aria-label="Footer">
      <a href={`mailto:${profile.email}`}>Email</a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
    </nav>
    <p class="copyright">© {new Date().getFullYear()} {profile.name}. Built with SvelteKit · static site.</p>
  </div>
</footer>

<style>
  .site-header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 50;
    height: var(--header-h);
    background: rgba(5, 7, 13, 0.82);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
  }
  .site-header.menu-open {
    height: auto;
  }
  .header-inner {
    height: var(--header-h);
    display: flex;
    align-items: center;
    gap: 2rem;
  }
  .wordmark {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    min-height: 2.75rem;
    min-width: 2.75rem;
    text-decoration: none;
    font-family: var(--font-display);
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .monogram {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 10px;
    background: var(--accent);
    color: var(--accent-ink);
    font-family: var(--font-mono);
    font-size: 0.875rem;
    font-weight: 700;
  }
  .monogram-dot {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-2);
  }
  .desktop-nav {
    margin-left: auto;
    display: flex;
    gap: 1.8rem;
  }
  .desktop-nav a {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    text-decoration: none;
    font-size: 1rem;
    font-weight: 550;
    color: var(--ink-2);
    padding: 0;
  }
  .desktop-nav a::after {
    content: '';
    position: absolute;
    left: 0;
    right: 100%;
    bottom: 0;
    height: 2px;
    background: var(--accent);
    transition: right var(--dur-2) var(--ease-out);
  }
  .desktop-nav a:hover,
  .desktop-nav a[aria-current='page'] {
    color: var(--ink);
  }
  .desktop-nav a:hover::after,
  .desktop-nav a[aria-current='page']::after {
    right: 0;
  }
  .desktop-nav a[aria-current='page'] {
    color: var(--accent);
  }
  .menu-btn {
    display: none;
    margin-left: auto;
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    background: rgba(16, 26, 48, 0.6);
    color: var(--ink);
    cursor: pointer;
    align-items: center;
    justify-content: center;
  }
  .mobile-nav {
    display: none;
    border-top: 1px solid var(--border);
    background: rgba(5, 7, 13, 0.97);
    padding: 0.75rem 0 1.25rem;
  }
  .mobile-nav a {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0.8rem 0;
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.02em;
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
    }
    .site-header.menu-open .mobile-nav {
      display: block;
    }
  }
  @media (scripting: none) {
    .menu-btn {
      display: none;
    }
  }
  @media (scripting: none) and (max-width: 720px) {
    .mobile-nav {
      display: block;
    }
    /* Without JS the nav is always open: let the header flow above the page
       instead of staying fixed over (and hiding) the hero. */
    .site-header {
      position: static;
      height: auto;
    }
    main {
      padding-top: 0;
    }
  }
  .site-footer {
    border-top: 1px solid var(--border);
    margin-top: var(--space-6);
    padding: var(--space-5) 0 var(--space-6);
    position: relative;
    z-index: 1;
    background: var(--bg-2);
  }
  .footer-inner {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 3rem;
    align-items: baseline;
  }
  .footer-name {
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--ink);
    margin: 0;
  }
  .footer-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent-2);
    margin-left: 0.5rem;
    vertical-align: middle;
  }
  .footer-role {
    margin: 0;
    font-size: 1rem;
    color: var(--muted);
  }
  .site-footer nav {
    display: flex;
    gap: 1.4rem;
    margin-left: auto;
  }
  .site-footer nav a {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    text-decoration: none;
    color: var(--ink-2);
    font-size: 1rem;
    padding: 0;
  }
  .site-footer nav a:hover {
    color: var(--accent);
  }
  .copyright {
    width: 100%;
    margin: 0;
    font-size: 0.875rem;
    color: var(--muted);
  }
</style>
