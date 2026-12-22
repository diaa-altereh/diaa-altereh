import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

type P = SVGProps<SVGSVGElement>;

export const DownloadIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4v11m0 0 4.500-4.500M12 15l-4.500-4.500M5 20h14" />
  </svg>
);
export const SearchIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="6.500" />
    <path d="m16 16 4.500 4.500" />
  </svg>
);
export const ArrowOut = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);
export const ArrowDown = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14m0 0 5.500-5.500M12 19l-5.500-5.500" />
  </svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="m14.500 5.500-6.500 6.500 6.500 6.500" />
  </svg>
);
export const ChevronRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="m9.500 5.500 6.500 6.500-6.500 6.500" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m6.500 6.500 11 11m0-11-11 11" />
  </svg>
);
export const PauseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 6v12M15 6v12" />
  </svg>
);
export const PlayIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8 5.500v13l10.500-6.500L8 5.500Z" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.500" y="5.500" width="17" height="13" rx="2.500" />
    <path d="m4.500 7.500 7.500 6 7.500-6" />
  </svg>
);
export const CopyIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="8.500" y="8.500" width="11" height="11" rx="2.500" />
    <path d="M15.500 5.500a2 2 0 0 0-2-1h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 1 2" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </svg>
);
export const WifiIcon = ({ off, ...p }: P & { off?: boolean }) => (
  <svg {...base} {...p}>
    <path d="M4 9.500a12 12 0 0 1 16 0M7 13a7.500 7.500 0 0 1 10 0M10.200 16.400a3 3 0 0 1 3.600 0" />
    {off && <path d="M4.500 3.500 19.500 20.500" />}
  </svg>
);
export const LinkedInGlyph = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M6.200 9.300H3.300V20h2.900V9.300ZM4.750 4a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400ZM20.700 13.500c0-3-1.600-4.450-3.800-4.450-1.750 0-2.550.97-2.980 1.650V9.300H11V20h2.920v-5.900c0-1.560.7-2.480 1.980-2.480 1.170 0 1.860.8 1.860 2.480V20h2.940v-6.500Z" />
  </svg>
);
export const GitHubGlyph = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);
export const GitLabGlyph = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="m21.900 13.300-1.100-3.400-2.200-6.700a.4.4 0 0 0-.75 0l-2.200 6.700H8.350l-2.200-6.700a.4.4 0 0 0-.75 0L3.200 9.900l-1.100 3.400a.75.75 0 0 0 .27.840L12 21.100l9.630-6.960a.75.75 0 0 0 .27-.84Z" />
  </svg>
);
