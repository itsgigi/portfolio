import type { SVGProps } from "react";

const base = (props: SVGProps<SVGSVGElement>) => ({
  width: 40,
  height: 40,
  viewBox: "0 0 40 40",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const IconCompass = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="20" cy="20" r="14" />
    <path d="m25.5 14.5-3.6 7.4-7.4 3.6 3.6-7.4z" />
  </svg>
);

export const IconCode = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="m14 13-7 7 7 7M26 13l7 7-7 7M22.5 9l-5 22" />
  </svg>
);

export const IconSpark = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M20 6c1 6.5 3.5 9 10 10-6.5 1-9 3.5-10 10-1-6.5-3.5-9-10-10 6.5-1 9-3.5 10-10z" />
    <path d="M31 25c.4 2.3 1.4 3.3 3.6 3.6-2.2.4-3.2 1.4-3.6 3.6-.4-2.2-1.4-3.2-3.6-3.6 2.2-.3 3.2-1.3 3.6-3.6z" />
  </svg>
);

export const IconEar = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M13 17a8 8 0 1 1 16 0c0 4.5-4 5.5-4.5 9.5-.4 3.3-2.6 5.5-5.5 5.5" />
    <path d="M17.5 17a3.5 3.5 0 0 1 7 0c0 2-1.8 2.6-2.2 4.3" />
  </svg>
);

export const IconTarget = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="20" cy="20" r="13" />
    <circle cx="20" cy="20" r="7.5" />
    <circle cx="20" cy="20" r="2" />
  </svg>
);

export const IconShield = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M20 6 9 10.5v8.2c0 7 4.6 12.3 11 15.3 6.4-3 11-8.3 11-15.3v-8.2z" />
    <path d="m15 20 3.6 3.6L26 16" />
  </svg>
);

export const IconLoop = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M30 15a11 11 0 0 0-19.5-1.5M10 25a11 11 0 0 0 19.5 1.5" />
    <path d="M10 8v6h6M30 32v-6h-6" />
  </svg>
);

export const IconChat = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M9 11.5A3.5 3.5 0 0 1 12.5 8h15A3.5 3.5 0 0 1 31 11.5v10a3.5 3.5 0 0 1-3.5 3.5H18l-6 5v-5h0.5A3.5 3.5 0 0 1 9 21.5z" />
  </svg>
);

export const IconBolt = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M22 5 9 23h10l-2 12 13-18H20z" />
  </svg>
);

export const IconChart = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M8 32h24M12 27v-6M18 27v-11M24 27v-8M30 27V11" />
  </svg>
);

export const IconCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="20" cy="20" r="14" />
    <path d="m14 20 4 4 8-8" />
  </svg>
);

export const IconRocket = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M23 27c7-4 10-11 10-20-9 0-16 3-20 10l-4 1-3 4 6 1 5 5 1 6 4-3z" />
    <circle cx="25" cy="15" r="2.5" />
    <path d="M12 28c-2 1-3 3-3 6 3 0 5-1 6-3" />
  </svg>
);
