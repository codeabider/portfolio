<script lang="ts">
  import { onMount } from 'svelte';
  import type { JourneyController } from '$lib/scene/journey';
  import {
    DEFAULT_JOURNEY_SETTINGS,
    JOURNEY_LIMITS,
    sanitizeJourneySettings,
    type JourneySettings
  } from '$lib/scene/settings';

  // Fixed, decorative backdrop for the home page. The three.js world is
  // loaded lazily and fades in over the static poster; without JavaScript,
  // with reduced motion before load, or if WebGL is unavailable, the poster
  // is the permanent, useful composition. A small "Tune scene" panel exposes
  // the camera framing (persisted in localStorage; defaults are the approved
  // framing: camera up, zoomed out, coastal sea on the right).
  const STORE_KEY = 'journey-settings';
  const FIELDS: { key: keyof JourneySettings; label: string; hint: string }[] = [
    { key: 'height', label: 'Camera height', hint: 'further up = wider view' },
    { key: 'back', label: 'Tilt back', hint: 'camera distance behind the car' },
    { key: 'look', label: 'Look ahead', hint: 'negative = down the road' },
    { key: 'fov', label: 'Zoom (FOV)', hint: 'lower = closer' },
    { key: 'shift', label: 'Coast drift', hint: 'pan right at the sea' }
  ];

  let stage: HTMLDivElement | undefined = $state();
  let canvas: HTMLCanvasElement | undefined = $state();
  let live = $state(false);
  let tunerOpen = $state(false);
  // The framing tuner is a developer/owner tool. It stays hidden in public
  // builds unless explicitly enabled (dev mode, ?tune in the URL, or a
  // persisted opt-in flag), so it never reads as a leftover dev control.
  let tunerVisible = $state(false);
  let settings = $state<JourneySettings>({ ...DEFAULT_JOURNEY_SETTINGS });
  let controller: JourneyController | undefined;

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(settings));
    } catch {
      /* storage unavailable: tweaks still apply for this page view */
    }
  }
  function apply() {
    controller?.setSettings(settings);
    persist();
  }
  function resetSettings() {
    settings = { ...DEFAULT_JOURNEY_SETTINGS };
    apply();
  }
  function setField(key: keyof JourneySettings, raw: string) {
    settings[key] = Number(raw);
    apply();
  }

  onMount(() => {
    const st = stage;
    const cv = canvas;
    if (!st || !cv) return;
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) settings = sanitizeJourneySettings(JSON.parse(raw));
    } catch {
      /* keep defaults */
    }
    // Gate the framing tuner out of public builds. Enabling via ?tune persists
    // an opt-in flag on this device so the owner can keep tuning later.
    try {
      const params = new URLSearchParams(window.location.search);
      const enabled =
        (import.meta as { env?: { DEV?: boolean } }).env?.DEV === true ||
        params.has('tune') ||
        localStorage.getItem(`${STORE_KEY}-enabled`) === '1';
      if (params.has('tune')) localStorage.setItem(`${STORE_KEY}-enabled`, '1');
      tunerVisible = enabled;
    } catch {
      tunerVisible = (import.meta as { env?: { DEV?: boolean } }).env?.DEV === true;
    }
    let cancelled = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onLost = (event: Event) => {
      event.preventDefault();
      live = false;
      controller?.dispose();
      controller = undefined;
    };
    cv.addEventListener('webglcontextlost', onLost);
    // Defer the three.js chunk so the hero paints first.
    const timer = window.setTimeout(async () => {
      try {
        const mod = await import('$lib/scene/journey');
        if (cancelled) return;
        controller = mod.createJourney(cv, st, {
          reduced,
          settings: { ...settings },
          onReady: () => {
            if (!cancelled) live = true;
          }
        });
      } catch {
        /* No WebGL / chunk failed: the poster stays. */
      }
    }, 80);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cv.removeEventListener('webglcontextlost', onLost);
      controller?.dispose();
      controller = undefined;
    };
  });
</script>

<div class="journey-stage {live ? 'is-live' : ''}" bind:this={stage} aria-hidden="true">
  <div class="poster">
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="pj-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f9dcc2" />
          <stop offset="0.5" stop-color="#fcefd5" />
          <stop offset="1" stop-color="#f8ead0" />
        </linearGradient>
        <linearGradient id="pj-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4fc6cb" />
          <stop offset="1" stop-color="#93e4dd" />
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#pj-bg)" />
      <!-- Sea + foam at the top of the frame -->
      <path
        d="M0 0 H600 V118 C480 140 380 100 250 122 C160 136 70 112 0 132 Z"
        fill="url(#pj-sea)"
      />
      <path
        d="M0 122 C70 104 160 128 250 114 C380 94 480 132 600 110 V140 C480 160 380 124 250 144 C160 158 70 134 0 150 Z"
        fill="#7fdcd8"
        opacity="0.7"
      />
      <path
        d="M0 132 C70 116 160 142 250 128 C380 108 480 146 600 126 V168 C470 186 380 148 250 170 C160 186 70 160 0 178 Z"
        fill="#f1dcb8"
      />
      <!-- Patchwork fields -->
      <path d="M0 190 L162 158 L238 292 L0 322 Z" fill="#f2d78f" />
      <path d="M162 158 L392 128 L498 238 L238 292 Z" fill="#c4e6cf" />
      <path d="M392 128 L600 150 L600 322 L498 238 Z" fill="#f6c8c8" />
      <path d="M0 322 L238 292 L318 452 L0 498 Z" fill="#dcd0f5" />
      <path d="M498 238 L600 322 L600 502 L424 456 Z" fill="#a9d9a2" />
      <path d="M318 452 L424 456 L600 502 L534 600 L250 600 Z" fill="#9ad3a0" />
      <path d="M238 292 L498 238 L424 456 L318 452 Z" fill="#9ad3a0" />
      <!-- Trees -->
      <g>
        <rect x="64" y="228" width="6" height="18" rx="2" fill="#b98a6c" />
        <circle cx="67" cy="214" r="20" fill="#8fca96" />
        <circle cx="50" cy="196" r="12" fill="#f3b3c6" />
        <rect x="478" y="196" width="6" height="18" rx="2" fill="#b98a6c" />
        <circle cx="481" cy="182" r="18" fill="#6fb88f" />
        <polygon points="548,214 568,258 528,258" fill="#7cc49a" />
        <rect x="544" y="256" width="8" height="14" rx="2" fill="#b98a6c" />
        <polygon points="30,352 52,400 8,400" fill="#79c29b" />
        <rect x="25" y="398" width="9" height="14" rx="2" fill="#b98a6c" />
        <polygon points="88,360 108,404 68,404" fill="#8ad0a4" />
        <circle cx="420" cy="332" r="17" fill="#eac2ee" />
        <rect x="417" y="344" width="6" height="15" rx="2" fill="#b98a6c" />
        <circle cx="474" cy="392" r="21" fill="#9dd4a3" />
        <circle cx="520" cy="428" r="15" fill="#7cc49a" />
        <polygon points="540,462 560,506 520,506" fill="#6fb88f" />
        <circle cx="446" cy="516" r="18" fill="#f7ccb8" />
        <circle cx="62" cy="478" r="16" fill="#8fca96" />
        <circle cx="104" cy="522" r="22" fill="#84c190" />
        <circle cx="192" cy="548" r="14" fill="#f3b3c6" />
      </g>
      <!-- Winding country road -->
      <path
        d="M330 640 C312 548 196 520 236 430 C270 352 404 372 380 276 C360 194 260 182 336 96"
        fill="none"
        stroke="#c3bfcd"
        stroke-width="52"
        stroke-linecap="round"
      />
      <path
        d="M330 640 C312 548 196 520 236 430 C270 352 404 372 380 276 C360 194 260 182 336 96"
        fill="none"
        stroke="#fff6e4"
        stroke-width="3.5"
        stroke-dasharray="18 16"
        stroke-linecap="round"
      />
      <!-- Car, top view, parked at the start of the journey -->
      <g transform="translate(304 508) rotate(6)">
        <ellipse cx="6" cy="10" rx="36" ry="60" fill="#2a1533" opacity="0.16" />
        <rect x="-33" y="-44" width="10" height="24" rx="4" fill="#3a2c4e" />
        <rect x="23" y="-44" width="10" height="24" rx="4" fill="#3a2c4e" />
        <rect x="-33" y="22" width="10" height="24" rx="4" fill="#3a2c4e" />
        <rect x="23" y="22" width="10" height="24" rx="4" fill="#3a2c4e" />
        <rect x="-31" y="-60" width="62" height="120" rx="17" fill="#ef8a76" />
        <rect x="-22" y="-64" width="18" height="10" rx="4" fill="#ffe6a6" />
        <rect x="4" y="-64" width="18" height="10" rx="4" fill="#ffe6a6" />
        <rect x="-22" y="55" width="18" height="9" rx="4" fill="#e5677a" />
        <rect x="4" y="55" width="18" height="9" rx="4" fill="#e5677a" />
        <rect x="-6" y="-60" width="12" height="34" rx="4" fill="#fff4e2" />
        <rect x="-23" y="-19" width="46" height="50" rx="11" fill="#3b2a4a" />
        <rect x="-17" y="-13" width="34" height="38" rx="8" fill="#fff4e2" />
        <rect x="-5" y="-13" width="10" height="38" fill="#ef8a76" />
        <rect x="-25" y="62" width="50" height="9" rx="4" fill="#fff4e2" />
      </g>
      <!-- Soft sun -->
      <circle cx="118" cy="84" r="30" fill="#fff1c4" opacity="0.95" />
      <circle cx="118" cy="84" r="52" fill="#ffe2a0" opacity="0.28" />
    </svg>
  </div>
  <canvas bind:this={canvas} class="webgl"></canvas>
  <div class="grade grade-dawn"></div>
  <div class="grade grade-dusk"></div>
  <div class="grade grade-night"></div>
  <div class="stars"></div>
  <div class="orb orb-sun"></div>
  <div class="orb orb-moon"></div>
  <div class="veil"></div>
</div>

{#if tunerVisible}
<div class="scene-tuner">
  <div id="scene-tuner-panel" class="tuner-panel" hidden={!tunerOpen}>
    <p class="tuner-title">Scene framing</p>
    {#each FIELDS as field}
      <label class="tuner-row" for={`tuner-${field.key}`}>
        <span class="tuner-name">{field.label}<small>{field.hint}</small></span>
        <output>{settings[field.key]}</output>
      </label>
      <input
        id={`tuner-${field.key}`}
        type="range"
        min={JOURNEY_LIMITS[field.key].min}
        max={JOURNEY_LIMITS[field.key].max}
        step={JOURNEY_LIMITS[field.key].step}
        value={settings[field.key]}
        oninput={(event) => setField(field.key, event.currentTarget.value)}
      />
    {/each}
    <div class="tuner-actions">
      <button type="button" class="tuner-reset" onclick={resetSettings}>Reset to defaults</button>
      <span class="tuner-note">Saved on this device</span>
    </div>
  </div>
  <button
    type="button"
    class="tuner-toggle"
    aria-expanded={tunerOpen}
    aria-controls="scene-tuner-panel"
    aria-label="Tune scene framing"
    onclick={() => (tunerOpen = !tunerOpen)}
  >
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2.2" />
      <circle cx="9" cy="17" r="2.2" />
    </svg>
    <span>Tune scene</span>
  </button>
</div>
{/if}

<style>
  .journey-stage {
    --dawn: 1;
    --dusk: 0;
    --night: 0;
    --sun-x: 14%;
    --sun-y: 60%;
    --sun-o: 1;
    --moon-x: 73%;
    --moon-y: 25%;
    --moon-o: 0;
    position: fixed;
    top: 0;
    right: 0;
    width: 58vw;
    height: 100vh;
    height: 100svh;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    background: #f6d8cc;
    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 13%);
    mask-image: linear-gradient(to right, transparent 0%, #000 13%);
    isolation: isolate;
  }
  .poster,
  .poster svg,
  .webgl,
  .grade,
  .stars,
  .veil {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .poster svg {
    display: block;
  }
  .webgl {
    display: block;
    opacity: 0;
    transition: opacity 0.9s var(--ease-out);
  }
  .journey-stage.is-live .webgl {
    opacity: 1;
  }
  .grade {
    pointer-events: none;
  }
  .grade-dawn {
    opacity: var(--dawn);
    background: linear-gradient(
      155deg,
      rgba(255, 164, 140, 0.55) 0%,
      rgba(255, 206, 158, 0.34) 40%,
      transparent 74%
    );
    mix-blend-mode: soft-light;
  }
  .grade-dusk {
    opacity: var(--dusk);
    background: linear-gradient(
      205deg,
      rgba(255, 128, 112, 0.55) 0%,
      rgba(188, 120, 226, 0.42) 50%,
      transparent 84%
    );
    mix-blend-mode: soft-light;
  }
  .grade-night {
    opacity: var(--night);
    background: linear-gradient(
      180deg,
      rgba(58, 28, 104, 0.6) 0%,
      rgba(86, 46, 134, 0.4) 55%,
      rgba(52, 26, 98, 0.56) 100%
    );
    mix-blend-mode: multiply;
  }
  .stars {
    opacity: var(--night);
    background-image:
      radial-gradient(1.6px 1.6px at 12% 14%, #fff8e8, transparent),
      radial-gradient(1.3px 1.3px at 24% 8%, #f3ecff, transparent),
      radial-gradient(1.8px 1.8px at 33% 22%, #fff8e8, transparent),
      radial-gradient(1.2px 1.2px at 45% 11%, #ffe9d2, transparent),
      radial-gradient(1.6px 1.6px at 56% 26%, #f3ecff, transparent),
      radial-gradient(1.3px 1.3px at 64% 7%, #fff8e8, transparent),
      radial-gradient(1.9px 1.9px at 76% 18%, #fff8e8, transparent),
      radial-gradient(1.3px 1.3px at 84% 9%, #ffe9d2, transparent),
      radial-gradient(1.7px 1.7px at 91% 28%, #f3ecff, transparent),
      radial-gradient(1.4px 1.4px at 8% 36%, #f3ecff, transparent),
      radial-gradient(1.6px 1.6px at 19% 44%, #fff8e8, transparent),
      radial-gradient(1.2px 1.2px at 38% 39%, #ffe9d2, transparent),
      radial-gradient(1.5px 1.5px at 52% 46%, #fff8e8, transparent),
      radial-gradient(1.3px 1.3px at 66% 38%, #f3ecff, transparent),
      radial-gradient(1.8px 1.8px at 80% 44%, #fff8e8, transparent),
      radial-gradient(1.3px 1.3px at 93% 40%, #ffe9d2, transparent),
      radial-gradient(1.4px 1.4px at 5% 62%, #fff8e8, transparent),
      radial-gradient(1.2px 1.2px at 28% 58%, #f3ecff, transparent);
    background-repeat: no-repeat;
  }
  .orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    will-change: transform, opacity;
  }
  .orb-sun {
    left: var(--sun-x);
    top: var(--sun-y);
    width: clamp(64px, 8.5vw, 112px);
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    opacity: var(--sun-o);
    background: radial-gradient(
      circle,
      #fff6dc 0 36%,
      #ffe1a8 37% 64%,
      rgba(255, 198, 152, 0.75) 65% 100%
    );
    box-shadow:
      0 0 36px 12px rgba(255, 216, 170, 0.6),
      0 0 110px 46px rgba(255, 194, 148, 0.36);
  }
  .orb-moon {
    left: var(--moon-x);
    top: var(--moon-y);
    width: clamp(44px, 6vw, 80px);
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    opacity: var(--moon-o);
    background: radial-gradient(circle at 38% 36%, #fffaf0 0 52%, #efe7ff 53% 100%);
    box-shadow:
      0 0 28px 9px rgba(208, 198, 255, 0.5),
      0 0 96px 40px rgba(152, 142, 255, 0.24);
  }
  .orb-moon::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background:
      radial-gradient(circle at 66% 40%, rgba(168, 158, 226, 0.36) 0 15%, transparent 16%),
      radial-gradient(circle at 42% 68%, rgba(168, 158, 226, 0.3) 0 10%, transparent 11%),
      radial-gradient(circle at 60% 72%, rgba(168, 158, 226, 0.24) 0 7%, transparent 8%);
  }
  .veil {
    display: none;
    pointer-events: none;
  }
  @media (max-width: 900px) {
    .journey-stage {
      left: 0;
      right: 0;
      width: 100vw;
      height: 100svh;
      -webkit-mask-image: none;
      mask-image: none;
      background: transparent;
    }
    .poster,
    .grade,
    .stars,
    .webgl {
      -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 40%, transparent 68%);
      mask-image: linear-gradient(180deg, #000 0%, #000 40%, transparent 68%);
    }
    .veil {
      display: block;
      background: linear-gradient(
        180deg,
        transparent 0%,
        transparent 28%,
        var(--bg) 58%,
        var(--bg) 100%
      );
      transition: background-color var(--dur-2) var(--ease-out);
    }
  }

  /* Scene framing tuner (camera defaults + owner tweaks) */
  .scene-tuner {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 45;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.5rem;
    pointer-events: none;
  }
  .scene-tuner > * {
    pointer-events: auto;
  }
  .tuner-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 40px;
    padding: 0 0.9rem;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    background: var(--surface);
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: var(--shadow);
    transition:
      border-color var(--dur-2) var(--ease-out),
      color var(--dur-2) var(--ease-out);
  }
  .tuner-toggle:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .tuner-panel {
    width: min(280px, calc(100vw - 2rem));
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    box-shadow: var(--shadow-lift);
    padding: 0.95rem 1rem 0.9rem;
  }
  .tuner-panel[hidden] {
    display: none;
  }
  .tuner-title {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0 0 0.5rem;
  }
  .tuner-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    margin-top: 0.55rem;
    font-size: 0.84rem;
    color: var(--ink);
    cursor: pointer;
  }
  .tuner-name small {
    display: block;
    font-size: 0.72rem;
    color: var(--muted);
  }
  .tuner-row output {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    color: var(--ink-2);
  }
  .tuner-panel input[type='range'] {
    display: block;
    width: 100%;
    margin: 0.3rem 0 0;
    accent-color: var(--accent);
    cursor: pointer;
  }
  .tuner-actions {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 0.85rem;
  }
  .tuner-reset {
    min-height: 34px;
    padding: 0 0.8rem;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    background: var(--control-bg);
    color: var(--ink);
    font-size: 0.8rem;
    cursor: pointer;
  }
  .tuner-reset:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .tuner-note {
    font-size: 0.75rem;
    color: var(--muted);
  }
  @media (max-width: 900px) {
    .scene-tuner {
      right: 0.75rem;
      bottom: 0.75rem;
    }
    /* Icon-only on phones so it never sits over hero buttons or cards. */
    .tuner-toggle {
      width: 40px;
      padding: 0;
      justify-content: center;
    }
    .tuner-toggle span {
      display: none;
    }
  }
</style>
