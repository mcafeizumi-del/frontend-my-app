import { useState } from "react";
import "UserCard.css";

const UserCard = (props) => {
    return (
        <div className="User-Card">
            <h2 className="user-name">名前：{props.name}</h2>
            <p className="user-age>">年齢:{props.age}</p>
        </div>
    );
};

export default UserCard;