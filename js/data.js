/* 작품 데이터 — 조선 아씨, 판을 뒤집다 */
const WORK = {
  id: "joseon-webtoon",
  title: "조선 아씨, 판을 뒤집다",
  titleEn: "The Lady Who Flipped the Board",
  author: "지비",
  genre: ["시대극", "판타지", "사이다", "로맨스"],
  age: "전체연령가",
  serial: "매주 월요일 연재",
  totalEpisodes: 50,
  rating: 9.9,
  ratingCount: 1247,
  interest: 2182,
  banner: "img/banner.jpg",
  cover: "img/cover.jpg",
  synopsis: [
    "비 오는 밤, 실험실 폭발과 함께 1792년 한양 저잣거리로 떨어진 화학·소재공학 연구원 강서연.",
    "남루한 차림으로 눈을 뜬 그녀 앞에서, 악덕 이방이 “쇠가 물러 쓸모없다”며 늙은 대장장이의 가게를 빼앗으려 행패를 부린다.",
    "숯불의 온도, 염수 급랭, 탄소강의 원리 — 현대의 지식으로 그 자리에서 면도날 같은 칼날을 뽑아낸 서연은 이방의 곤장을 단칼에 두 동강 낸다.",
    "구경꾼들의 환호 속, 그녀를 지켜보던 정체불명의 선비. 쇠를 아는 여자의 첫 반격이 시작된다."
  ],
  episodes: [
    {
      no: 1, title: "쇠를 아는 여자", date: "2026.12.07", state: "open",
      thumb: "img/ep1thumb.jpg?v=4", cuts: 50,
      note: "1화 공개 · 50컷"
    },
    {
      no: 2, title: "열쇠를 쥔 자", date: "2026.12.08", state: "open",
      thumb: "img/ep2thumb.jpg?v=3", cuts: 50,
      note: "2화 공개 · 50컷",
      teaser: "밤이 된 궁궐 담장 아래, 서연은 등불을 든 수문장들과 마주 선다. “이 문을 열 수 있는 건, 이 세상에 저 하나뿐입니다.”"
    },
    {
      no: 3, title: "왕의 눈에 들다", date: "2026.12.08", state: "open",
      thumb: "img/ep3thumb.jpg?v=2", cuts: 50,
      note: "3화 공개 · 50컷",
      teaser: "궁중 공방에 들어선 서연. 톱니와 구리관으로 만든 첫 기계가 한지 창호 사이 햇빛 아래에서 돌기 시작한다."
    },
    {
      no: 4, title: "공방의 첫 불꽃", date: "2026.12.08", state: "open",
      thumb: "img/ep4thumb.jpg?v=1", cuts: 50,
      note: "4화 공개 · 50컷",
      teaser: "텃세의 정체는 '몫'. 서연은 말 대신 기록을 꺼낸다. “숫자는 사람을 편들지 않습니다. 그래서 공평합니다.”"
    },
    {
      no: 5, title: "군기시의 밤", date: "2026.12.08", state: "open",
      thumb: "img/ep5thumb.jpg?v=3", cuts: 50,
      note: "5화 공개 · 50컷",
      teaser: "터진 총통의 단면은 말해 준다 — 기포, 찌꺼기, 급랭 실패. 밤새 창고에서, 아무도 못 살린 세 자루가 살아 돌아온다."
    },
    {
      no: 6, title: "녹슨 총통", date: "2026.12.08", state: "open",
      thumb: "img/ep6thumb.jpg?v=2", cuts: 50,
      note: "6화 공개 · 50컷",
      teaser: "첫 발은 성공, 두 번째가 터진다. 제 계산이 틀렸다 — 조선 숯은, 산마다 달랐다."
    },
    {
      no: 7, title: "값의 무게", date: "2026.12.08", state: "open",
      thumb: "img/ep7thumb.jpg?v=1", cuts: 50,
      note: "7화 공개 · 50컷",
      teaser: "값이 오르고 사람이 몰린다. 이방이 돌아와 상인들을 협박하지만, 시장은 광장에서 투표한다."
    },
    {
      no: 8, title: "상단의 역습", date: "2026.12.08", state: "open",
      thumb: "img/ep8thumb.jpg?v=1", cuts: 50,
      note: "8화 공개 · 50컷",
      teaser: "송상단이 쇠값을 반값으로 떨어뜨린다. 반값 쇠가 반나절 만에 부러지는 것을, 저잣거리 전체가 본다."
    },
    {
      no: 9, title: "암행어사, 서준", date: "2026.12.08", state: "open",
      thumb: "img/ep9thumb.jpg?v=1", cuts: 50,
      note: "9화 공개 · 50컷",
      teaser: "어사는 그녀를 먼저 적어 두었다. 그리고 이방의 밀서를, 누구보다 먼저 태웠다."
    },
    {
      no: 10, title: "판을 뒤집는 자", date: "2026.12.08", state: "open",
      thumb: "img/ep10thumb.jpg?v=2", cuts: 50,
      note: "10화 공개 · 50컷 · 1부 완결",
      teaser: "부서진 쇠가 관인을 위조한다. 이방이 끌려가고, 궁궐의 가마가 저잣거리에 선다."
    },
    {
      no: 11, title: "군기시 혁신", date: "2026.12.21", state: "soon",
      thumb: "img/ep11thumb.jpg?v=1", cuts: 50,
      teaser: "2부 시작. 왕이 조선의 쇠를 맡긴다. 이제 시험대는 저잣거리가 아니라, 나라 전체다.",
      note: "12월 21일 공개 예정 · 2부"
    }
  ],
  picks: [
    { n: "서연", t: "27세 · 화학·소재공학 연구원", d: "사고로 1792년 한양에 떨어진 현대인. 쇠와 불, 온도를 아는 손." },
    { n: "막돌", t: "한양 최고의 야장(冶匠)", d: "대대로 물려받은 가게를 지키려는 노인. 서연의 첫 조력자." },
    { n: "이방", t: "저잣거리의 악덕 관리", d: "쇠를 물러 빠졌다며 가게를 빼앗으려는 자. 첫 사이다의 대상." },
    { n: "서준", t: "정체불명 · 암행어사", d: "비를 맞으며 서연을 지켜본 남자. 다음 화의 열쇠." },
    { n: "정조", t: "조선의 왕", d: "쇠를 아는 여자를 어전으로 부른 자. 2부의 판을 쥔 손." }
  ]
};
