import EditorialArticle from '@/components/EditorialArticle';
import { articleBatch } from '@/lib/artikel-21-22';

const article = articleBatch['proposal-usaha-sederhana'];
export const metadata = article.metadata;
export default function Page() { return <EditorialArticle article={article} />; }
