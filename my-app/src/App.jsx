
import './App.css';

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from 'react-router-dom';

import Home from './components/pages/Home';
import About from './components/pages/About';
import UserDetail from './components/pages/UserDetail';
import UserList from './components/pages/UserList';

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <ul>
            <li>
              <NavLink to="/">ホーム</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/users">ユーザー一覧</NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/users/:id" element={<UserDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
