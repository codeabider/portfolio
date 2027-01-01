<script lang="ts">
  import { withBase } from '$lib/paths';
  import { onMount } from 'svelte';

  let yearLabel: HTMLElement | undefined;
  let isScrolling = $state(false);
  onMount(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      yearLabel?.classList.add('is-scrolling');
      isScrolling = true;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => { yearLabel?.classList.remove('is-scrolling'); isScrolling = false; }, 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer) clearTimeout(timer);
    };
  });
  let { year = 2016 }: { year?: number } = $props();

  // The pastel landscape behind the Skill Trail: sky, sun/moon, clouds, three
  // parallax hill layers (SVG tiles), road, dusk/night washes, stars and the
  // weekend cyclist. Purely decorative (aria-hidden).
  //
  // Everything animated here reads two custom properties that the page sets on
  // the stage: `--x` (panel position, 0 … 6) and `--dusk` / `--night` (0 … 1).
  // In the stacked fallback those properties are simply unset, so the scene is
  // a still banner. No JS runs in here.
  const tileFar = withBase('/images/skills/hills-far.svg');
  const tileMid = withBase('/images/skills/hills-mid.svg');
  const tileNear = withBase('/images/skills/hills-near.svg');

  const clouds = ['c1', 'c2', 'c3', 'c4'];
</script>

<div
  class={"trail-scene" + (isScrolling ? " is-scrolling" : "")}
  aria-hidden="true"
  style={`--tile-far: url(${tileFar}); --tile-mid: url(${tileMid}); --tile-near: url(${tileNear});`}
>
  <div class="sky"></div>
  <div class="year-label" aria-hidden="true" bind:this={yearLabel}>{year}<span class="year-trail"></span><span class="year-trail year-trail-2"></span></div>
  <div class="orb orb-sun"></div>
  <div class="orb orb-moon">
    <span class="crater crater-a"></span>
    <span class="crater crater-b"></span>
    <span class="crater crater-c"></span>
  </div>

  <div class="clouds">
    {#each clouds as cloud}
      <svg class="cloud {cloud}" viewBox="0 0 160 60">
        <g fill="#fff9ea">
          <ellipse cx="46" cy="38" rx="34" ry="17" />
          <ellipse cx="84" cy="27" rx="31" ry="21" />
          <ellipse cx="120" cy="39" rx="27" ry="15" />
          <rect x="16" y="35" width="128" height="19" rx="9.5" />
        </g>
      </svg>
    {/each}
  </div>

  <div class="hill hill-far"></div>
  <div class="hill hill-mid"></div>
  <div class="hill hill-near"></div>

  <div class="road">
    <div class="road-edge"></div>
    <div class="road-dashes"></div>
  </div>

  <div class="tint tint-dusk"></div>
  <div class="tint tint-night"></div>
  <div class="stars"></div>

  <!-- Flying elements: birds and an airplane -->
  <div class="fliers" aria-hidden="true">
    <svg class="flier bird bird-1" viewBox="0 0 40 20">
      <path d="M2 10 Q10 2 20 10 Q30 2 38 10" stroke="#3b1e45" stroke-width="2.5" fill="none" stroke-linecap="round" />
    </svg>
    <svg class="flier bird bird-2" viewBox="0 0 40 20">
      <path d="M2 10 Q10 2 20 10 Q30 2 38 10" stroke="#3b1e45" stroke-width="2.5" fill="none" stroke-linecap="round" />
    </svg>
  </div>

  <!-- The weekend cyclist: coral bike, plum jacket, butter helmet, flowers in the basket -->
  <svg class="cyclist" viewBox="0 0 224 170" fill="none">
    <!-- rear wheel -->
    <g class="wheel">
      <circle cx="54" cy="124" r="25" stroke="#3b1e45" stroke-width="5.5" />
      <circle cx="54" cy="124" r="18.5" stroke="#fff9ea" stroke-width="2.5" opacity="0.85" />
      <path
        d="M54 106v36M36 124h36M41.3 111.3l25.4 25.4M66.7 111.3 41.3 136.7"
        stroke="#3b1e45"
        stroke-width="1.8"
        opacity="0.55"
      />
      <circle cx="54" cy="124" r="4.5" fill="#f6ce8e" stroke="#3b1e45" stroke-width="2.5" />
    </g>
    <!-- front wheel -->
    <g class="wheel">
      <circle cx="166" cy="124" r="25" stroke="#3b1e45" stroke-width="5.5" />
      <circle cx="166" cy="124" r="18.5" stroke="#fff9ea" stroke-width="2.5" opacity="0.85" />
      <path
        d="M166 106v36M148 124h36M153.3 111.3l25.4 25.4M178.7 111.3l-25.4 25.4"
        stroke="#3b1e45"
        stroke-width="1.8"
        opacity="0.55"
      />
      <circle cx="166" cy="124" r="4.5" fill="#f6ce8e" stroke="#3b1e45" stroke-width="2.5" />
    </g>

    <!-- frame -->
    <g stroke="#1e3a8a" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M54 124 86 80M54 124l52 0M86 80l-0 44M86 80l64-6M106 124l50-26M150 74l7 24 9 26" />
    </g>
    <!-- chainring + crank -->
    <g class="crank">
      <circle cx="106" cy="124" r="10" fill="#fff9ea" stroke="#3b1e45" stroke-width="3" />
      <path
        d="M106 124 116.6 113.4M106 124l-10.6 10.6"
        stroke="#3b1e45"
        stroke-width="3.5"
        stroke-linecap="round"
      />
      <circle cx="116.6" cy="113.4" r="3.2" fill="#3b1e45" />
      <circle cx="95.4" cy="134.6" r="3.2" fill="#3b1e45" />
    </g>
    <!-- saddle + bars -->
    <path d="M73 77q11-6 25-1-2 6-10 6h-10q-5 0-5-5Z" fill="#3b1e45" />
    <path
      d="M150 74 149 60q10-4 21 2"
      stroke="#3b1e45"
      stroke-width="5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <!-- flower basket -->
    <g>
      <path
        d="M158 64q-2-12-8-18M162 64q1-14 5-22M166 65q6-10 13-12"
        stroke="#7cbf9f"
        stroke-width="3"
        stroke-linecap="round"
      />
      <circle cx="148" cy="46" r="5" fill="#ef8a76" />
      <circle cx="167" cy="41" r="5" fill="#f6ce8e" />
      <circle cx="180" cy="52" r="4.5" fill="#c9b5f2" />
      <circle cx="148" cy="46" r="1.8" fill="#fff9ea" />
      <circle cx="167" cy="41" r="1.8" fill="#fff9ea" />
      <path
        d="M156 62h30l-4.5 20h-20.5Z"
        fill="#fff9ea"
        stroke="#c9a9d6"
        stroke-width="2.6"
        stroke-linejoin="round"
      />
      <path
        d="M160 70h22M158.5 77h25M164 63.5l3 18M173 63.5l-2 18"
        stroke="#d9bfe3"
        stroke-width="1.8"
      />
    </g>

    <!-- rider -->
    <g class="rider">
      <!-- far leg -->
      <path
        d="M88 80 97 100l-3 30"
        stroke="#553360"
        stroke-width="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- near leg -->
      <path
        d="M89 79 108 94l10 20"
        stroke="#3b1e45"
        stroke-width="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <ellipse cx="97" cy="131" rx="8" ry="4.5" fill="#fff9ea" stroke="#3b1e45" stroke-width="2" />
      <ellipse cx="119" cy="115" rx="8" ry="4.5" fill="#fff9ea" stroke="#3b1e45" stroke-width="2" />
      <!-- torso -->
      <path d="M90 76 123 44" stroke="#4a2255" stroke-width="24" stroke-linecap="round" />
      <!-- scarf -->
      <path class="scarf"
        d="M128 40q-17-5-31 4-7 4-12 11"
        stroke="#f6ce8e"
        stroke-width="7"
        stroke-linecap="round"
      />
      <!-- arm -->
      <path
        d="M124 45 143 53l27 8"
        stroke="#6a3a7a"
        stroke-width="9.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <circle cx="170" cy="61" r="4.6" fill="#f0c19f" />
      <!-- head + helmet -->
      <circle cx="140" cy="30" r="11.5" fill="#f0c19f" />
      <circle cx="147" cy="31" r="1.4" fill="#3b1e45" />
      <path
        d="M126 30a15 15 0 0 1 30-2q0 4-4 4h-22q-4 0-4-2Z"
        fill="#6b7280"
        stroke="#3b1e45"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <path d="M128 33h26" stroke="#3b1e45" stroke-width="2" stroke-linecap="round" />
      <path d="M130 22q8-7 18-4" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round" />
    </g>
  </svg>
</div>

<style>
  .trail-scene {
    position: relative;
    height: clamp(320px, 44svh, 440px);
    overflow: hidden;
    isolation: isolate;
    background: #c9e7f1;
    --scene-dusk: var(--dusk, 0);
    --scene-night: var(--night, 0);
  }

  .sky {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, #b4dff0 0%, #cfe9e5 36%, #fbe9b0 64%, #ffd9c2 88%);
  }

  .orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    will-change: transform, opacity;
  }
  .orb-sun {
    right: 9vw;
    top: 11vh;
    width: clamp(70px, 8.5vw, 116px);
    aspect-ratio: 1;
    background: radial-gradient(circle at 42% 38%, #fff4d6, #f6ce8e 60%, #eeb96b);
    box-shadow:
      0 0 0 16px rgba(246, 206, 142, 0.24),
      0 0 80px 34px rgba(246, 206, 142, 0.5);
    transform: translateY(calc(var(--scene-dusk) * 18vh));
    opacity: calc(1 - var(--scene-night));
  }
  .orb-moon {
    right: 11vw;
    top: 10vh;
    width: clamp(54px, 6vw, 84px);
    aspect-ratio: 1;
    background: radial-gradient(circle at 40% 36%, #fff8e4, #f6e4b8 70%, #ecd39d);
    box-shadow:
      0 0 0 12px rgba(255, 244, 214, 0.1),
      0 0 60px 22px rgba(255, 244, 214, 0.22);
    opacity: var(--scene-night);
    transform: translateY(calc((1 - var(--scene-night)) * 20vh));
  }
  .crater {
    position: absolute;
    border-radius: 50%;
    background: rgba(196, 172, 132, 0.45);
  }
  .crater-a {
    width: 22%;
    height: 22%;
    left: 22%;
    top: 30%;
  }
  .crater-b {
    width: 14%;
    height: 14%;
    left: 58%;
    top: 56%;
  }
  .crater-c {
    width: 10%;
    height: 10%;
    left: 34%;
    top: 66%;
  }

  .clouds {
    position: absolute;
    inset: 0;
    transform: translate3d(calc(var(--x, 0) * -2.2vw), 0, 0);
    will-change: transform;
  }
  .cloud {
    position: absolute;
    height: auto;
    opacity: 0.9;
    filter: drop-shadow(0 10px 14px rgba(59, 30, 69, 0.06));
    animation: cloud-drift 26s ease-in-out infinite alternate;
  }
  .c1 {
    left: 6%;
    top: 12%;
    width: clamp(88px, 9vw, 140px);
  }
  .c2 {
    left: 31%;
    top: 24%;
    width: clamp(64px, 6.5vw, 104px);
    animation-duration: 32s;
    animation-delay: -8s;
  }
  .c3 {
    left: 56%;
    top: 9%;
    width: clamp(78px, 8vw, 126px);
    animation-duration: 29s;
    animation-delay: -15s;
  }
  .c4 {
    left: 82%;
    top: 27%;
    width: clamp(58px, 5.6vw, 92px);
    animation-duration: 35s;
    animation-delay: -4s;
  }
  @keyframes cloud-drift {
    from {
      transform: translateX(-16px);
    }
    to {
      transform: translateX(16px);
    }
  }

  .hill {
    position: absolute;
    left: 0;
    width: 420vw;
    background-repeat: repeat-x;
    background-position: 0 100%;
    background-size: auto 100%;
    will-change: transform;
  }
  .hill-far {
    bottom: calc(var(--trail-road-h, 126px) - 6px);
    height: 36%;
    background-image: var(--tile-far);
    transform: translate3d(calc(var(--x, 0) * -3.5vw), 0, 0);
  }
  .hill-mid {
    bottom: calc(var(--trail-road-h, 126px) - 5px);
    height: 27%;
    background-image: var(--tile-mid);
    transform: translate3d(calc(var(--x, 0) * -8vw), 0, 0);
  }
  .hill-near {
    bottom: calc(var(--trail-road-h, 126px) - 2px);
    height: 19%;
    background-image: var(--tile-near);
    transform: translate3d(calc(var(--x, 0) * -16vw), 0, 0);
  }

  .road {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: var(--trail-road-h, 126px);
    background: linear-gradient(180deg, #dcd5e8 0%, #cbc2db 100%);
    overflow: hidden;
  }
  .road-edge {
    position: absolute;
    inset: 0 0 auto 0;
    height: 5px;
    background: #fff6e2;
    opacity: 0.9;
  }
  .road-dashes {
    position: absolute;
    left: -80vw;
    top: calc(var(--trail-road-h, 126px) * 0.72);
    width: 700vw;
    height: 7px;
    border-radius: 4px;
    background: repeating-linear-gradient(90deg, #fffdf6 0 64px, transparent 64px 156px);
    transform: translate3d(calc(var(--x, 0) * -24vw), 0, 0);
    will-change: transform;
  }

  .tint {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .tint-dusk {
    background: linear-gradient(180deg, #ffb07a 0%, #ff9a80 55%, #ffc78c 100%);
    mix-blend-mode: soft-light;
    opacity: calc(var(--scene-dusk) * 1);
  }
  .tint-night {
    background: linear-gradient(180deg, #241543 0%, #38215a 46%, #6b3f6d 100%);
    mix-blend-mode: multiply;
    opacity: calc(var(--scene-night) * 0.8);
  }

  .stars {
    position: absolute;
    inset: 0;
    opacity: var(--scene-night);
    background-image:
      radial-gradient(2px 2px at 12% 14%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.6px 1.6px at 22% 30%, #fff8e6 50%, transparent 52%),
      radial-gradient(2.2px 2.2px at 33% 10%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.6px 1.6px at 44% 24%, #fff8e6 50%, transparent 52%),
      radial-gradient(2px 2px at 52% 8%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.5px 1.5px at 63% 20%, #fff8e6 50%, transparent 52%),
      radial-gradient(2.2px 2.2px at 70% 34%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.6px 1.6px at 80% 12%, #fff8e6 50%, transparent 52%),
      radial-gradient(2px 2px at 89% 28%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.5px 1.5px at 95% 9%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.6px 1.6px at 7% 38%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.8px 1.8px at 28% 42%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.4px 1.4px at 58% 40%, #fff8e6 50%, transparent 52%),
      radial-gradient(1.8px 1.8px at 76% 44%, #fff8e6 50%, transparent 52%);
    background-repeat: no-repeat;
  }

  .cyclist {
    position: absolute;
    left: clamp(14px, 6vw, 110px);
    bottom: calc(var(--trail-road-h, 126px) * 0.3);
    height: clamp(100px, 15vh, 150px);
    width: auto;
    overflow: visible;
    filter: drop-shadow(0 10px 10px rgba(59, 30, 69, 0.18));
  }
  .wheel,
  .crank {
    transform-box: fill-box;
    transform-origin: center;
    will-change: transform;
  }
  .cyclist {
    transform: translateX(calc(max(0, var(--x, 0) - 5) * 120vw));
    transition: transform 0.35s ease-out;
  }
  .wheel {
    transform: rotate(calc(var(--x, 0) * 800deg));
    transition: transform 0.45s ease-out;
  }
  .crank {
    transform: rotate(calc(var(--x, 0) * 480deg));
    transition: transform 0.45s ease-out;
  }

  .fliers {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }
  .flier {
    position: absolute;
    width: clamp(28px, 4vw, 46px);
    height: auto;
    opacity: 0.85;
  }
  .bird-1 {
    top: 14%;
    left: -10%;
    animation: fly 18s linear infinite;
  }
  .bird-2 {
    top: 26%;
    left: -15%;
    animation: fly 24s linear infinite 6s;
  }
  @keyframes fly {
    0% {
      transform: translateX(0) translateY(0);
    }
    50% {
      transform: translateX(60vw) translateY(-12px);
    }
    100% {
      transform: translateX(120vw) translateY(0);
    }
  }

  .year-label {
    position: absolute;
    top: 6%;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 6vw, 5rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--accent);
    opacity: calc(clamp(0, (var(--x, 0) - 0.8) * 5, 1) * clamp(0, (5.9 - var(--x, 0)) * 5, 1) * 0.85);
    pointer-events: none;
    z-index: 2;
    animation: year-rush 0.1s linear infinite;
    animation-play-state: paused;
  }
  .year-label.is-scrolling {
    animation-play-state: running;
  }
  .year-label::before,
  .year-trail,
  .year-trail-2 {
    content: '';
    position: absolute;
    right: 100%;
    top: 50%;
    width: clamp(1.5rem, 3vw, 2.5rem);
    height: 3px;
    background: var(--accent);
    opacity: 0.55;
    transform: translateY(-50%);
    animation: trail-vibrate 0.1s linear infinite;
    animation-play-state: inherit;
  }
  @keyframes year-rush {
    0% { transform: translateX(-50%) translate(0, 0); }
    25% { transform: translateX(-50%) translate(-9px, -2px); }
    50% { transform: translateX(-50%) translate(8px, 2px); }
    75% { transform: translateX(-50%) translate(-6px, -1px); }
    100% { transform: translateX(-50%) translate(0, 0); }
  }
  @keyframes trail-vibrate {
    0% { transform: translateY(-50%) scaleX(1); opacity: 0.6; }
    50% { transform: translateY(-50%) scaleX(1.6); opacity: 0.25; }
    100% { transform: translateY(-50%) scaleX(1); opacity: 0.6; }
  }

  .scarf {
    transform-box: fill-box;
    transform-origin: right center;
    animation: scarf-flow 1.2s ease-in-out infinite;
    animation-play-state: paused;
  }
  .trail-scene.is-scrolling .scarf {
    animation-play-state: running;
  }
  @keyframes scarf-flow {
    0%,
    100% {
      transform: rotate(0deg) scaleX(1);
    }
    50% {
      transform: rotate(-8deg) scaleX(1.15);
    }
  }

  .rider {
    animation: rider-bob 1.5s ease-in-out infinite;
  }
  @keyframes rider-bob {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-2.2px);
    }
  }

  /* Ride mode (JS adds .is-ride on .trail): the scene fills the pinned stage. */
  :global(.trail.is-ride) .trail-scene {
    position: absolute;
    inset: 0;
    height: auto;
  }
  /* Night theme: keep the landscape, just soften it against the dark UI. */
  :global(:root[data-theme='night']) .trail-scene {
    filter: saturate(0.9) brightness(0.86);
  }
  :global(:root[data-theme='night']) .hill-near {
    opacity: 0.92;
  }
</style>
