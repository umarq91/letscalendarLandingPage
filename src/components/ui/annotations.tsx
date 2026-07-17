import type { SVGProps } from 'react';

const BLUE = '#2B2BFF';

export function UnderlineScribble(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden {...props}>
      <path
        d="M2,8 Q30,2 60,10 Q100,18 140,6 Q170,0 198,9"
        stroke={BLUE}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OvalEnclosure(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden {...props}>
      <ellipse
        cx={150}
        cy={40}
        rx={145}
        ry={35}
        stroke={BLUE}
        strokeWidth={2.5}
        fill="none"
        strokeDasharray="6,3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Starburst(props: SVGProps<SVGSVGElement>) {
  const rays = Array.from({ length: 12 });
  return (
    <svg viewBox="0 0 60 60" aria-hidden {...props}>
      {rays.map((_, i) => {
        const a = (i / rays.length) * Math.PI * 2;
        const x1 = 30 + Math.cos(a) * 12;
        const y1 = 30 + Math.sin(a) * 12;
        const x2 = 30 + Math.cos(a) * 27;
        const y2 = 30 + Math.sin(a) * 27;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={BLUE} strokeWidth={2} strokeLinecap="round" />
        );
      })}
    </svg>
  );
}
