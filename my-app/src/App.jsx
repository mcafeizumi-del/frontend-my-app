import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import LIkeButton from './assets/components/atoms/LikeButton/LikeButton';
import LoginButton from './assets/components/atoms/LoginButton/LoginButton';
import Button from '/components/atoms/Button';
import UserCard from './components/morecules/UserCard';
import LikeButtonWithCount from './assets/components/atoms/LikeButtonWithCount/LikeButtonWithCount';

function App() {
  const userName = "山田太郎"; 

  const handleClick = () => {
    alert("ボタンがクリックされました！");
  };

  const handleChange = (e) => {
    console.log(e.target.value);
  };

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

      {/* 3. Stateの表示（リアルタイムに更新）*/}
      <p>こんにちは、{name}さん！</p>
    </div>
  )
}