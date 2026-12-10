import { useParams } from 'react-router-dom';

const DUMMY_USERS = [
    { id: '1', name: '山田太郎', age:28, hobby: '読書' },
    { id: '2', name: '佐藤花子', age:32, hobby: '映画鑑賞' },
    { id: '3', name: '鈴木一郎', age:24, hobby: 'キャンプ' },

 ];

const getUserData = (taegetId) => {

    return DUMMY_USERS.find(user => user.id === targetID);
};

function UserDetail() {
  const { id } = useParams();

  const user = getUserData(id);

    return (
        <div>
            <h2>{user.namu}さんの詳細</h2>
            <p>ユーザーID: {id}</p>
            <p>年齢： {user.age}歳</p>
            <p>趣味： {user.hobby}</p>
        </div>
    );
};

export default UserDetail;
