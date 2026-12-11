import { Link } from "react-router-dom";
import UserCard from "../molecules/UserCard/UserCard";
import ProfileCard from "../molecules/ProfileCard/ProfileCard";

const DUMMY_USERS = [
    { id: '1', name: '山田太郎', age:28, hobby: '読書' },
    { id: '2', name: '佐藤花子', age:32, hobby: '映画鑑賞' },
    { id: '3', name: '鈴木一郎', age:24, hobby: 'キャンプ' },
 ];

 function UserList() {
    return (
        <div>
            <h1>ユーザー一覧ページ</h1>
            <ul className="grid grid-cols-1 md:grid-cols-3">
                {DUMMY_USERS.map(user => (
                    <li key={user.id}>
                        <ProfileCard name={user.name} age={user.age} />
                        <Link to={'/users/${user.id}'}>{user.name} ({user.age}歳 - {user.hobby}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
 }

 export default ProfileCard;