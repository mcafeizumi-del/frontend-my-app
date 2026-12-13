import ReactMarkdown from 'react-markdown';

export default function MarkdownViewer({ content, className = '' }) {
  return (
    <div
      className={`prose max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap ${className}`}
    >
      <ReactMarkdown>{content || ''}</ReactMarkdown>
    </div>
  );
}
