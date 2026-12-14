import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ArticleEditorForm from '../components/organisms/ArticleEditorForm';
import { dummyArticles } from '../data/dummyArticles';

// 【バックエンド連携】課題①で作成した json-server のエンドポイント
// 変更後（【バックエンド連携】環境変数 VITE_API_URL があれば本番URL、無ければローカルを使用）
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${BASE_URL}/articles`;
const LOCAL_STORAGE_KEY = 'techshare_local_articles';

export default function Editor() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 未ログイン時はトップページへリダイレクト
  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  // 編集モード時は既存記事を取得
  useEffect(() => {
    if (!isEditMode) return;

    // 【バックエンド連携】GET /articles/:id で編集対象の記事を取得
    fetch(`${API_URL}/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
      })
      .catch(() => {
        // バックエンド未起動時のフォールバック
        const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
        const all = saved.length > 0 ? saved : dummyArticles;
        const fallback = all.find((item) => item.id === id);
        if (fallback) {
          setTitle(fallback.title);
          setContent(fallback.content);
        }
      });
  }, [id, isEditMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    if (!title.trim() || !content.trim()) {
      alert('タイトルと本文の両方を入力してください。');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isEditMode) {
        // 【バックエンド連携】PATCH /articles/:id で記事を更新
        const res = await fetch(`${API_URL}/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, content }),
        });
        if (!res.ok) throw new Error('更新に失敗しました');
        navigate(`/articles/${id}`);
      } else {
        const today = new Date().toISOString().split('T')[0];
        const newArticlePayload = {
          title,
          content,
          author: user.name,
          createdAt: today,
        };

        // 【バックエンド連携】POST /articles で記事を新規作成
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newArticlePayload),
        });
        if (!res.ok) throw new Error('投稿に失敗しました');
        navigate('/');
      }
    } catch {
      // 【フォールバック】バックエンド(json-server)未起動時でもホーム画面に反映させるためローカル保存
      const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
      const baseList = saved.length > 0 ? saved : dummyArticles;

      if (isEditMode) {
        const updated = baseList.map((item) =>
          item.id === id ? { ...item, title, content } : item
        );
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        navigate(`/articles/${id}`);
      } else {
        const today = new Date().toISOString().split('T')[0];
        const newArticle = {
          id: String(Date.now()),
          title,
          content,
          author: user.name,
          createdAt: today,
        };
        localStorage.setItem(
          LOCAL_STORAGE_KEY,
          JSON.stringify([newArticle, ...baseList])
        );
        navigate('/');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <ArticleEditorForm
      isEditMode={isEditMode}
      title={title}
      onTitleChange={(e) => setTitle(e.target.value)}
      content={content}
      onContentChange={(e) => setContent(e.target.value)}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    />
  );
}