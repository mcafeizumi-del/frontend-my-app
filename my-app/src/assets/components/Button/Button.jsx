import { useState } from "react";
import "./Button.css";

export default function Button({ color = "gry", text = "ボタン" })  {

    const [isActive, setIsActive] = useState(true);
    return (
        <button
          className={'p-4 text-white &{isActive ? "bg-blue-500" : "bg-gray-500"}'}
          onClick={() => setIsActive(!isActive)}
          >
            {text}
            </button>
    );
}
