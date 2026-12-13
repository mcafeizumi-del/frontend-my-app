import { Link } from 'react-router-dom';
import Button from '../atoms/Button';

export default function ActionButtons({ articleId, onDelete }) {
  return (
    <div className="flex gap-2">
      <Link
        to={`/edit/${articleId}`}
        className="px-4 py-2 border border-blue-500 text-blue-500 rounded text-sm font-medium hover:bg-blue-50 transition"
      >
        編集
      </Link>
      <Button variant="outlineRed" onClick={onDelete}>
        削除
      </Button>
    </div>
  );
}
