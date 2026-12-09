import type { ReactNode } from 'react';

export type PromptCardData = {
  category: string;
  prompt: string;
  icon: ReactNode;
};

const iconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-[18px] w-[18px]',
  'aria-hidden': true,
} as const;

export const PROMPT_ICONS = {
  whitelist: (
    <svg {...iconProps}>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2M13 17v2M13 11v2" />
    </svg>
  ),
  trend: (
    <svg {...iconProps}>
      <path d="m22 7-8.5 8.5-5-5L2 17" />
      <path d="M16 7h6v6" />
    </svg>
  ),
  twitter: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  ),
  wallet: (
    <svg {...iconProps}>
      <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" />
      <path d="M17 13.5h.01" />
    </svg>
  ),
};

type Props = PromptCardData & {
  index: number;
  onSelect: (prompt: string) => void;
};

export function PromptCard({ category, prompt, icon, index, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(prompt)}
      style={{ animationDelay: `${index * 60}ms` }}
      className="group relative flex min-h-[104px] animate-fade-in-up flex-col items-start gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-left shadow-sm backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="flex w-full items-center justify-between">
        <span className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors duration-200 group-hover:bg-accent/20 group-hover:text-accent">
            {icon}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-white/60">
            {category}
          </span>
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-4 w-4 -translate-x-1 text-white/0 transition duration-200 group-hover:translate-x-0 group-hover:text-accent group-focus-visible:translate-x-0 group-focus-visible:text-accent motion-reduce:transition-none"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
      <span className="text-sm leading-snug text-white/90">{prompt}</span>
    </button>
  );
}
