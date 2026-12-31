// Camera tuning for the home scene. Kept in a three-free module so the
// JourneyScene component can import the defaults without pulling three.js
// into the initial bundle (the scene module is dynamic).
export type JourneySettings = {
  /** Camera height above the road (further up = wider, more top-down view). */
  height: number;
  /** How far behind the car the camera sits (adds tilt/perspective). */
  back: number;
  /** Look-ahead offset: negative looks down the road, positive behind the car. */
  look: number;
  /** Vertical field of view in degrees (lower = more zoomed in). */
  fov: number;
  /** How far the camera drifts right on the coastal finale (sea on the right). */
  shift: number;
};

export const JOURNEY_LIMITS: Record<
  keyof JourneySettings,
  { min: number; max: number; step: number }
> = {
  height: { min: 50, max: 140, step: 2 },
  back: { min: 0, max: 60, step: 1 },
  look: { min: -24, max: 24, step: 1 },
  fov: { min: 26, max: 50, step: 1 },
  shift: { min: 0, max: 24, step: 1 }
};

// Owner brief: camera further up, scene zoomed out, coast with sea on the right.
export const DEFAULT_JOURNEY_SETTINGS: JourneySettings = {
  height: 88,
  back: 28,
  look: -6,
  fov: 36,
  shift: 7
};

export function clampSetting(key: keyof JourneySettings, value: number): number {
  const { min, max } = JOURNEY_LIMITS[key];
  if (!Number.isFinite(value)) return DEFAULT_JOURNEY_SETTINGS[key];
  return Math.min(max, Math.max(min, value));
}

export function sanitizeJourneySettings(input: unknown): JourneySettings {
  const out = { ...DEFAULT_JOURNEY_SETTINGS };
  if (!input || typeof input !== 'object') return out;
  const rec = input as Record<string, unknown>;
  (Object.keys(JOURNEY_LIMITS) as (keyof JourneySettings)[]).forEach((key) => {
    const v = rec[key];
    if (typeof v === 'number') out[key] = clampSetting(key, v);
  });
  return out;
}
