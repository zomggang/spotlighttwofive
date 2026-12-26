import chang from "./spotlight2026-assets/chang.jpg";
import kirara from "./spotlight2026-assets/kirara1.jpg";
import park from "./spotlight2026-assets/park.jpg";
import yoo from "./spotlight2026-assets/yoo.jpg";
import jang from "./spotlight2026-assets/JANGWONYOUNG.jpg";
import asung from "./spotlight2026-assets/asung.png";
import seon from "./spotlight2026-assets/seon.jpg";
import go from "./spotlight2026-assets/go.jpg";
import rei from "./spotlight2026-assets/REI.jpg";
import zoro from "./spotlight2026-assets/zoro.jpg";
import hayato from "./spotlight2026-assets/hayato.jpg";
import minami from "./spotlight2026-assets/minami.jpg";
import lisa from "./spotlight2026-assets/lisa.jpg";
import luffy from "./spotlight2026-assets/luffy.jpg";
import tzu from "./spotlight2026-assets/tzu.png";
import nami from "./spotlight2026-assets/nami.jpg";
import nike from "./spotlight2026-assets/nk.png";
import starbucks from "./spotlight2026-assets/sb.png";
import mcdonalds from "./spotlight2026-assets/mc2.ico";
import apple from "./spotlight2026-assets/ap.png";
import spotify from "./spotlight2026-assets/sp.png";
import airbnb from "./spotlight2026-assets/ab.ico";
import mercari from "./spotlight2026-assets/me.ico";
import you from "./you-2026.png";

const image = (id, name, genre, photo) => ({ id, name, genre, photo, year: 2026 });
const text = (id, name, genre, clue) => ({
  id,
  name,
  genre,
  year: 2026,
  photo: { type: "text", src: clue },
});

const spotlight2026 = [
  image("26-you", "올해 빛낸 인물 · 나", "올해 빛낸 인물", you),
  image("26-kim-changwan", "김창완", "한국인", chang),
  image("26-kirara", "키라라", "한국인", kirara),
  image("26-park-jihoon", "박지훈", "한국인", park),
  image("26-yoo-haejin", "유해진", "한국인", yoo),
  image("26-jang-wonyoung", "장원영", "한국인", jang),
  image("26-go-asung", "고아성", "한국인", asung),
  image("26-kim-seonho", "김선호", "한국인", seon),
  image("26-go-yoonjung", "고윤정", "한국인", go),
  image("26-rei", "레이", "일본인", rei),
  image("26-arata-mackenyu", "아라타 마켄유", "일본인", zoro),
  image("26-sano-hayato", "사노 하야토", "일본인", hayato),
  image("26-minami", "미나미", "일본인", minami),
  image("26-lisa", "리사", "다른 나라 사람들", lisa),
  image("26-inaki-godoy", "이냐키 고도이", "다른 나라 사람들", luffy),
  image("26-tzuyu", "쯔위", "다른 나라 사람들", tzu),
  image("26-emily-rudd", "에밀리 러드", "다른 나라 사람들", nami),
  image("26-nike", "나이키", "브랜드 로고", nike),
  image("26-starbucks", "스타벅스", "브랜드 로고", starbucks),
  image("26-mcdonalds", "맥도날드", "브랜드 로고", mcdonalds),
  image("26-apple", "애플", "브랜드 로고", apple),
  image("26-spotify", "스포티파이", "브랜드 로고", spotify),
  image("26-airbnb", "에어비앤비", "브랜드 로고", airbnb),
  image("26-mercari", "메루카리", "브랜드 로고", mercari),
  text("26-chiikawa", "치이카와", "캐릭터", "이름의 뜻이 ‘뭔가 작고 귀여운 녀석’. 풀 뽑기 자격증 5급에 도전한 주인공"),
  text("26-hachiware", "하치와레", "캐릭터", "파란 귀에 앞머리가 두 갈래! 동굴에 살고 기타를 치는 친구"),
  text("26-usagi", "우사기", "캐릭터", "길쭉한 귀에 노란 몸. ‘우라! 야하!’를 외치는 친구"),
  text("26-momonga", "모몽가", "캐릭터", "커다란 꼬리를 달고 다니며 자기를 귀여워해 달라고 조르는 하늘다람쥐"),
  text("26-rakko", "랏코", "캐릭터", "토벌 랭킹 1위. 눈가에 흉터가 있고 단것에 약한 스승"),
];

export default spotlight2026;
