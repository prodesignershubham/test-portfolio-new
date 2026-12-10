import React from "react";

export function HomeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
      <path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6" />
    </svg>
  );
}

export function FramesIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="5.5" width="13" height="13" rx="2.5" />
      <path d="M8.5 5.5V4a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 20.5 4v11a1.5 1.5 0 0 1-1.5 1.5h-2.5" />
      <circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none" />
      <path d="M4.5 16l3.2-3.2a1 1 0 0 1 1.4 0l2.4 2.4 1.5-1.5a1 1 0 0 1 1.4 0l2.1 2.1" />
    </svg>
  );
}

export function ReadIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 19 21H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
      <path d="M8 7.5h8" />
      <path d="M8 11.5h6" />
      <path d="M8 15.5h4" />
    </svg>
  );
}

export function AboutIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="9.2" cy="10.2" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="10.2" r="0.9" fill="currentColor" stroke="none" />
      <path d="M8.5 14.5a4.2 4.2 0 0 0 7 0" />
    </svg>
  );
}

export function DownloadIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4v11" />
      <path d="M7.5 11.5L12 16l4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}

export function LinkedInInlineIcon({
  className = "h-3.5 w-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 11v5" />
      <circle cx="8" cy="8" r="0.7" fill="currentColor" stroke="none" />
      <path d="M12 16v-5" />
      <path d="M12 12.5a2.2 2.2 0 0 1 4.4 0V16" />
    </svg>
  );
}

export function MailInlineIcon({
  className = "h-3.5 w-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

/* Inline colored tool marks inside the bio copy */
export function FigmaBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="inline-block h-[15px] w-[15px] -translate-y-[1px] align-middle"
      aria-hidden="true"
    >
      <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 0 1 0-7Z" fill="#F24E1E" />
      <path d="M12 2h3.5a3.5 3.5 0 0 1 0 7H12V2Z" fill="#FF7262" />
      <path d="M12 9h3.5a3.5 3.5 0 1 1 0 7H12V9Z" fill="#1ABCFE" />
      <path d="M8.5 9H12v7H8.5a3.5 3.5 0 0 1 0-7Z" fill="#A259FF" />
      <path d="M8.5 16H12v3.5a3.5 3.5 0 1 1-3.5-3.5Z" fill="#0ACF83" />
    </svg>
  );
}

export function ClaudeBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="inline-block h-[15px] w-[15px] -translate-y-[1px] align-middle"
      aria-hidden="true"
    >
      <g stroke="#D97757" strokeWidth="2.1" strokeLinecap="round">
        <line x1="12" y1="2.5" x2="12" y2="21.5" />
        <line x1="2.5" y1="12" x2="21.5" y2="12" />
        <line x1="5.3" y1="5.3" x2="18.7" y2="18.7" />
        <line x1="18.7" y1="5.3" x2="5.3" y2="18.7" />
      </g>
      <circle cx="12" cy="12" r="2.2" fill="#D97757" />
    </svg>
  );
}

export function LovableBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="inline-block h-[15px] w-[15px] -translate-y-[1px] align-middle"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lovableGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7A59" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#5E6AD2" />
        </linearGradient>
      </defs>
      <path
        d="M12 20.4s-7.2-4.5-8.8-9.2C2 7.6 4.7 4.2 8.2 4.2c2 0 3.3 1 3.8 2 .5-1 1.8-2 3.8-2 3.5 0 6.2 3.4 5 7-1.6 4.7-8.8 9.2-8.8 9.2Z"
        fill="url(#lovableGrad)"
      />
    </svg>
  );
}

export function CraftBenchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="inline-block h-[15px] w-[15px] -translate-y-[1px] align-middle"
      aria-hidden="true"
    >
      <rect x="4" y="13" width="16" height="3" rx="1" fill="#A06B47" />
      <rect x="6" y="16" width="2" height="5" rx="0.5" fill="#6E472D" />
      <rect x="16" y="16" width="2" height="5" rx="0.5" fill="#6E472D" />
      <rect x="7" y="6" width="10" height="6.5" rx="1.2" fill="#23252A" stroke="#5E6AD2" strokeWidth="1.4" />
      <line x1="9.5" y1="9" x2="14.5" y2="9" stroke="#828FFF" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
