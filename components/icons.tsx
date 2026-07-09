import * as React from 'react';

type P = React.SVGProps<SVGSVGElement>;

/** Full tomato mascot used in the logo. */
export function TomatoLogo(props: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" {...props}>
      <path d="M30 8c-4-3-9-2-9-2s2 4 6 5" stroke="#3f7a32" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M32 12c3-4 8-3 8-3s-1 5-6 6"
        stroke="#3f7a32"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="32" cy="38" rx="22" ry="20" fill="#ec4b2e" />
      <path
        d="M32 18l4 6 7-1-3 6 4 5-7 1-2 7-5-5-6 3 1-7-6-3 6-4-1-7z"
        fill="#5da24a"
        transform="translate(0 -2) scale(0.62) translate(20 6)"
      />
      <path d="M20 22l4 5 6-2 5 4 6-3 2 5" fill="#5da24a" opacity="0" />
      <path d="M18 24c5-6 23-6 28 0-3-6-25-6-28 0z" fill="#5da24a" />
      <ellipse cx="24" cy="40" rx="3" ry="3.4" fill="#3a2a26" />
      <ellipse cx="40" cy="40" rx="3" ry="3.4" fill="#3a2a26" />
      <path d="M27 46q5 5 10 0" stroke="#3a2a26" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="18" cy="45" r="3.4" fill="#f7a79e" />
      <circle cx="46" cy="45" r="3.4" fill="#f7a79e" />
    </svg>
  );
}

/** Small round tomato face (Generate / Download / My Library). */
export function TomatoFace(props: P) {
  return (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <path d="M17 7c-2-2-6-1-6-1s1 3 4 3.5" stroke="#3f7a32" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="23" r="14" fill="#ec4b2e" />
      <path d="M12 15c4-4 12-4 16 0-2-4-14-4-16 0z" fill="#5da24a" />
      <circle cx="15" cy="24" r="2" fill="#3a2a26" />
      <circle cx="25" cy="24" r="2" fill="#3a2a26" />
      <path d="M16 28q4 4 8 0" stroke="#3a2a26" strokeWidth="1.7" strokeLinecap="round" fill="none" />
      <circle cx="11" cy="27" r="2.4" fill="#f7a79e" />
      <circle cx="29" cy="27" r="2.4" fill="#f7a79e" />
    </svg>
  );
}

/** White version for use on the red Generate/Download buttons. */
export function TomatoFaceWhite(props: P) {
  return (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <circle cx="20" cy="22" r="15" fill="#fff" />
      <circle cx="14" cy="22" r="2.1" fill="#ec4b2e" />
      <circle cx="26" cy="22" r="2.1" fill="#ec4b2e" />
      <path d="M15 27q5 4 10 0" stroke="#ec4b2e" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="10" cy="25" r="2.3" fill="#f7a79e" />
      <circle cx="30" cy="25" r="2.3" fill="#f7a79e" />
      <path d="M17 8c-2-2-6-1-6-1s1 3 4 3.5" stroke="#5da24a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function IconGlyph(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="13" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 12h.01M15 12h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M9.5 15q2.5 2 5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 5c-1-1-3-1-3-1s.5 2 2 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BackgroundGlyph(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 16l5-5 4 4 3-3 6 5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="9" cy="10" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function LibraryGlyph(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="4" y="4" width="6" height="16" rx="1.4" stroke="currentColor" strokeWidth="1.7" />
      <rect x="12" y="8" width="6" height="12" rx="1.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M7 8h0M15 12h0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function Chevron(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Expand(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UploadGlyph(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 16V5m0 0L8 9m4-4l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Sparkle(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z"
        fill="currentColor"
      />
      <path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export function Check(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
