'use client';

import { ReactLenis } from 'lenis/react';

/** Site-wide inertia scrolling. `lerp` tuned low for a heavy, premium glide. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 }}>
      {children}
    </ReactLenis>
  );
}
