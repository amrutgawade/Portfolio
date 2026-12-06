'use client';

import { ThemeProvider } from 'next-themes';
import { usePathname } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { useSmooth } from '../lib/hooks';
import { SmoothScroll } from '../lib/smooth';
import { Footer, Nav, ScrollProgress } from './Chrome';

/** After arriving on the home page with a #section in the URL, land on that section. */
function HashLanding() {
  const pathname = usePathname();
  const { scrollTo, lenis } = useSmooth();
  useEffect(() => {
    if (pathname !== '/' || !window.location.hash) return;
    const id = window.location.hash;
    const t = setTimeout(() => scrollTo(id, { immediate: true }), 60);
    return () => clearTimeout(t);
  }, [pathname, scrollTo, lenis]);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <SmoothScroll>
        <HashLanding />
        <ScrollProgress />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </SmoothScroll>
    </ThemeProvider>
  );
}
