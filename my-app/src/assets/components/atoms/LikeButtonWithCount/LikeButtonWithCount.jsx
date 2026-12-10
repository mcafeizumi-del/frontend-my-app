import { useState } from 'react';
import ".LikeButtonWithCount.css";

export default function LikeButtonWithCount() {

 const [count, setCount] = useState(0);
 const [isLiked, setIsLiked] = useState(false);

 const handleClick =() => {

    setIsLiked(!isLiked);
    setCount(isLiked ? count - 1 : count + 1);
}

return (
  <button
    className={`like-button ${isLiked ? "liked" : ""}`}
    onClick={handleLikeClick}
  >
    {isLiked ? `💗 いいね (${count})` : "💛 いいね"}
  </button>
);
}
