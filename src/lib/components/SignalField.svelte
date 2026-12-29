<script lang="ts">
  import { onMount } from 'svelte';

  // Understated node/constellation canvas: slow drift, few nodes, one accent
  // pulse path. Static under prefers-reduced-motion; pauses offscreen/hidden.
  let canvas: HTMLCanvasElement | undefined = $state();
  let reduced = $state(false);

  onMount(() => {
    const node = canvas;
    if (!node) return;
    const ctx = node.getContext('2d');
    if (!ctx) return; // degrade gracefully: CSS backdrop remains

    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    interface Pt {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      accent: boolean;
    }
    let points: Pt[] = [];
    let raf = 0;
    let visible = true;
    let running = false;

    const resize = () => {
      const rect = node.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      node.width = Math.max(1, Math.round(rect.width * dpr));
      node.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width;
      const h = rect.height;
      const count = Math.max(9, Math.min(22, Math.round((w * h) / 26000)));
      points = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: i % 7 === 0 ? 2.2 : 1.4,
        accent: i === 2 || i === 9
      }));
    };

    const draw = () => {
      const rect = node.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);
      if (!reduced) {
        for (const p of points) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      }
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.strokeStyle = `rgba(216,243,107,${(1 - d / 130) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }
      // One accent pulse path along the first few nodes.
      if (points.length >= 4) {
        const pulse = reduced ? 0.5 : (Date.now() / 9000) % 1;
        const chain = [points[0], points[2], points[9] ?? points[3], points[5] ?? points[1]];
        ctx.strokeStyle = `rgba(216,243,107,${0.35 + 0.3 * Math.sin(pulse * Math.PI)})`;
        ctx.setLineDash([4, 6]);
        ctx.lineDashOffset = -pulse * 60;
        ctx.beginPath();
        chain.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        ctx.setLineDash([]);
      }
      points.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.accent ? '#d8f36b' : 'rgba(242,238,225,0.55)';
        ctx.fill();
      });
    };

    const loop = () => {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) {
        draw();
        return;
      }
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    draw();
    if (reduced) return;

    const onResize = () => {
      resize();
      draw();
    };
    const onVisibility = () => (document.hidden ? stop() : visible && start());
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  });
</script>

<canvas bind:this={canvas} class="signal-field" aria-hidden="true"></canvas>

<style>
  .signal-field {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0.85;
    pointer-events: none;
  }
</style>
