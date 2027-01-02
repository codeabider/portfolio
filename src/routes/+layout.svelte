<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { onMount, type Snippet } from 'svelte';
  import { profile } from '$lib/content';
  import ScrollProgress from '$lib/components/ScrollProgress.svelte';

  let { children }: { children: Snippet } = $props();
  let menuOpen = $state(false);
  let menuButton: HTMLButtonElement | undefined = $state();
  let night = $state(false);

  const isHome = $derived($page.url.pathname === `${base}/`);

  function isCurrent(href: string): boolean {
    const pathname = $page.url.pathname;
    return pathname === href || (href !== `${base}/` && pathname.startsWith(href));
  }

  const nav = [
    { label: 'Work', href: `${base}/projects/` },
    { label: 'Experience', href: `${base}/experience/` },
    { label: 'Skills', href: `${base}/skills/` },
    { label: 'Writing', href: `${base}/writing/` },
    { label: 'About', href: `${base}/about/` },
    { label: 'Resume', href: `${base}/resume/` },
    { label: 'Contact', href: `${base}/contact/` }
  ];

  onMount(() => {
    night = document.documentElement.dataset.theme === 'night';
  });

  function toggleTheme() {
    night = !night;
    const root = document.documentElement;
    if (night) root.dataset.theme = 'night';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('theme', night ? 'night' : 'day');
    } catch {
      /* storage unavailable: the toggle still works for this page view */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', night ? '#1d1329' : '#fbf4dc');
  }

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
<ScrollProgress />

<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header {menuOpen ? 'menu-open' : ''}">
  <div class="wrap header-inner">
    <a class="wordmark" href={`${base}/`} aria-label="Harshdeep Bilaiya, home">
      <span class="monogram" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2 5 15h14L12 2Z" />
          <path d="M3 16h18" />
          <path d="M3 18c2 1 4 1 6 0s4 0 6 0 4 0 6 0" />
          <path d="M12 8l.9 1.7 1.9.2-1.4 1.3.4 1.9-1.8-1-1.8 1 .4-1.9-1.4-1.3 1.9-.2z" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span class="name">{profile.name}</span>
    </a>
    <nav class="desktop-nav" aria-label="Primary">
      {#each nav as item}
        <a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a
        >
      {/each}
    </nav>
    <button
      type="button"
      class="theme-btn"
      onclick={toggleTheme}
      aria-label={night ? 'Switch to day theme' : 'Switch to night theme'}
      title={night ? 'Switch to day theme' : 'Switch to night theme'}
    >
      {#if night}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4.2" />
          <path
            d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"
          />
        </svg>
      {:else}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M20 14.4A8.2 8.2 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" />
        </svg>
      {/if}
    </button>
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
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M4 4l12 12M16 4L4 16" />
        </svg>
      {:else}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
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
        <a
          href={item.href}
          onclick={() => closeMenu(false)}
          aria-current={isCurrent(item.href) ? 'page' : undefined}
        >
          {item.label}
        </a>
      {/each}
    </div>
  </nav>
</header>

<main id="main" tabindex="-1">{@render children()}</main>

<footer class="site-footer {isHome ? 'is-home' : ''}">
  <div class="wrap footer-inner">
    <div>
      <p class="footer-name">{profile.name}<span class="footer-dot" aria-hidden="true"></span></p>
      <p class="footer-role">{profile.role} · {profile.location}</p>
    </div>
    <nav aria-label="Footer">
      <a href={`mailto:${profile.email}`}>Email</a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      {#if profile.toptal}
        <a href={profile.toptal} target="_blank" rel="noopener noreferrer">Toptal ↗</a>
      {/if}
    </nav>
    <p class="copyright">
      © {new Date().getFullYear()}
      {profile.name}. Built with SvelteKit · static site.
    </p>
  </div>
</footer>

<style>
  .site-header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 50;
    height: var(--header-h);
    background: var(--header-bg);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
    transition: background-color var(--dur-2) var(--ease-out);
  }
  .site-header.menu-open {
    height: auto;
  }
  .header-inner {
    height: var(--header-h);
    display: flex;
    align-items: center;
    gap: 1.4rem;
  }
  .wordmark {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    min-height: 2.75rem;
    min-width: 2.75rem;
    text-decoration: none;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.15rem;
    letter-spacing: -0.01em;
  }
  .monogram {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 12px;
    background: linear-gradient(135deg, var(--pastel-peach), var(--pastel-lilac));
    color: var(--on-pastel);
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    box-shadow: inset 0 0 0 1px rgba(46, 42, 63, 0.08);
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
    font-size: 0.98rem;
    font-weight: 500;
    color: var(--ink-2);
    padding: 0;
  }
  .desktop-nav a::after {
    content: '';
    position: absolute;
    left: 0;
    right: 100%;
    bottom: 4px;
    height: 2px;
    border-radius: 2px;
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
  .theme-btn,
  .menu-btn {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    flex: none;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    background: var(--control-bg);
    color: var(--ink);
    cursor: pointer;
    align-items: center;
    justify-content: center;
    transition:
      border-color var(--dur-2) var(--ease-out),
      color var(--dur-2) var(--ease-out),
      background-color var(--dur-2) var(--ease-out);
  }
  .theme-btn {
    display: inline-flex;
  }
  .theme-btn:hover,
  .menu-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .menu-btn {
    display: none;
  }
  .mobile-nav {
    display: none;
    border-top: 1px solid var(--border);
    background: var(--mobile-nav-bg);
    padding: 0.75rem 0 1.25rem;
  }
  .mobile-nav a {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0.8rem 0;
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 1.45rem;
    font-weight: 560;
    letter-spacing: -0.015em;
  }
  .mobile-nav a[aria-current='page'] {
    color: var(--accent);
  }
  @media (max-width: 720px) {
    .header-inner {
      gap: 0.6rem;
    }
    .desktop-nav,
    .name {
      display: none;
    }
    .theme-btn {
      margin-left: auto;
    }
    .menu-btn {
      display: inline-flex;
    }
    .site-header.menu-open .mobile-nav {
      display: block;
    }
  }
  @media (scripting: none) {
    .menu-btn,
    .theme-btn {
      display: none;
    }
  }
  @media (scripting: none) and (max-width: 720px) {
    .mobile-nav {
      display: block;
    }
    /* Without JS the nav is always open: let the header flow above the page
       instead of staying fixed over (and hiding) the hero. It stays a
       positioned element so it paints above the fixed home scene. */
    .site-header {
      position: relative;
      height: auto;
      z-index: 10;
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
    z-index: 2;
    background: var(--bg-2);
    transition: background-color var(--dur-2) var(--ease-out);
  }
  /* On the home journey the footer stays inside the left text column on
     desktop so the night beach scene stays visible to the bottom edge. */
  @media (min-width: 901px) {
    .site-footer.is-home {
      width: 70vw;
      padding: 2.6rem 0 3rem;
      background: linear-gradient(90deg, var(--bg) 0%, var(--bg) 72%, transparent 100%);
    }
    .site-footer.is-home .wrap {
      width: auto;
      margin: 0;
      padding-left: max(1.25rem, calc((100vw - 1120px) / 2));
      padding-right: 2rem;
    }
    .site-footer.is-home .footer-inner {
      gap: 0.8rem 1.6rem;
    }
    .site-footer.is-home nav {
      margin-left: 0;
      width: 100%;
    }
  }
  @media (max-width: 900px) {
    /* The scene stage's veil already fades to --bg behind the footer. */
    .site-footer.is-home {
      background: transparent;
      margin-top: 0;
    }
  }
  .footer-inner {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 3rem;
    align-items: baseline;
  }
  .footer-name {
    font-family: var(--font-display);
    font-size: 1.6rem;
    font-weight: 560;
    letter-spacing: -0.015em;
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
