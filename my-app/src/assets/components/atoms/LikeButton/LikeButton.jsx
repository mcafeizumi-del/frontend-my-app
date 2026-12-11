import { useState } from "react";
import "./LikeButton.css";

function LikeButton() {

    const [count, SetCount] = usestate(0);

    return (

        <button
         onClick={() => SetCount(count + 1)}
         className="bg-blue-500 text-white p-2 rounded"
        >
        いいね！ {count}
        </button>
        
    );
}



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