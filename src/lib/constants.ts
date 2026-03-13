export const COLORS = {
  bg: '#1A1A1A',
  text: '#D1D1D1',
  accent: '#E2FF00',
  dark: '#0A0A0A',
} as const;

export const TIMING = {
  loadingRotation: 0.6,
  loadingExpand: 0.8,
  loadingStagger: 0.1,
  loadingHold: 0.4,
  pageTransition: 0.6,
  hoverFill: 0.3,
} as const;

export const NAV_ITEMS = [
  { label: 'LOG IN', href: '#', external: true },
  { label: 'EVENTS', href: '/events', external: false },
  { label: 'GALLERY', href: '/gallery', external: false },
] as const;

export const THREE_CONFIG = {
  cameraPosition: [0, 0, 5] as [number, number, number],
  cameraFov: 50,
  maxRotation: 0.5,
  dampingFactor: 0.25,
  autoRotateSpeed: 0.001,
} as const;
