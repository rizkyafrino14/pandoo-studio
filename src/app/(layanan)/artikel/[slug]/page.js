import { notFound } from 'next/navigation';
import EditorialArticle from '@/components/EditorialArticle';
import { articleBatch27to01 } from '@/lib/artikel-27-01';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(articleBatch27to01).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articleBatch27to01[slug];
  if (!article) notFound();
  return pageMetadata({
    path: article.path,
    title: article.title + ' | Pandoo Studio',
    description: article.description,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const article = articleBatch27to01[slug];
  if (!article) notFound();
  return <EditorialArticle article={article} />;
}
