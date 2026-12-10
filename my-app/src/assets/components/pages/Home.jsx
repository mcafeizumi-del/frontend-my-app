import { NavLink } from 'react-router-dom';
import "./Home.css";

const Home = () => {
    return (
        <div>
            <h1>Homeページ</h1>
            <p>ここはトップページです。</p>            
            <NavLink to="/about">Topページ</NavLink>
            <br />
            <NavLink to="/about">Aboutページ</NavLink>
            <NavLink to="/Users/1">UserDetailページ</NavLink>
        </div>
    );
};

export default Home;
