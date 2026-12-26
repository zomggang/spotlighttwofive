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
  const [pending, setPending] = useState(null);

  if (pending) {
    return (
      <div className="landing landing--centered">
        <div className="confirm-box">
          <p className="confirm-title">{pending.label}를 시작할까요?</p>
          <div className="button-group">
            <button className="landing-cta" onClick={() => navigate(pending.path)}>시작하기</button>
            <button className="landing-cta landing-cta--alt" onClick={() => setPending(null)}>돌아가기</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="landing">
      <header>
        <h1>연말 퀴즈</h1>
        <p>올해를 빛낸 인물과 밈, 노래, 한자를 함께 돌아봐요.</p>
      </header>
      <div className="landing-menu">
        {MENUS.map((menu) => (
          <button key={menu.path} className={menu.cls} onClick={() => setPending(menu)}>
            {menu.label}
          </button>
        ))}
      </div>
      <footer><small>즐겁게 풀고, 함께 웃는 연말 퀴즈</small></footer>
    </div>
  );
}
