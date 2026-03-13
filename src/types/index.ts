export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface TransitionState {
  isTransitioning: boolean;
  origin: { x: number; y: number; width: number; height: number } | null;
  target: string;
}
