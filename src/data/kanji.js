const official2026Image = "https://www.kanken.or.jp/kotoshinokanji/common/images/former/2026/kotoshinokanji_taisho_2026.webp";
const tokyoRainfall2026 = [
  { month: 1, mm: 7.5 }, { month: 2, mm: 58.0 }, { month: 3, mm: 122.5 },
  { month: 4, mm: 162.0 }, { month: 5, mm: 115.5 }, { month: 6, mm: 436.5 },
  { month: 7, mm: 132.5 }, { month: 8, mm: 286.0 }, { month: 9, mm: 696.5 },
  { month: 10, mm: 44.5 }, { month: 11, mm: 157.5 }, { month: 12, mm: 140.0 },
];

const kanji = [
  { year: 2019, character: "令", meaning: "\uba85\ub839\ud560 \ub839", hint: "\ub808\uc774\uc640(令和)가 시작된 해" },
  { year: 2020, character: "密", meaning: "\ube7d\ube7d\ud560 \ubc00", hint: "3밀(밀집·밀접·밀폐)을 피하던 해" },
  { year: 2021, character: "金", meaning: "\uc1e0 \uae08", hint: "도쿄 올림픽의 금메달" },
  { year: 2022, character: "戦", meaning: "\uc2f8\uc6c0 \uc804", hint: "전쟁과 스포츠 경쟁을 함께 떠올린 해" },
  { year: 2023, character: "税", meaning: "\uc138\uae08 \uc138", hint: "세금과 증세 논의가 이어진 해" },
  { year: 2024, character: "金", meaning: "\uc1e0 \uae08", hint: "금메달과 정치자금 문제가 함께 있었던 해" },
  { year: 2025, character: "熊", meaning: "\uacf0 \uc6c5", hint: "곰 출몰과 피해가 사회 문제가 된 해" },
  {
    year: 2026,
    character: "嵐",
    meaning: "\ud3ed\ud48d \ub78c",
    hint: "아라시 활동 종료와 태풍·호우를 상징한 해",
    image: official2026Image,
    bonus: {
      title: "2026년 도쿄의 비 기록",
      answer: "37일 연속",
      detail: "8월 27일부터 10월 2일까지 강수를 관측했고, 9월은 모든 날에 비가 내렸습니다. 연간 강수량은 2230.0mm로 1938년 기록을 88년 만에 경신했습니다.",
      candidate: "雨(비 우)는 2026년 올해의 한자 투표 3위였습니다.",
      monthlyRainfall: tokyoRainfall2026,
    }
  },
];

export default kanji;
