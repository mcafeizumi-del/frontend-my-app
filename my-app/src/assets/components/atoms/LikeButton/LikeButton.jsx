import { useState } from "react";
import "./LikeButton.css";

export default function LIkeButton(){

    const [isLiked, setIsLiked] = useState(false);

    const toggleLike = () => {
        setIsLiked(!isLiked);
    };

return (
    <button className={isLiked ? "liked" : ""} onClick={toggleLike}>
        {isLiked ? "いいね済み" : "いいね"}
    </button>
 );
}