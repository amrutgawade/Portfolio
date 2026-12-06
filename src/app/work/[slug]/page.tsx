import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyView } from '../../../components/CaseStudyView';
import { PERSON, PROJECTS, SITE_URL, projectBySlug } from '../../../data/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  const title = `${p.name}, a case study`;
  const description = `${p.name}: ${p.line} ${p.role} by ${PERSON.name}. Built with ${p.stack.join(', ')}.`;
  return {
    title,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/work/${p.slug}`,
      title: `${title} | Amrut Gawade`,
      description,
      images: [{ url: p.cover.src.src, width: p.cover.src.width, height: p.cover.src.height, alt: p.cover.alt }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | Amrut Gawade`, description, images: [p.cover.src.src] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.name,
    description: p.line,
    url: `${SITE_URL}/work/${p.slug}`,
    image: `${SITE_URL}${p.cover.src.src}`,
    creator: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: PERSON.name },
    keywords: p.stack.join(', '),
    sameAs: p.liveUrl,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CaseStudyView slug={p.slug} />
    </>
  );
}
