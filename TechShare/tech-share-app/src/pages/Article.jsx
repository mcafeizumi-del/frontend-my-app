import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ArticleDetail from '../components/organisms/ArticleDetail';
import { dummyArticles } from '../data/dummyArticles';

// 【バックエンド連携】課題①で作成した json-server のエンドポイント
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${BASE_URL}/articles`;
const LOCAL_STORAGE_KEY = 'techshare_local_articles';

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    // 【バックエンド連携】GET /articles/:id で特定の記事を取得
    fetch(`${API_URL}/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => setArticle(data))
      .catch(() => {
        // バックエンド未起動時のフォールバック（ローカル投稿記事も検索対象に含める）
        const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
        const all = saved.length > 0 ? saved : dummyArticles;
        const fallback = all.find((item) => item.id === id);
        setArticle(fallback || null);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('この記事を削除しますか？')) return;

    try {
      // 【バックエンド連携】DELETE /articles/:id で記事を削除
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('削除に失敗しました');
    } catch {
      // バックエンド未起動時のローカル削除フォールバック
      const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
      const baseList = saved.length > 0 ? saved : dummyArticles;
      const filtered = baseList.filter((item) => item.id !== id);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
    }
    navigate('/');
  };

  if (!article) {
    return <div className="text-center py-10 text-gray-500">読み込み中...</div>;
  }

  const canEdit = Boolean(user && user.name === article.author);

  return (
    <ArticleDetail
      article={article}
      canEdit={canEdit}
      onDelete={handleDelete}
    />
  );
}