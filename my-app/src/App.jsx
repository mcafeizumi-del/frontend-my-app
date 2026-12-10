import './App.css';
import { Routes,Route } from "react-router-dom";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import UserDetail from "./components/pages/UserDetail";

function App() {
 return (
   <Routes>
    <Route path="/" element={<Home />} />
    <Route Path="/about" element={<About />} />
    <Route Path="/user/:id" element={<UserDetail />} />
   </Routes>
  );
};