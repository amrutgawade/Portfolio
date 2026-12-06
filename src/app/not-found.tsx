import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="shell flex min-h-[100svh] flex-col justify-end pb-[clamp(64px,10vw,140px)] pt-32">
      <p className="font-mono text-[13px] text-cyan">404</p>
      <h1 className="display mt-4 text-[clamp(3.2rem,11vw,10rem)]">Nothing here.</h1>
      <p className="mt-6 max-w-[38ch] text-[17px] leading-[1.55] text-muted">
        This page doesn&apos;t exist, or it moved when the site was rebuilt. The work and contact details are on the home page.
      </p>
      <div className="mt-10 flex items-center gap-8 text-[15px]">
        <Link href="/" className="inline-flex h-12 items-center rounded-full bg-fg px-6 text-bg transition-opacity duration-300 hover:opacity-90">
          Go to the home page
        </Link>
        <Link href="/#work" className="link-u text-muted hover:text-fg">
          See the work
        </Link>
      </div>
    </section>
  );
}
