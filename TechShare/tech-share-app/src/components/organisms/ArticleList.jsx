import ArticleCard from '../molecules/ArticleCard';

export default function ArticleList({ articles }) {
  if (articles.length === 0) {
    return <p className="text-gray-500">記事が見つかりません。</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
