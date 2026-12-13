export default function ArticleMeta({ author, createdAt, className = '' }) {
  return (
    <p className={`text-gray-500 text-sm ${className}`}>
      <span>{author}</span>
      <span className="mx-2">·</span>
      <span>{createdAt}</span>
    </p>
  );
}
