import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();
const AUTH_STORAGE_KEY = 'techshare_auth_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem(AUTH_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });

  // 【バックエンド連携メモ】
  // 資料の仕様に合わせて 'book Taro' で簡易ログインし、タブ内のリロードでも維持します。
  const login = () => {
    const nextUser = { name: 'Book Taro' };
    setUser(nextUser);
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
