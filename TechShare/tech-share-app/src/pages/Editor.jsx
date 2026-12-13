import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ArticleEditorForm from '../components/organisms/ArticleEditorForm';
import { dummyArticles } from '../data/dummyArticles';

// 【バックエンド連携】課題①で作成した json-server のエンドポイント
const API_URL = 'http://localhost:3000/articles';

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
        const fallback = dummyArticles.find((item) => item.id === id);
        if (fallback) {
          setTitle(fallback.title);
          setContent(fallback.content);
        }
      });
  }, [id, isEditMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    try {
      if (isEditMode) {
        // 【バックエンド連携】PATCH /articles/:id で記事を更新
        await fetch(`${API_URL}/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, content }),
        });
        navigate(`/articles/${id}`);
      } else {
        const today = new Date().toISOString().split('T')[0];
        // 【バックエンド連携】POST /articles で記事を新規作成
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            content,
            author: user.name,
            createdAt: today,
          }),
        });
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
