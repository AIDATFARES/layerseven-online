'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * LayerSeven TV mark: three stacked layers (white top, lilac middle, amber base) on a solid indigo rounded square.
 * Same drawing as public/brand/layerseven-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ls-logo__mark">
      <rect width="64" height="64" rx="14" fill="#3a35b8" />
      <path d="M32 11l21 11-21 11-21-11z" fill="#ffffff" />
      <path d="M11 32l21 11 21-11" fill="none" stroke="#cfcdfb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 42l21 11 21-11" fill="none" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** LayerSeven TV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="ls-logo" aria-label="LayerSeven TV, home" onClick={onClick}>
      <LogoMark />
      <span className="ls-logo__text">
        <span className="ls-logo__name">LayerSeven</span>
        <span className="ls-logo__sub">&nbsp;TV</span>
      </span>
    </Link>
  );
}
