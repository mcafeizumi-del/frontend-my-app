import { Link } from 'react-router-dom';
import "./Home.css";
import { UserCard } from "../molicules/UserCard/UserCard"

export default function Button({ color = "gray",text = "ボタン"}) {

    const [isActive, setIsActive] = useState(true);

    return (
        <button
          className={'p4 text-white ${isActive ? "bg-blue-500" : "bg-gray-500"}'}
          onClick={() => setIsActive(!isActive)}
        >
            {text}
        </button>
    );
}

const Home = () => {
    return (
        <div>
            <h1>Homeページ</h1>
            <p className="text-blue-400 text-4xl">ここはトップページです。</p>            
            <NavLink to="/about">Topページ</NavLink>
            <br />
            <NavLink to="/about">Aboutページ</NavLink>
            <NavLink to="/Users/1">UserDetailページ</NavLink>

            <Button text="ボタン" />
        </div>
    );
};


