import { AsciiReveal } from 'ascii-reveal';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';

export type PageRevealProps = {
  children: ReactNode;
};

/**
 * ASCII decode effect for page content (https://github.com/quanhoangindex/ascii-reveal, MIT).
 * Plays when you move to another page, and sections below the fold decode as they
 * scroll into view. The first page load is not animated, because the prerendered
 * text is already readable. With reduced motion the library uses a short fade.
 */
export function PageReveal({ children }: PageRevealProps) {
  const { pathname } = useLocation();

  // A new key per page remounts the wrapper, so every page change plays the reveal.
  return (
    <AsciiReveal key={pathname} preset="decode" lazy className="ascii-theme">
      {children}
    </AsciiReveal>
  );
}
