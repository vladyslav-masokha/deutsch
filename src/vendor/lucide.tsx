import type { ReactNode, SVGProps } from 'react';

// Lucide icon paths. See LICENSE-LUCIDE.md for attribution.
function icon(...shapes: ReactNode[]) {
  return function LucideIcon({ size = 24, strokeWidth = 2, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={props['aria-label'] ? undefined : true} {...props}>
      {shapes.map((shape, index) => <g key={index}>{shape}</g>)}
    </svg>;
  };
}

export const ArrowDownRight = icon(<path d="m7 7 10 10M17 7v10H7" />);
export const ArrowRight = icon(<path d="M5 12h14m-7-7 7 7-7 7" />);
export const BookOpen = icon(<path d="M12 7v14M3 18V4a1 1 0 0 1 1-1h3a5 5 0 0 1 5 5 5 5 0 0 1 5-5h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1Z" />);
export const Check = icon(<path d="m20 6-11 11-5-5" />);
export const CheckCircle2 = icon(<circle cx="12" cy="12" r="10" />, <path d="m9 12 2 2 4-4" />);
export const ChevronRight = icon(<path d="m9 18 6-6-6-6" />);
export const Circle = icon(<circle cx="12" cy="12" r="10" />);
export const Clock3 = icon(<circle cx="12" cy="12" r="10" />, <path d="M12 6v6h4" />);
export const FileText = icon(<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Zm-1 0v5h5M8 13h8m-8 4h8m-8-8h2" />);
export const Headphones = icon(<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />);
export const Image = icon(<rect x="3" y="3" width="18" height="18" rx="2" />, <circle cx="8.5" cy="8.5" r="1.5" />, <path d="m21 15-5-5L5 21" />);
export const LayoutGrid = icon(<rect x="3" y="3" width="7" height="7" rx="1" />, <rect x="14" y="3" width="7" height="7" rx="1" />, <rect x="14" y="14" width="7" height="7" rx="1" />, <rect x="3" y="14" width="7" height="7" rx="1" />);
export const ListChecks = icon(<path d="m3 17 2 2 4-4M3 7l2 2 4-4m2 3h10m-10 10h10" />);
export const MessageCircle = icon(<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />);
export const Mic = icon(<rect x="9" y="2" width="6" height="12" rx="3" />, <path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3" />);
export const Pause = icon(<rect x="14" y="4" width="4" height="16" rx="1" />, <rect x="6" y="4" width="4" height="16" rx="1" />);
export const PenLine = icon(<path d="M12 19h9M16 3a2.1 2.1 0 0 1 3 3L8 17l-4 1 1-4Z" />);
export const Play = icon(<path d="M6 4a1 1 0 0 1 1.5-.9l13 8a1 1 0 0 1 0 1.8l-13 8A1 1 0 0 1 6 20Z" />);
export const Plus = icon(<path d="M5 12h14m-7-7v14" />);
export const RotateCcw = icon(<path d="M3 12a9 9 0 1 1 9 9 9.75 9.75 0 0 1-6.74-2.74L3 15m0 5v-5h5" transform="translate(24 0) scale(-1 1)" />);
export const Search = icon(<circle cx="11" cy="11" r="8" />, <path d="m21 21-4.35-4.35" />);
export const Shuffle = icon(<path d="m18 14 4 4-4 4m0-20 4 4-4 4m-16 8h2.5a5 5 0 0 0 4-2l6-8a5 5 0 0 1 4-2H22M2 6h2.5a5 5 0 0 1 4 2m7 8a5 5 0 0 0 4 2H22" />);
export const Square = icon(<rect x="3" y="3" width="18" height="18" rx="2" />);
export const Target = icon(<circle cx="12" cy="12" r="10" />, <circle cx="12" cy="12" r="6" />, <circle cx="12" cy="12" r="2" />);
export const UsersRound = icon(<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />, <circle cx="9" cy="7" r="4" />);
export const Volume2 = icon(<path d="M11 5 6 9H3v6h3l5 4zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />);
