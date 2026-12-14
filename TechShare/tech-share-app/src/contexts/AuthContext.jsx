import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // 【バックエンド連携メモ】
  // 資料の仕様に合わせて 'Book Taro' で簡易ログインします。
  // ※既存 db.json の記事（Ichiro Suzuki / Hanako Yamada）の編集・削除を試す場合は、
  // 一時的に name を 'Ichiro Suzuki' に変えるか、新規記事を投稿してテストしてください。
  const login = () => setUser({ name: 'Book Taro' });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
