import EditorialArticle from '@/components/EditorialArticle';
import { articleBatch } from '@/lib/artikel-21-22';

const article = articleBatch['email-usaha-profesional'];
export const metadata = article.metadata;
export default function Page() { return <EditorialArticle article={article} />; }
