import './App.css';
import { Routes,Route,NavLink } from "react-router-dom";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import UserDetail from "./components/pages/UserDetail";
import UserList from "./components/pages/UserList";
import { BrowserRouter, NavLink } from 'react-router-dom';


function App() {
  return (
    <>
     <nav>
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/users">User List</NavLink>
        </li>
      </ul>
     </nav>
    </>
  );
}


function App() {
  return (

    <BrowserRouter>
     <nav>
      {/* ② NavLinkを使ったナビゲーション */}
      <NavLink to="/">ホーム</NavLink>
      <NavLink to="/users">ユーザー一覧</NavLink>
     </nav>

     {/* この下にRoutesを配置 */}
     <PageRoutes />
    </BrowserRouter>
  );
};


function App() {
 return (
   <Routes>
    <Route path="/" element={<Home />} />
    <Route Path="/about" element={<About />} />
    <Route Path="/user/:id" element={<UserList />} />
    <Route Path="/user/:id" element={<UserDetail />} />
   </Routes>
  );
};