import ArticleMeta from '../molecules/ArticleMeta';
import ActionButtons from '../molecules/ActionButtons';
import MarkdownViewer from '../atoms/MarkdownViewer';

export default function ArticleDetail({ article, canEdit, onDelete }) {
  return (
    <article className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">{article.title}</h1>
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
        <ArticleMeta author={article.author} createdAt={article.createdAt} />
        {canEdit && (
          <ActionButtons articleId={article.id} onDelete={onDelete} />
        )}
      </div>
      <MarkdownViewer content={article.content} />
    </article>
  );
}
