import { useEffect } from 'react';
import { useState } from 'react';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import { Routes,Route } from "react-router-dom";
import LIkeButton from './assets/components/atoms/LikeButton/LikeButton';
import LoginButton from './assets/components/atoms/LoginButton/LoginButton';
import Button from '/components/atoms/Button';
import UserCard from './components/morecules/UserCard';
import LikeButtonWithCount from './assets/components/atoms/LikeButtonWithCount/LikeButtonWithCount';

function App() {
  const userName = "山田太郎"; 
  const [data, setData] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleClick = () => {
    alert("ボタンがクリックされました！");
  };

  const handleChange = (e) => {
    console.log(e.target.value);
  };


 useEffect(() => {

 fetchData();

  const fetchUsers = async () => {
    setIsLoading(true);

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!response.ok) throw new Error('エラーが発生しました');
      const data = await response.json(); 
      setUsers(data); 
     } catch (err) {
       setError('データの取得に失敗しました');
     } finally {
       setIsLoading(false); //ローディングをオフ
     }
   };
   fetchUsers();
  }, []);

    if (isLoading) return <p>読み込み中...</p>;
    if (error) return <p>{error}</p>;
    return (
      <ul>
        {users.map(user => (
          <li key={users.id}>{isSecureContext.name}</li>
        ))}
      </ul>
    );
     

  function Counter() {
    const [count, setCount] = useState(0);

    return (
      <button onclick={() => setCount(count + 1)}>
      </button>
    );
  }

  function TextInput() {
    const [text, setText] = useStat("");

    return (
      <div>
       <p>入力内容：{text}</p> 
       <Inpit
       type="text"
       value={text}
       onChange={(e) => setText(e.target.value)}
       />
      </div>

    )
  }
  return (
    <>
      <h1>こんにちは、{userName}さん！</h1>
      <div style={{ padding: "10px" }}>
      <UserCard name={"佐藤花子"} age={28} />
      </div>
      <LikeButtonWithCount />
      <button onClock={handleClick}>ここをクリック</button>
      <input
       type="text"
       onChange={handleChange}
       placeholder="文字を入力してください"
       />
      <Counter />
      <TextInput />
    </>
  );
}
export default function GreetingApp() {
  const [name, setName] = useState( '' );

  return (
    <div>
     <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="名前を入力してください"
      />
      <div>
        <h2>APIが取得したデータ</h2>
        <div>Name:{data.name}</div>
        <div>Average Age:{data.age}</div>
        {isLoading ? (
          "Loading..."
        ) :(
          <ul>
            {users.map((user) => (
              <li Key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
        {error ? "エラーが発生しました" : ""}
      </div>

      {/* 3. Stateの表示（リアルタイムに更新）*/}
      <p>こんにちは、{name}さん！</p>
    </div>
  )
}