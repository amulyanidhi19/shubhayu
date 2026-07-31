import { type SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

function Org(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <rect x="9.5" y="3" width="5" height="4" rx="1" />
      <rect x="3" y="16" width="5" height="4" rx="1" />
      <rect x="16" y="16" width="5" height="4" rx="1" />
      <path d="M12 7v4M5.5 16v-2.5h13V16M12 11v2.5" />
    </svg>
  );
}
function Rewards(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <ellipse cx="12" cy="6.5" rx="7" ry="3" />
      <path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5M5 11.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
    </svg>
  );
}
function Analytics(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M4 4v16h16" />
      <path d="M7.5 15l3-3.5 3 2 4-5.5" />
      <path d="M17.5 8h-2.5M17.5 8v2.5" />
    </svg>
  );
}
function Culture(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15 9l-1.8 4.2L9 15l1.8-4.2L15 9z" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
function Chro(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
    </svg>
  );
}
function Capability(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M12 4L2.5 8.5 12 13l9.5-4.5L12 4z" />
      <path d="M6.5 10.8V15c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6v-4.2M21.5 8.5v4.5" />
    </svg>
  );
}

const map = {
  org: Org,
  rewards: Rewards,
  analytics: Analytics,
  culture: Culture,
  chro: Chro,
  capability: Capability,
} as const;

export type IconKey = keyof typeof map;

export function Icon({ name, ...props }: { name: IconKey } & SVGProps<SVGSVGElement>) {
  const Cmp = map[name] ?? Org;
  return <Cmp {...props} />;
}
