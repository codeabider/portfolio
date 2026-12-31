// Pure timeline math for the Skills-tab ride ("The Skill Trail").
//
// The page scrolls vertically and natively; its scroll offset (measured in
// viewport heights) is mapped onto a horizontal "panel position" x ∈ [0, n-1].
// The timeline alternates **hold zones** (the current stop is centred and
// still, so its copy can be read) with **transitions** (the track pans
// linearly to the next stop). Kept free of DOM code so it can be unit-tested.

export interface RideTimeline {
  /** Length of each hold zone, in viewport heights. */
  holds: number[];
  /** Length of each transition, in viewport heights. */
  transition: number;
  /** Scroll units (viewport heights) at which each hold starts. */
  starts: number[];
  /** Scroll units at which each transition starts (length n - 1). */
  transitions: number[];
  /** Total scroll distance of the ride, in viewport heights. */
  total: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function buildTimeline(holds: number[], transition: number): RideTimeline {
  if (holds.length === 0) throw new Error('A ride timeline needs at least one stop.');
  if (holds.some((h) => !(h > 0))) throw new Error('Every hold must be longer than zero.');
  if (!(transition >= 0)) throw new Error('Transition length cannot be negative.');

  const starts: number[] = [];
  const transitions: number[] = [];
  let cursor = 0;
  for (let i = 0; i < holds.length; i++) {
    starts.push(cursor);
    cursor += holds[i];
    if (i < holds.length - 1) {
      transitions.push(cursor);
      cursor += transition;
    }
  }
  return { holds: [...holds], transition, starts, transitions, total: cursor };
}

/**
 * Panel position (0 … n-1) for a scroll distance in viewport heights.
 * Constant inside holds, linear across transitions, clamped at both ends.
 */
export function positionAt(units: number, timeline: RideTimeline): number {
  const u = clamp(units, 0, timeline.total);
  const last = timeline.holds.length - 1;
  for (let i = 0; i <= last; i++) {
    const holdStart = timeline.starts[i];
    const holdEnd = holdStart + timeline.holds[i];
    if (u <= holdEnd) return i;
    if (i < last) {
      const moveStart = timeline.transitions[i];
      const moveEnd = moveStart + timeline.transition;
      if (u < moveEnd && timeline.transition > 0) {
        return i + (u - moveStart) / timeline.transition;
      }
    }
  }
  return last;
}

/** Scroll units (viewport heights) at the centre of a stop's hold zone. */
export function holdCenter(index: number, timeline: RideTimeline): number {
  return timeline.starts[index] + timeline.holds[index] / 2;
}

/** Scroll units at which a stop's hold zone begins. */
export function holdStart(index: number, timeline: RideTimeline): number {
  return timeline.starts[index];
}
