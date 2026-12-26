import React from "react";
import { useNavigate } from "react-router-dom";
import Quiz from "../components/Quiz";
import memes from "../data/memes";

export default function Meme() {
  const navigate = useNavigate();
  return (
    <div className="app">
      <header>
        <h1>밈 퀴즈</h1>
        <p>이미지, GIF, 영상 속 밈을 맞혀보세요.</p>
        <button className="home-back-button" onClick={() => navigate("/")}>홈으로</button>
      </header>
      <main><Quiz questions={memes} onBack={() => navigate("/")} /></main>
    </div>
  );
}
