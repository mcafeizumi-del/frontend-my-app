import { useState } from "react";
import "./LoginButton.css";


export default function LoginButton(){

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const toggleLike = () => {
        setIsLoggedIn(!isLoggedIn);
    };

return (
    <button className={isLoggedIn ? "logged-in" : ""} onClick={toggleLogin}>
        {isLoggedIn ? "ログアウト" : "ログイン"}
    </button>
 );
}