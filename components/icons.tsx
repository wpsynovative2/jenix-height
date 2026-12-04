import type { ReactNode, SVGProps } from "react";

import type { HighlightIcon } from "@/lib/content";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps): IconProps => ({
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...props,
});

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.92-2.98-.2-.31a8.18 8.18 0 1 1 6.83 3.72Zm4.5-6.12c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.36-2.93c-.25-.44.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.68c1.55.67 2.16.73 2.93.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronIcon({ direction = "right", ...props }: IconProps & { direction?: "left" | "right" | "down" }) {
  const d = { right: "M9 5l7 7-7 7", left: "M15 5l-7 7 7 7", down: "M5 9l7 7 7-7" }[direction];
  return (
    <svg {...base(props)}>
      <path d={d} />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M8 5.5v13a.6.6 0 0 0 .9.5l10.4-6.5a.6.6 0 0 0 0-1L8.9 5a.6.6 0 0 0-.9.5Z" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function ExpandIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12.5 10 17l9-10" />
    </svg>
  );
}

/* Line drawings for the highlights list — drawn to echo the building, not a generic icon set. */
const HIGHLIGHT_PATHS: Record<HighlightIcon, ReactNode> = {
  tower: (
    <>
      <path d="M9 21V5.5c0-1 .7-1.8 1.7-2l3.3-.5v18" />
      <path d="M14 21V8.5l3 .8V21M6 21h14" />
      <path d="M11.3 7h.4M11.3 10h.4M11.3 13h.4M11.3 16h.4" />
    </>
  ),
  sea: (
    <>
      <path d="M3 14c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
      <path d="M3 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
      <circle cx="16" cy="7" r="2.5" />
    </>
  ),
  curve: (
    <>
      <path d="M8 3c0 6 4 6 4 9s-4 3-4 9" />
      <path d="M12 3c0 6 4 6 4 9s-4 3-4 9" />
    </>
  ),
  pool: (
    <>
      <path d="M8 15V5.5a1.5 1.5 0 0 1 3 0M15 15V5.5a1.5 1.5 0 0 1 3 0M8 8h7M8 11.5h7" />
      <path d="M3 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
    </>
  ),
  lobby: (
    <>
      <path d="M12 3v3M8 6h8l-1.2 3H9.2Z" />
      <path d="M10 9.5 9 12M14 9.5l1 2.5M12 9.5V13" />
      <path d="M3 21c3-3 6-4 9-4s6 1 9 4" />
    </>
  ),
  lift: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M12 3v18M8.5 9.5 9.5 8l1 1.5M13.5 8.5l1 1.5 1-1.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.3 3 7.7 7 9.5 4-1.8 7-5.2 7-9.5V6Z" />
      <path d="M12 9c1.6 1.4 2.4 2.6 2.4 3.8a2.4 2.4 0 1 1-4.8 0c0-.9.4-1.7 1-2.4" />
    </>
  ),
  join: (
    <>
      <rect x="3" y="6" width="8" height="12" />
      <rect x="13" y="6" width="8" height="12" />
      <path d="M9.5 12h5M13 10.5l1.5 1.5-1.5 1.5" />
    </>
  ),
  train: (
    <>
      <rect x="6" y="3" width="12" height="14" rx="3" />
      <path d="M6 10h12M9 14h.01M15 14h.01M8.5 21 10 17M15.5 21 14 17" />
    </>
  ),
};

export function HighlightGlyph({ name, ...props }: IconProps & { name: HighlightIcon }) {
  return (
    <svg {...base({ width: 32, height: 32, strokeWidth: 1.15, ...props })}>{HIGHLIGHT_PATHS[name]}</svg>
  );
}
