// Shared flags so the independent scroll features cooperate: SmoothScroll
// (wheel glide) marks when it is animating, and settle-snap marks when it owns
// the scroll position; neither fights the other.
export const scrollBus = {
  gliding: false,
  snapping: false
};
