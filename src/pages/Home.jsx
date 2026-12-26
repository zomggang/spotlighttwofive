import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const MENUS = [
  { path: "/quiz", label: "인물 퀴즈", cls: "landing-cta" },
  { path: "/meme", label: "밈 퀴즈", cls: "landing-cta landing-cta--alt" },
  { path: "/lyrics", label: "가사 퀴즈", cls: "landing-cta landing-cta--lyrics" },
  { path: "/kanji", label: "보너스 퀴즈 · 올해의 한자", cls: "landing-cta landing-cta--kanji" },
];

export default function Home() {
  const navigate = useNavigate();
  const [selectedYear, setSelectedYear] = useState(null);
  const [pending, setPending] = useState(null);

  function pathFor(menu) {
    return `${menu.path}?year=${selectedYear}`;
  }

  if (!selectedYear) {
    return (
      <div className="landing landing--centered">
        <header>
          <h1>연말 퀴즈</h1>
          <p>어느 해의 퀴즈를 풀어볼까요?</p>
        </header>
        <div className="year-select">
          <button className="year-button year-button--2025" onClick={() => setSelectedYear(2025)}>2025년 퀴즈</button>
          <button className="year-button year-button--2026" onClick={() => setSelectedYear(2026)}>2026년 퀴즈</button>
        </div>
      </div>
    );
  }

  if (pending) {
    return (
      <div className="landing landing--centered">
        <div className="confirm-box">
          <p className="confirm-title">{selectedYear}년 {pending.label}를 시작할까요?</p>
          <div className="button-group">
            <button className="landing-cta" onClick={() => navigate(pathFor(pending))}>시작하기</button>
            <button className="landing-cta landing-cta--alt" onClick={() => setPending(null)}>돌아가기</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="landing">
      <header>
        <h1>{selectedYear}년 연말 퀴즈</h1>
        <p>올해를 빛낸 인물과 밈, 노래, 한자를 함께 돌아봐요.</p>
      </header>
      <div className="landing-menu">
        {MENUS.map((menu) => (
          <button key={menu.path} className={menu.cls} onClick={() => setPending(menu)}>
            {menu.label}
          </button>
        ))}
      </div>
      <button className="year-switch-button" onClick={() => setSelectedYear(null)}>연도 다시 선택</button>
      <footer><small>즐겁게 풀고, 함께 웃는 연말 퀴즈</small></footer>
    </div>
  );
}
