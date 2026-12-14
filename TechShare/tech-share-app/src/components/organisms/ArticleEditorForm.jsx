import Input from '../atoms/Input';
import Textarea from '../atoms/Textarea';
import Button from '../atoms/Button';
import MarkdownViewer from '../atoms/MarkdownViewer';

export default function ArticleEditorForm({
  isEditMode,
  title,
  onTitleChange,
  content,
  onContentChange,
  onSubmit,
  isSubmitting = false,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          {isEditMode ? '記事の編集' : '新規記事作成'}
        </h1>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="cursor-pointer"
        >
          {isEditMode ? '更新する' : '投稿する'}
        </Button>
      </div>

      <Input
        type="text"
        value={title}
        onChange={onTitleChange}
        placeholder="記事タイトル"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Textarea
            value={content}
            onChange={onContentChange}
            placeholder="マークダウンで本文を記述..."
            rows={18}
          />
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 min-h-[420px] overflow-y-auto">
          {content ? (
            <MarkdownViewer content={content} />
          ) : (
            <p className="text-gray-400 text-sm">プレビュー領域</p>
          )}
        </div>
      </div>
    </form>
  );
}