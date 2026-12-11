import { useParams } from 'react-router-dom';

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
