import { describe, expect, it } from 'vitest';
import { buildTimeline, clamp, holdCenter, holdStart, positionAt } from '../src/lib/trail/ride';

describe('ride timeline', () => {
  const holds = [0.35, 0.42, 0.42, 0.9, 0.42, 0.42, 0.5];
  const transition = 0.8;
  const timeline = buildTimeline(holds, transition);
  const last = holds.length - 1;

  it('accumulates holds and transitions into a total distance', () => {
    expect(timeline.starts).toHaveLength(holds.length);
    expect(timeline.transitions).toHaveLength(last);
    expect(timeline.total).toBeCloseTo(holds.reduce((a, b) => a + b, 0) + last * transition, 10);
    // Each hold starts right after the previous hold + transition.
    for (let i = 1; i <= last; i++) {
      expect(timeline.starts[i]).toBeCloseTo(
        timeline.starts[i - 1] + holds[i - 1] + transition,
        10
      );
    }
  });

  it('holds every stop still at its index (start, centre and end of the hold)', () => {
    for (let i = 0; i <= last; i++) {
      const start = holdStart(i, timeline);
      const centre = holdCenter(i, timeline);
      const end = start + holds[i];
      expect(positionAt(start, timeline), `stop ${i} start`).toBe(i);
      expect(positionAt(centre, timeline), `stop ${i} centre`).toBe(i);
      // Numerically at the hold end the stop is still centred; the next value
      // just above it begins the pan.
      expect(positionAt(end - 1e-9, timeline), `stop ${i} end`).toBe(i);
    }
  });

  it('pans linearly across every transition', () => {
    for (let i = 0; i < last; i++) {
      const moveStart = timeline.transitions[i];
      expect(positionAt(moveStart, timeline)).toBe(i);
      expect(positionAt(moveStart + transition / 2, timeline)).toBeCloseTo(i + 0.5, 10);
      expect(positionAt(moveStart + transition * 0.25, timeline)).toBeCloseTo(i + 0.25, 10);
      expect(positionAt(moveStart + transition, timeline)).toBeCloseTo(i + 1, 10);
    }
  });

  it('is monotonic and clamped at both ends', () => {
    let previous = -Infinity;
    for (let u = -1; u <= timeline.total + 1; u += 0.01) {
      const x = positionAt(u, timeline);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(last);
      expect(x).toBeGreaterThanOrEqual(previous - 1e-12);
      previous = x;
    }
    expect(positionAt(-5, timeline)).toBe(0);
    expect(positionAt(0, timeline)).toBe(0);
    expect(positionAt(timeline.total, timeline)).toBe(last);
    expect(positionAt(timeline.total + 5, timeline)).toBe(last);
  });

  it('rejects malformed timelines', () => {
    expect(() => buildTimeline([], 0.8)).toThrow();
    expect(() => buildTimeline([0, 1], 0.8)).toThrow();
    expect(() => buildTimeline([1], -0.1)).toThrow();
  });

  it('supports a single stop and a zero-length transition', () => {
    const single = buildTimeline([1], 0.5);
    expect(positionAt(0.5, single)).toBe(0);
    expect(single.total).toBe(1);

    const instant = buildTimeline([1, 1], 0);
    expect(positionAt(0.5, instant)).toBe(0);
    expect(positionAt(1, instant)).toBe(0);
    expect(positionAt(1.01, instant)).toBe(1);
    expect(positionAt(2, instant)).toBe(1);
  });

  it('clamps values', () => {
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-5, 0, 3)).toBe(0);
    expect(clamp(2, 0, 3)).toBe(2);
  });
});
