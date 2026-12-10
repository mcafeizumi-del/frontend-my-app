import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import LIkeButton from './assets/components/atoms/LikeButton';
import LoginButton from './assets/components/atoms/LoginButton';
import Button from '/components/atoms/Button';
import UserCard from './components/morecules/UserCard';

function App() {
  const userName = "山田太郎"; 

  return (
    <>
      <h1>こんにちは、{userName}さん！</h1>
      <div style={{ padding: "10px" }}>
      <UserCard name={"佐藤花子"} age={28} />
      </div>
    </>
  );
}

export default App;
