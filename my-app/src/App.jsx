import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import LIkeButton from './assets/components/atoms/LikeButton';
import LoginButton from './assets/components/atoms/LoginButton';
import Button from './components/atoms/Button';

function App() {
 
  return (
    <>
           <Button color="btn-blue"
      text="送信する" />
      <Button color="btn-red"
      text="キャンセル" />
    </>
  );
}

export default App;
