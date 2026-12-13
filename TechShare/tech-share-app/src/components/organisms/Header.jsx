import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Logo from '../atoms/Logo';
import Button from '../atoms/Button';

export default function Header() {
  const { user, login, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-gray-600">
                ようこそ、{user.name}さん
              </span>
              <Link
                to="/create"
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition"
              >
                記事を書く
              </Link>
              <Button variant="ghost" onClick={logout}>
                ログアウト
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={login}>
              ログイン
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
