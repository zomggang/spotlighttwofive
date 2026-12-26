import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import kanji from "../data/kanji";

export default function Kanji() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [rainAnswered, setRainAnswered] = useState(false);
  const current = kanji[index];

  function next() {
    setIndex((value) => (value + 1) % kanji.length);
    setRevealed(false);
    setRainAnswered(false);
  }

  return (
    <div className="app">
      <header>
        <h1>{"\uc77c\ubcf8 \uc62c\ud574\uc758 \ud55c\uc790"}</h1>
        <p>{"\uc5f0\ub3c4\ub97c \ubcf4\uace0 \uadf8\ud574\uc758 \ud55c\uc790\ub97c \ub9de\ud600\ubcf4\uc138\uc694."}</p>
        <button className="home-back-button" onClick={() => navigate("/")}>{"\ud648\uc73c\ub85c"}</button>
      </header>
      <main className="kanji-quiz">
        <div className="meta"><span>{index + 1} / {kanji.length}</span><span>{current.year}{"\ub144"}</span></div>
        <div className="kanji-card">
          <div className="kanji-year">{current.year}</div>
          {!revealed ? (
            <button className="kanji-hidden" onClick={() => setRevealed(true)}>{"\ud55c\uc790 \uacf5\uac1c\ud558\uae30"}</button>
          ) : (
            <>
              <div className="kanji-character">{current.character}</div>
              <div className="kanji-meaning">{current.meaning}</div>
              <p className="kanji-hint">{current.hint}</p>
              {current.image && <img className="kanji-official-image" src={current.image} alt={`${current.year} 올해의 한자 공식 이미지`} />}
              {current.bonus && (
                <div className="kanji-bonus">
                  <strong>{current.bonus.title}</strong>
                  <div className="kanji-bonus-answer">{current.bonus.answer}</div>
                  <p>{current.bonus.detail}</p>
                  <small>{current.bonus.candidate}</small>
                  <div className="rain-bonus-question">
                    <strong>보너스 퀴즈: 가장 비가 많이 온 달은?</strong>
                    {!rainAnswered ? (
                      <div className="rain-options">
                        {["6월", "8월", "9월", "11월"].map((month) => (
                          <button key={month} onClick={() => setRainAnswered(month === "9월")}>
                            {month}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <>
                        <div className="rain-answer">정답: 9월 · 696.5mm</div>
                        <div className="rainfall-table">
                          {current.bonus.monthlyRainfall.map(({ month, mm }) => (
                            <div key={month}><span>{month}월</span><strong>{mm}mm</strong></div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
        <button className="next-question-button" onClick={revealed ? next : () => setRevealed(true)}>
          {revealed ? "\ub2e4\uc74c \uc5f0\ub3c4" : "\uc815\ub2f5 \ubcf4\uae30"}
        </button>
      </main>
    </div>
  );
}
