import { useState } from "react";
import "./Button.css";

export default function Button({color = "gry",text = "ボタン"})  {
    return (
        <button className={'btn-${color}'}>{text}</button>
    );
};
