import ArticleLayout from './ArticleLayout';
import ArticleSections from './ArticleSections';

export default function EditorialArticle({ article }) {
  return (
    <ArticleLayout
      path={article.path}
      title={article.title}
      description={article.description}
      published={article.date}
      intro={article.intro}
      cover={article.image}
    >
      <ArticleSections sections={article.sections} />
    </ArticleLayout>
  );
}
