import { useEffect, useState } from 'react';
import { useSearch } from '../hooks/useSearch';
import SearchBar from '../components/molecules/SearchBar';
import ArticleList from '../components/organisms/ArticleList';
import { dummyArticles } from '../data/dummyArticles';

// 【バックエンド連携】課題①で作成した json-server のエンドポイント
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${BASE_URL}/articles`;
const LOCAL_STORAGE_KEY = 'techshare_local_articles';

export default function Home() {
  const [articles, setArticles] = useState([]);

  // 【17 課題⑦】検索カスタムフック（必要最小限の組み込み）
  const { searchQuery, setSearchQuery, filteredArticles } = useSearch(articles);

  useEffect(() => {
    // 【バックエンド連携】GET /articles で記事一覧を取得
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => setArticles(data))
      .catch(() => {
        // バックエンド未起動時のフォールバック（ローカル投稿記事があれば優先表示）
        const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
        setArticles(saved.length > 0 ? saved : dummyArticles);
      });
  }, []);

  return (
    <div>
      <SearchBar
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <ArticleList articles={filteredArticles} />
    </div>
  );
}