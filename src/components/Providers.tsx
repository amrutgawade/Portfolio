'use client';

import { ThemeProvider } from 'next-themes';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { ReadyCtx, useSmooth } from '../lib/hooks';
import { SmoothScroll } from '../lib/smooth';
import { Footer, Loader, Nav, ScrollProgress } from './Chrome';
import { Cursor } from './Cursor';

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
  const [ready, setReady] = useState(false);
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
      <SmoothScroll>
        <ReadyCtx.Provider value={ready}>
          <Loader onDone={() => setReady(true)} />
          <HashLanding />
          <Cursor />
          <ScrollProgress />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </ReadyCtx.Provider>
      </SmoothScroll>
    </ThemeProvider>
  );
}
