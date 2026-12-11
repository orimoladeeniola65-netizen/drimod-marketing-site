import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const ArrowRight = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth="2.6" {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Check = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 24 24" strokeWidth="3" {...base} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const ShieldCheck = (p: P) => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2.2" {...base} {...p}>
    <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z" />
    <path d="M8.8 12.2l2.2 2.2 4.3-4.4" />
  </svg>
);

export const Lock = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 24 24" strokeWidth="2.4" {...base} {...p}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" />
  </svg>
);

export const Key = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 24 24" strokeWidth="2.4" {...base} {...p}>
    <circle cx="8" cy="15" r="4" />
    <path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2" />
  </svg>
);

export const Plus = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth="2.6" {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Menu = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" strokeWidth="2.4" {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Close = (p: P) => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2.6" {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Mail = (p: P) => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2.2" {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);

export const Copy = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2.2" {...base} {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" />
  </svg>
);

export const Headset = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" strokeWidth="2.2" {...base} {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="7" rx="2" />
    <rect x="17" y="13" width="4" height="7" rx="2" />
    <path d="M19 20c0 1-1.5 2-4 2h-2" />
  </svg>
);

export const UserPlus = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2" {...base} {...p}>
    <circle cx="9" cy="8" r="4" />
    <path d="M2.5 20c.8-3.4 3.4-5.5 6.5-5.5s5.7 2.1 6.5 5.5M19 8v6M16 11h6" />
  </svg>
);

export const SignIn = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2" {...base} {...p}>
    <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h12M11 8l4 4-4 4" />
  </svg>
);

export const LinkIcon = (p: P) => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2.2" {...base} {...p}>
    <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
    <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
  </svg>
);

export const Receipt = (p: P) => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2.2" {...base} {...p}>
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
    <path d="M9 8h6M9 12h6M9 16h3" />
  </svg>
);
