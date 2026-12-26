import EditorialArticle from '@/components/EditorialArticle';
import { pageMetadata } from '@/lib/seo';
import { articleBatch23to26 } from '@/lib/artikel-23-26';

const article = articleBatch23to26['microsoft-percepat-target-kriptografi-pascakuantum'];

export const metadata = pageMetadata({
  path: article.path,
  title: article.title + ' | Pandoo Studio',
  description: article.description,
});

export default function Page() {
  return <EditorialArticle article={article} />;
}