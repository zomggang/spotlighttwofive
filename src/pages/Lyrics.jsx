import React from "react";
import { useNavigate } from "react-router-dom";
import LyricsQuiz from "../components/LyricsQuiz";
import lyrics from "../data/lyrics";

export default function Lyrics() {
  const navigate = useNavigate();
  return (
    <div className="app">
      <header>
        <h1>가사 퀴즈</h1>
        <p>한 줄씩 공개되는 가사를 듣고 노래를 맞혀보세요.</p>
        <button className="home-back-button" onClick={() => navigate("/")}>홈으로</button>
      </header>
      <main><LyricsQuiz songs={lyrics} onBack={() => navigate("/")} /></main>
    </div>
  );
}
