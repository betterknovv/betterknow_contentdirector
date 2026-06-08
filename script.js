// Portfolio owner and static datasets
const portfolioOwner = {
  name: "김지수",
  role: "지역과 공간을 스토리로 풀어내는 콘텐츠 디렉터",
  tagline: "지역과 공간을 스토리로 풀어내는 콘텐츠 디렉터",
  profileImage: "assets/profile.jpg",
  philosophy: "모든 지역과 공간에는 저마다의 이야기가 있다고 생각합니다. 저는 지역의 역사, 분위기, 문화적 요소를 콘텐츠로 재해석하고 사람들에게 기억될 수 있는 경험으로 만드는 것에 관심이 있습니다.",
  aboutText: "안녕하세요! 저는 역사와 공간 탐방을 사랑하며, 이를 바탕으로 지역 브랜딩, 스토리텔링, 홍보 마케팅을 유기적으로 결합하는 대학생 콘텐츠 디렉터이자 기획자입니다.",
  email: "betterknow24@naver.com",
  instagram: "@109_100pergura",
  blog: "https://blog.naver.com/109_betterknow",
  keywords: [
    { text: "History", desc: "지역이 간직한 고유의 역사와 인물 재조명" },
    { text: "Local Branding", desc: "오래된 골목과 낙후된 공간의 가치 극대화" },
    { text: "Storytelling", desc: "익숙함 속에서 낯선 이야기를 발굴하는 몰입형 내러티브" },
    { text: "Marketing", desc: "MZ세대의 시선을 사로잡는 마케팅과 트렌디한 밈 패러디" },
    { text: "Content Planning", desc: "아이디어부터 현실화까지 탄탄하고 꼼꼼한 기획서" }
  ]
};

const projectsData = [
  {
    id: "local-storytelling-map",
    title: "로컬 스토리텔링 가이드맵 개발",
    category: "로컬 스토리텔링 가이드맵",
    shortDescription: "지역의 역사와 장소성을 콘텐츠로 재해석한\n로컬 스토리텔링 기반 가이드맵 개발 프로젝트입니다.",
    longDescription: "지역의 역사와 장소성을 스토리텔링, 디자인, 브랜딩 요소를 통해 총체적으로 엮어낸 감도 높은 로컬 가이드맵 개발 프로젝트입니다. 현대인들이 공간에 머물 때 느낄 수 있는 서정적 분위기와 호기심을 유도하여, 단순히 지리적 안내를 넘어 하나의 인스타그래머블 콘텐츠 탐방 북으로서 작동하도록 제작되었습니다.",
    image: "assets/local.png",
    pdf: "local.pdf",
    tags: ["로컬스토리텔링", "지역콘텐츠", "가이드맵기획"],
    year: "2025",
    location: "지역 기반 콘텐츠 프로젝트",
    role: "기획 총괄 및 비주얼 디렉터",
    approach: [
      "지역 공간 및 분위기 리서치 기반 스토리 요소 발굴",
      "스토리 가이드 동선 및 콘텐츠 무드 콘셉트 기획",
      "뉴스레터형 가이드맵 디자인 및 디지털 콘텐츠 제작"
    ],
    deliverables: [
      "스토리텔링 기반 로컬 가이드맵 콘텐츠 제작",
      "지역 기반 로컬 콘텐츠 기획안 제작",
      "로컬 스토리텔링 가이드맵 뉴스레터 작성"
    ]
  },
  {
    id: "damyang-festival",
    title: "담양 국수문화축제",
    category: "로컬 푸드 페스티벌 브랜딩",
    shortDescription: "담양 국수거리의 로컬 자원과 식문화를 활용하여 담양을 ‘국수 도시’로 브랜딩하는 로컬 탐방형 축제 프로젝트입니다.",
    longDescription: "담양 국수거리의 로컬 자원과 식문화를 활용하여 담양을 ‘국수 도시’로 브랜딩하기 위해 기획한 로컬 탐방형 축제 프로젝트입니다. 담양 특산물인 대나무와 죽순, 지역 식문화를 콘텐츠 요소로 활용하였으며 지역 관광 활성화와 지역 홍보를 목표로 방문객들이 담양만의 먹거리와 공간 분위기를 자연스럽게 체험할 수 있도록 구성하였습니다.",
    image: "assets/Damyang.png",
    pdf: "DamyangFestival.pdf",
    tags: ["로컬푸드축제", "담양브랜딩", "K푸드콘텐츠"],
    year: "2025",
    location: "로컬 푸드 페스티벌 브랜딩",
    role: "메인 크리에이티브 기획 및 콘텐츠 디렉팅",
    aspectRatio: "aspect-[16/10]",
    imageFit: "object-contain bg-stone-50/60 p-1",
    approach: [
      "담양 국수거리 및 로컬 식문화 리서치 기반 콘텐츠 조사",
      "축제 동선 및 지역 체험형 프로그램 콘셉트 기획",
      "담양 특산물과 로컬 브랜딩 요소를 활용한 축제 콘텐츠 제작"
    ],
    deliverables: [
      "담양 국수문화축제 메인 브랜딩 기획서 제작",
      "지역 관광 활성화를 위한 로컬 축제 콘텐츠 기획안 제작",
      "담양 로컬 식문화 기반 홍보 콘텐츠 및 포스터 디자인 제작"
    ]
  },
  {
    id: "museum-popup",
    title: "우리옛돌박물관 팝업스토어 ‘돌팔이’ 제안",
    category: "박물관 팝업스토어",
    shortDescription: "우리옛돌박물관의 전통적 공간 이미지를 현대적인 팝업스토어 콘텐츠로 확장한 리브랜딩 프로젝트입니다. 전통 문화와 체험형 콘텐츠를 결합해 새로운 박물관 브랜드 경험을 제안하였습니다.",
    longDescription: "‘돌팔이’는 우리옛돌박물관의 전통 문화와 공간 이미지를 전통 시장 콘셉트의 팝업스토어 콘텐츠로 재해석한 리브랜딩 프로젝트입니다. 돌 캐릭터와 체험형 콘텐츠를 결합하여 젊은 세대가 자연스럽게 전통 문화를 경험하고 즐길 수 있는 새로운 박물관 브랜드 경험을 제안하였습니다.",
    image: "assets/dolpali.png",
    planPdf: "dolpali-plan.pdf",
    pptPdf: "dolpali-ppt.pdf",
    tags: ["박물관브랜딩", "팝업스토어", "전통문화콘텐츠"],
    year: "2025",
    location: "공간형 브랜드 콘텐츠 기획",
    role: "메인 크리에이티브 기획 및 콘텐츠 디렉팅",
    aspectRatio: "aspect-[16/10]",
    imageFit: "object-cover",
    approach: [
      "우리옛돌박물관 공간 및 전통 문화 콘텐츠 리서치 진행",
      "전통 소재 기반 팝업스토어 동선 및 체험형 콘텐츠 기획",
      "굿즈, 포토존, 공간 연출 요소를 활용한 브랜드 경험 콘텐츠 제작"
    ],
    deliverables: [
      "우리옛돌박물관 팝업스토어 브랜딩 기획서 제작",
      "전통 문화 기반 체험형 공간 콘텐츠 기획안 제작",
      "박물관 리브랜딩 포스터 및 홍보 콘텐츠 디자인 제작"
    ]
  },
  {
    id: "gyeongbokgung-collaboration",
    title: "궁을 입다, 경복궁을 경험하다",
    category: "전통문화 브랜드 협업",
    shortDescription: "경복궁과 한복 브랜드 ‘박술녀’의 협업을 기반으로 기획된 전통문화 체험 프로젝트입니다. 한복 스타일링, 전통 런웨이, 야간 궁궐 탐방 콘텐츠를 결합하여 젊은 세대가 새로운 방식으로 궁궐 문화를 경험할 수 있는 브랜드 콘텐츠를 제안하였습니다.",
    longDescription: "경복궁의 온전한 전통 공간성과 대한민국 대표 한복 브랜드 ‘박술녀 한복’의 수려한 장인 정신을 감도 높게 융합하여 기획된 프리미엄 공간 콘텐츠 제안서입니다. 지루하게 느끼기 쉬운 전통문화 자원에 젊은 세대 타겟의 자발적 참여 요소를 결합하고, 한복 스타일링, 전통 런웨이 쇼, 한적한 야간 전각 탐방 등의 다층적인 체험 여정을 유기적으로 배치하여 우리 궁과 한복에 담긴 미학을 입체적으로 인지하고 확산시키는 궁궐 브랜드 경험을 완성하였습니다.",
    image: "assets/gungbokgung.png",
    pdf: "gyeongbokgung.pdf",
    tags: ["경복궁콘텐츠", "한복브랜딩", "전통문화체험"],
    year: "2026",
    location: "전통문화 체험 콘텐츠 기획",
    role: "총괄 크리에이티브 콘텐츠 디렉터",
    approach: [
      "경복궁 야간 개장 동선을 활용한 체험형 궁궐 탐방 콘텐츠 기획",
      "박술녀 한복의 아이덴티티와 젊은 세대 체험 요소(스타일링, 런웨이) 융합 설계",
      "전통 공간 연출과 스토리 체험 콘텐츠를 결합한 하이엔드 전통문화 브랜드 경험 제안"
    ],
    deliverables: [
      "경복궁 × 박술녀 전통문화 체험 팝업 및 런웨이 종합 기획서",
      "로컬 관광 및 전통문화 활성화를 위한 야간 궁궐 탐방 경험 설계안",
      "브랜드 아이덴티티 연계 홍보 포스터 및 굿즈 콘셉트 기획안"
    ]
  },
  {
    id: "jjammuwon",
    title: "짬무원 : 군산의 매운맛을 지키는 사람들",
    category: "로컬 푸드 콘텐츠 기획",
    shortDescription: "군산 짬뽕거리를 배경으로 지역의 매운맛 문화를 유쾌한 캐릭터성과 숏폼 감성으로 재해석한 유튜브 콘텐츠 기획안입니다.",
    longDescription: "‘짬무원 : 군산의 매운맛을 지키는 사람들’은 군산 짬뽕거리의 지역 음식 문화를 예능형 유튜브 콘텐츠로 재해석한 로컬 콘텐츠 기획 프로젝트입니다. 군산 공무원들이 블라인드 테스트를 통해 군산 짬뽕만의 맛과 정체성을 검증하는 콘텐츠와, 시민 사연을 매운 짬뽕과 함께 풀어내는 토크쇼 형식의 콘텐츠를 결합하여 지역 음식 문화를 유쾌하고 몰입감 있게 전달하고자 하였습니다. 예능형 연출과 숏폼 감성을 활용하여 젊은 세대가 군산 로컬 브랜드와 짬뽕거리 문화를 친근하게 경험할 수 있도록 기획하였습니다.",
    image: "assets/gunsanyoutube.png",
    pdf: "local.pdf",
    tags: ["군산짬뽕거리", "로컬푸드콘텐츠", "유튜브기획"],
    year: "2026",
    location: "전라북도 군산시 짬뽕거리",
    role: "메인 크리에이티브 기획 및 콘텐츠 디렉팅",
    approach: [
      "군산 짬뽕거리 및 지역 매운맛 음식 문화 리서치 기반 콘텐츠 방향 설정",
      "블라인드 테스트·토크쇼 형식의 예능형 유튜브 콘텐츠 콘셉트 및 캐릭터 기획",
      "숏폼 밈 감성과 참여형 미션 요소를 활용한 로컬 브랜드 홍보 콘텐츠 구성"
    ],
    deliverables: [
      "군산 짬뽕거리 유튜브 콘텐츠 기획안 제작",
      "콘텐츠 타임라인별 상세 연출 구성안 및 촬영 시퀀스 제작",
      "썸네일·포스터·숏폼 홍보용 비주얼 콘텐츠 디자인 제작"
    ]
  },
  {
    id: "gunsan-1930",
    title: "군산 1930 : 쌀 반출을 막아라",
    category: "참여형 역사 탐방 콘텐츠 기획",
    shortDescription: "군산근대역사박물관과 근대화거리 일대를 배경으로, 참여자가 직접 역할을 맡아 단서를 추적하고 쌀 반출을 저지하는 미션형 역사 탐방 프로그램입니다. 실제 근대 역사 공간을 활용하여 관람형 관광을 체험형 콘텐츠로 확장한 프로젝트입니다.",
    longDescription: "‘군산 1930 : 쌀 반출을 막아라’는 군산근대역사박물관과 근대화거리 일대를 배경으로, 참여자가 직접 역사 속 주인공 역할을 맡아 단서를 추적하고 쌀 반출을 저지하는 체험형 미션 탐방 프로그램입니다. 기존 관람·조사 위주의 단순 관광 형식을 직접 추리하고 미션을 해결하는 게임형 연출(Gamification) 방식을 도입하여, 남녀노소 쉽고 재미있게 지역 고유의 아픈 역사와 정체성을 몸소 구석구석 체감할 수 있도록 정교하게 설계하였습니다.",
    image: "assets/gunsanmiro.png",
    pdf: "gunsanmiro.pdf",
    tags: ["군산1930", "역사탐방", "체험형콘텐츠"],
    year: "2026",
    location: "전라북도 군산시 근대화거리 및 근대역사박물관",
    role: "메인 크리에이티브 기획 및 콘텐츠 디렉팅",
    approach: [
      "군산근대역사박물관·군산세관·동국사 등 실제 근대 역사 공간 기반 스토리 리서치 및 참여형 역사 체험 구조 기획",
      "세관 직원·기자·농민·스님·비밀 연락원 역할별 정보 비대칭 구조와 단서 추적형 미션 콘텐츠 설계",
      "실제 공간 동선을 활용한 몰입형 탐방 연출 및 엔딩 분기형 선택 구조 기반 체험 콘텐츠 제작"
    ],
    deliverables: [
      "군산 1930 : 쌀 반출을 막아라 콘텐츠 기획 제안서 제작",
      "체험형 장소 연계 현장 단서 가이드북 및 미션 시트 디자인",
      "온·오프라인 참여 확산을 위한 패키지 및 모바일 웹 스크립트 설계"
    ]
  }
];

const archiveData = [
  {
    id: "arch-gunsan",
    title: "군산",
    category: "군산",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHmV_B1qJcQJ2vP49KTsuOeDwLJX09RBK6i601yJ02glChtdMdVFcocLHBfsdmBWvfst47fI4Hy1bC1qi4GeedxD4_QsKsgAGVzCYjteYUuSYIMwdqm9ggMqsWLF8M9NYELUjzgCw=s1360-w1360-h1020-rw",
    description: "시간이 멈춘 듯한 근대 역사의 숨결과 레트로한 아날로그 감성이 도시 구석구석 정겹게 스며있는 군산의 골목길입니다.",
    location: "전라북도 군산시",
    date: "2026. 06",
    spots: [
      "일본식 가옥 거리",
      "경암동 철길마을",
      "군산 짬뽕거리",
      "초원사진관",
      "근대 역사 거리 및 레트로 감성 공간"
    ],
    recommend: "레트로 감성 여행, 야간 산책, 로컬 맛집 탐방"
  },
  {
    id: "arch-gyeongbokgung",
    title: "경복궁",
    category: "경복궁",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH5LFYRSpL8UiGGuLxADnU6G7M5EmXEAvvTqz2s5XmpMST8q9IJhik45AQQDAbAaLsWUcma5TuV0UzgPakNwtKnLjw1o9sDnacGS6pb7ggy0L76meJjkvOLn3aRlCr65ds4CSJgsg=s1360-w1360-h1020-rw",
    description: "수려한 전각들 사이로 달빛이 내려앉아 한복의 은은한 선과 전통 가락이 고즈넉한 아름다움으로 피어나는 야간 궁궐입니다.",
    location: "서울특별시 종로구",
    date: "2026. 06",
    spots: [
      "경복궁 야간 개장",
      "한복 체험",
      "국립고궁박물관",
      "서촌 거리 탐방",
      "궁궐 포토 스팟"
    ],
    recommend: "전통문화 체험, 한복 감성 사진, 야간 궁 탐방"
  },
  {
    id: "arch-damyang",
    title: "담양",
    category: "담양",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ1RQQhHwBCAlbGKCalVFZM3S-h14c6SjETjPjC7O9QLvMoLn_jLTVyU49fOv20iMI4BZeHzMK1eo-msDS9ZKNTq_o&s=19",
    description: "싱그러운 초록빛 죽녹원 대나무 숲과 향긋하고 따스한 국수거리의 온기가 만나는 서정적인 로컬 브랜드 여행지입니다.",
    location: "전라남도 담양군",
    date: "2026. 06",
    spots: [
      "담양 국수거리",
      "죽녹원",
      "메타세쿼이아길",
      "담양 로컬 카페 및 디저트",
      "대나무 관련 전통문화 공간"
    ],
    recommend: "대나무 숲 산책, 로컬 먹거리, 감성 여행 코스"
  },
  {
    id: "arch-museum",
    title: "우리옛돌박물관",
    category: "우리옛돌박물관",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGuIBYMy7wRfXwdUPNhpKlHlP7HTrBvAa_SDg6SphJfRyFJZrF8eNU2QWg3czu8LMgylbHqbfG00Cx1cmIR8b7y07bJALUOpese-AWcQMuajOoSnMlu3y-9z9GCQBNQk_ZmKlwh=w243-h174-n-k-no-nu",
    description: "성북동 자락의 맑고 깊은 자연 속에 세월의 질감을 간직한 석조 유물이 속삭이듯 놓여있는 고즈넉한 전통 공간 정경입니다.",
    location: "서울특별시 성북동",
    date: "2026. 06",
    spots: [
      "성북동 전통문화 공간",
      "석조 유물 전시 공간",
      "한옥 감성 정원",
      "전통 전시 및 조용한 산책 공간"
    ],
    recommend: "전통문화 감상, 감성 사진 스팟, 조용한 전시 공간"
  }
];

const workflowData = [
  {
    number: "01",
    title: "관심사 발견",
    description: "지역 고유의 매력과 미처 보지 못했던 숨겨진 스토리, 낙후된 골목 뒤편의 찬란한 역사적 서사를 탐색하고 직관적인 호기심을 발굴합니다.",
    details: "사소한 골목 문양, 방치된 이정표, 연도별 향토 문화 실록 등을 들여다보며 매력적인 ‘콘텐츠 씨앗’을 건져 올립니다."
  },
  {
    number: "02",
    title: "자료 조사",
    description: "역사 기록 서적, 박물관 학술 자료, 구전 설화 검색은 물론, 현장 주민 인터뷰와 공간 트렌드 실사 조사를 포함한 온·오프라인 크로스 분석을 진행합니다.",
    details: "디렉팅의 생명은 고증과 독창성입니다. 도서관 아카이브와 현대의 라이프스타일 잡지를 동시에 누비며 확실한 지형 자료를 설계합니다."
  },
  {
    number: "03",
    title: "스토리 기획",
    description: "콘텐츠의 메인 뼈대를 세우고 메시지를 응축합니다. 대중이 어렵게 여기는 무거운 주제를 한 편의 미스터리 소설이나 게임 퀘스트처럼 친근하게 전달하도록 내러티브를 각색합니다.",
    details: "타겟 오디언스(예: 20대 여행 매니아)가 몰입감을 배가할 수 있는 극적인 플롯(기-승-전-결)과 흥미 요소들을 접목합니다."
  },
  {
    number: "04",
    title: "콘텐츠 구성",
    description: "스토리에 옷을 입히는 단계로 카드뉴스 레이아웃, 오프라인 미션용 빈티지 키트, SNS 전용 숏폼 스크립트 등 매체와 관객 취향에 기민하게 닿을 수 있는 최적의 전달 매개체를 정합니다.",
    details: "톤앤매너, 컬러 가이드, 타이포그래피 등의 비주얼 아이덴티티를 통일하여 브랜드로서의 완성도를 올립니다."
  },
  {
    number: "05",
    title: "AI 활용 제작",
    description: "ChatGPT, Gemini, Google AI Studio 같은 첨단 LLM 언어 모델을 파트너 삼아, 텍스트 스토리 초안 다듬기, 기획서 개요의 번뜩이는 브레인스토밍, 기획 타겟팅 시뮬레이션을 신속하게 고도화합니다.",
    details: "디렉팅에 필요한 방대한 아이디어를 발산하고, 텍스트 스크립트의 어색함을 교정하거나 다국어 설명 가안을 생성하는 과정에서 시너지를 극대화합니다."
  },
  {
    number: "06",
    title: "배포 및 홍보",
    description: "인스타그램 릴스, 블로그 에세이, 행사 당일 모바일 알림 서비스 등 타겟 최적화 마케팅 기법과 친숙한 대중적 밈 패러디 요소를 영리하게 융합 배포하여, 폭발적인 관심과 도달률을 만들어 냅니다.",
    details: "데이터 기반 도달 분석, 방문 참여 피드백 점검을 통해 끊임없이 로컬 콘텐츠 모델을 피드백을 가미해 정교화해 갑니다."
  }
];

const toolsList = [
  { name: "ChatGPT", category: "AI Writing & Brainstorming", url: "https://chatgpt.com", color: "from-emerald-400 to-emerald-600" },
  { name: "Gemini", category: "Advanced Multimodal Analysis", url: "https://gemini.google.com", color: "from-blue-400 to-indigo-600" },
  { name: "Google AI Studio", category: "Prototype Engineering & Fine-tuning", url: "https://aistudio.google.com", color: "from-pink-400 to-rose-600" },
  { name: "Canva", category: "Visual & Layout Prototyping", url: "https://canva.com", color: "from-purple-400 to-pink-500" },
  { name: "GitHub", category: "Resource & Document Management", url: "https://github.com", color: "from-slate-700 to-slate-900" }
];

const visionData = [
  {
    id: "v-1",
    keyword: "지역 스토리텔링",
    title: "지역 스토리텔링 콘텐츠 제작",
    description: "각 지역의 고유한 향토 역사, 낡은 골목 정경에 묻힌 따뜻함과 미스터리 스토리를 현대적인 디지털 미디어 내러티브로 풀어 매력을 전파하겠습니다."
  },
  {
    id: "v-2",
    keyword: "역사 콘텐츠",
    title: "역사 기반 콘텐츠 기획",
    description: "교과서 속 딱딱하고 어렵게 느껴지는 역사적 사실을, 대중 누구나 짜릿하고 생생하게 체감할 수 있는 신비롭고 탄탄한 에듀테인먼트 콘텐츠로 재구성합니다."
  },
  {
    id: "v-3",
    keyword: "축제 브랜딩",
    title: "지역 축제 브랜딩 수립",
    description: "반복되고 일회성에 그치는 천편일률적 지자체 축제 현장을 탈피하고, 외지인과 원주민이 깊게 즐길 수 있는 입체적 콘셉트 슬로건과 킬러 콘텐츠 축제판을 설계합니다."
  },
  {
    id: "v-4",
    keyword: "관광 홍보",
    title: "관광 홍보 콘텐츠 제작",
    description: "인위적인 상업 관광지 홍보물이 아닌, 트렌디함과 우아함이 깊게 배인 인스타그래머블 숏폼 무드와 필름 기록형 여행 지도 연계 등으로 MZ 세대에 확실한 가치를 소구시킵니다."
  },
  {
    id: "v-5",
    keyword: "체험 다변화",
    title: "몰입형 체험 콘텐츠 기획",
    description: "방문자 스스로 역사의 주인공이자 탐정이 될 수 있도록 스마트 폰, 소리 단서, 실물 암호 단서가 한데 어우러진 차세대 복합형 야외 방탈출 콘텐츠 라인업을 개척합니다."
  }
];

// Interactive app state managers
let activeWorkflowStep = 0;
let selectedArchiveCategory = 'All';
const likedArchiveItems = {};
let guestbookComments = [];

// Seed comments
const defaultSeedComments = [
  {
    name: "한주원 (로컬 크리에이터)",
    email: "juwon@local.co.kr",
    subject: "지역 콘텐츠 협업 제안",
    message: "거문도의 규칙 기획서 너무 감명 깊게 보았습니다! 지역 역사와 미스터리를 결합해서 몰입도를 끌어올린 점이 정말 천재적이네요. 꼭 한 번 디렉터님과 공동 답사를 가고 싶어요!!",
    date: "2026-06-01"
  },
  {
    name: "김민우 (문화관광 재단)",
    email: "mwkim@culture.or.kr",
    subject: "기획서/자료 요청",
    message: "담양 국수문화축제 기획서를 다운받아 보았습니다. 전통적인 야간 행사 기획안과 국수거리를 매개로 한 세련된 콘텐츠 브랜딩이 인상적입니다.",
    date: "2026-05-28"
  }
];

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  // Mobile menu toggle
  setupMobileMenu();

  // Scroll active nav highlights
  setupScrollTracking();

  // Load guestbook comments
  setupGuestbook();

  // Render lists
  renderProjects();
  renderArchiveFilters();
  renderArchiveGrid();
  renderWorkflow();
  renderVision();

  // Setup ZIP Export Action
  setupZipExport();
}

function setupMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      menuIconOpen.classList.toggle('hidden');
      menuIconClose.classList.toggle('hidden');
    });

    // Close on link click
    mobileMenu.querySelectorAll('a, button').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      });
    });
  }
}

function setupScrollTracking() {
  const headerNav = document.getElementById('header-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      headerNav?.classList.add('bg-white/85', 'shadow-xs', 'border-b', 'border-brand-pink-100/50', 'py-4');
      headerNav?.classList.remove('bg-transparent', 'py-6');
    } else {
      headerNav?.classList.remove('bg-white/85', 'shadow-xs', 'border-b', 'border-brand-pink-100/50', 'py-4');
      headerNav?.classList.add('bg-transparent', 'py-6');
    }

    // Highlighting navigation highlights active section
    const sections = ['hero', 'about', 'portfolio', 'archive', 'workflow', 'vision', 'contact'];
    const scrollPosition = window.scrollY + 140;

    for (const section of sections) {
      const el = document.getElementById(section);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href') === `#${section}`) {
              link.classList.add('active-nav-link');
              link.querySelector('.nav-indicator')?.classList.add('active-nav-indicator');
            } else {
              link.classList.remove('active-nav-link');
              link.querySelector('.nav-indicator')?.classList.remove('active-nav-indicator');
            }
          });
          break;
        }
      }
    }
  });
}

function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.innerHTML = projectsData.map(project => {
    const isDamyang = project.id === 'damyang-festival';
    const accentBlob = isDamyang 
      ? `<div class="absolute top-4 right-4 z-10 w-4.5 h-4.5 rounded-full bg-emerald-500 ring-4 ring-emerald-300/50 animate-pulse shadow-sm" title="담양 로컬 축제 포인트"></div>` 
      : '';

    return `
      <div class="group bg-white rounded-2xl border border-stone-200/40 hover:border-brand-pink-200 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] hover:shadow-lg hover:shadow-brand-pink-500/[0.02] transition-all duration-300 overflow-hidden flex flex-col justify-between" id="project-card-${project.id}">
        <div>
          <!-- Thumbnail -->
          <div class="relative aspect-16/10 overflow-hidden bg-stone-50 flex items-center justify-center">
            <div class="absolute inset-0 bg-brand-pink-100/5 mix-blend-multiply group-hover:bg-transparent transition-all duration-300 z-1"></div>
            <img
              src="${project.image}"
              alt="${project.title}"
              class="w-full h-full ${project.imageFit || 'object-cover'} transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            ${accentBlob}
            <span class="absolute bottom-4 left-4 z-10 bg-[#FFF0F2] text-[#CC4E6C] border border-[#FFCBD6]/40 text-[10px] font-sans font-bold tracking-wider px-3 py-1 rounded-full shadow-3xs">
              ${project.category}
            </span>
          </div>

          <!-- Body Description Card -->
          <div class="p-6 sm:p-8 text-left space-y-4">
            <div class="flex items-center justify-between text-[11px] font-medium font-sans">
              <div class="flex items-center gap-1.5 text-stone-500">
                <svg class="w-3 h-3 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>
                <span class="truncate max-w-[150px]">${project.location}</span>
              </div>
              <div class="flex items-center gap-1 text-stone-400">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span>${project.year}</span>
              </div>
            </div>

            <h3 class="font-sans font-extrabold text-stone-800 text-lg sm:text-xl group-hover:text-[#CC4E6C]/90 transition-colors leading-tight">
              ${project.title}
            </h3>

            <p class="text-stone-500 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line font-normal w-full max-w-[95%]">
              ${project.shortDescription.replace(/\n/g, '<br/>')}
            </p>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5 pt-1.5">
              ${project.tags.map(tag => `
                <span class="bg-[#FFF5F6] border border-[#FFCBD6]/20 text-[#CC4E6C] text-[10px] px-2.5 py-0.5 rounded-full font-sans font-medium">
                  #${tag}
                </span>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Action btn footer -->
        <div class="px-6 pb-6 pt-1 text-left">
          <button
            onclick="openProjectModal('${project.id}')"
            class="w-full bg-[#FFF5F6] hover:bg-[#FFF0F2] text-[#CC4E6C] border border-[#FFCBD6]/30 rounded-xl text-xs font-semibold py-2.5 transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer focus:outline-hidden"
          >
            <span>자세히 보기</span>
            <svg class="w-3.5 h-3.5 text-[#CC4E6C]/85" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function renderArchiveFilters() {
  const container = document.getElementById('archive-filters');
  if (!container) return;

  const categories = ['All', '군산', '경복궁', '담양', '우리옛돌박물관'];

  container.innerHTML = categories.map(cat => {
    const isSelected = selectedArchiveCategory === cat;
    const activeClasses = isSelected
      ? 'bg-[#E66A86] text-white border-[#E66A86] shadow-md transform -translate-y-0.5'
      : 'bg-white text-stone-500 border-stone-200 hover:border-brand-pink-300 hover:text-[#E66A86]';

    return `
      <button
        onclick="filterArchive('${cat}')"
        class="text-xs px-4 py-2 rounded-full border transition-all duration-300 font-medium cursor-pointer focus:outline-hidden ${activeClasses}"
      >
        ${cat === 'All' ? '전체 보기' : cat}
      </button>
    `;
  }).join('');
}

function renderArchiveGrid() {
  const container = document.getElementById('archive-grid');
  if (!container) return;

  const filtered = selectedArchiveCategory === 'All'
    ? archiveData
    : archiveData.filter(item => item.category === selectedArchiveCategory);

  container.innerHTML = filtered.map(item => {
    const isLiked = !!likedArchiveItems[item.id];
    const heartFill = isLiked ? 'fill-[#E66A86] text-[#E66A86]' : 'text-stone-400';

    const spotsList = (item.spots && item.spots.length > 0)
      ? `<div class="pt-3 border-t border-dashed border-stone-200/60">
           <span class="text-[11px] font-bold text-[#CC4E6C] tracking-wide block mb-2">📍 주요 방문 명소</span>
           <ul class="space-y-1 pl-1">
             ${item.spots.map(s => `
               <li class="text-xs text-stone-600 flex items-start gap-1.5 leading-relaxed">
                 <span class="text-brand-pink-400 mt-1 shrink-0">•</span>
                 <span>${s}</span>
               </li>
             `).join('')}
           </ul>
         </div>`
      : '';

    const curationRecom = item.recommend
      ? `<div class="bg-[#FFF8F9] border border-[#FFCBD6]/15 rounded-xl p-3 mt-1.5 text-left">
           <span class="text-[10px] font-sans font-bold tracking-wider text-[#CC4E6C] uppercase block mb-1">Curation Recommend</span>
           <p class="text-[11px] sm:text-xs text-stone-700 font-semibold font-sans">${item.recommend}</p>
         </div>`
      : '';

    return `
      <div class="group bg-white rounded-2xl border border-brand-pink-100/40 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-1">
        <!-- Image wrapper -->
        <div class="relative aspect-4/3 overflow-hidden bg-stone-100">
          <img
            src="${item.image}"
            alt="${item.title}"
            class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <button
            onclick="toggleLikeArchive(event, '${item.id}')"
            class="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center hover:text-[#E66A86] hover:bg-white shadow-3xs border border-stone-100 transition-all cursor-pointer focus:outline-hidden"
            aria-label="보관함 등록"
          >
            <svg class="w-4 h-4 ${heartFill} transition-colors" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
          </button>
        </div>

        <!-- Info details -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center gap-1 text-[11px] text-stone-400 font-mono">
              <svg class="w-3 h-3 text-[#E66A86]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <span class="truncate">${item.location}</span>
            </div>

            <h3 class="font-sans font-semibold text-stone-800 text-lg group-hover:text-[#E66A86] transition-colors duration-200">
              ${item.title}
            </h3>

            <p class="text-stone-500 text-xs sm:text-[13px] leading-relaxed font-sans">
              ${item.description}
            </p>

            ${spotsList}
            ${curationRecom}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterArchive(cat) {
  selectedArchiveCategory = cat;
  renderArchiveFilters();
  renderArchiveGrid();
}

function toggleLikeArchive(event, itemId) {
  event.stopPropagation();
  likedArchiveItems[itemId] = !likedArchiveItems[itemId];
  renderArchiveGrid();
}

function renderWorkflow() {
  const stepsContainer = document.getElementById('workflow-steps');
  const detailsPane = document.getElementById('workflow-details-pane');
  if (!stepsContainer || !detailsPane) return;

  // Render navigation dots (Vertical or Grid on tablets)
  stepsContainer.innerHTML = workflowData.map((step, idx) => {
    const isSelected = activeWorkflowStep === idx;
    const stepClass = isSelected
      ? 'bg-brand-pink-50/70 border-[#FFCBD6]/80 shadow-xs'
      : 'bg-white border-stone-200/60 hover:border-brand-pink-200 hover:bg-stone-50/40';

    const numClass = isSelected
      ? 'bg-[#E66A86] text-white ring-4 ring-[#FFF0F2]'
      : 'bg-stone-100 text-stone-400';

    return `
      <button
        onclick="selectWorkflowStep(${idx})"
        class="w-full text-left p-4 sm:p-5 rounded-xl border flex items-start gap-4 transition-all duration-300 relative focus:outline-hidden cursor-pointer ${stepClass}"
      >
        <div class="w-10 h-10 rounded-full flex items-center justify-center font-sans text-sm font-semibold shrink-0 transition-all duration-300 ${numClass}">
          ${step.number}
        </div>

        <div class="min-w-0 flex-1">
          <h3 class="font-sans font-semibold text-base transition-colors duration-200 ${isSelected ? 'text-[#CC4E6C]' : 'text-stone-800'}">
            ${step.title}
          </h3>
          <p class="text-stone-400 text-xs mt-0.5 font-sans truncate max-w-full">
            ${step.description}
          </p>
        </div>

        ${isSelected ? '<span class="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#E66A86] rounded-full animate-ping hidden sm:block shrink-0"></span>' : ''}
      </button>
    `;
  }).join('');

  // Render detail pane
  const currentStep = workflowData[activeWorkflowStep];
  detailsPane.innerHTML = `
    <div class="space-y-6 w-full min-w-0">
      <!-- Detail header -->
      <div class="flex items-center justify-between border-b border-brand-pink-100/60 pb-4 gap-4 w-full">
        <div class="space-y-1 min-w-0 flex-1">
          <span class="inline-block text-[10px] sm:text-xs font-mono font-bold text-[#E66A86] bg-[#FFF0F2] px-2.5 py-1 rounded-md uppercase tracking-wider">
            STAGE ${currentStep.number}
          </span>
          <h3 class="font-sans font-semibold text-xl sm:text-2xl text-stone-900 pt-1.5 break-words">
            ${currentStep.title}
          </h3>
        </div>
        <div class="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-3xs text-[#E66A86] border border-brand-pink-100 shrink-0">
          <svg class="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        </div>
      </div>

      <!-- Detail details -->
      <div class="space-y-4 font-sans text-stone-600 leading-relaxed text-sm sm:text-base w-full min-w-0">
        <p class="font-medium text-stone-800 break-words whitespace-pre-wrap leading-relaxed max-w-full">
          ${currentStep.description}
        </p>
        <div class="bg-white/80 p-4 rounded-xl border border-brand-pink-100/30 shadow-3xs w-full min-w-0 overflow-hidden">
          <p class="text-xs sm:text-sm text-stone-500 font-sans italic break-words whitespace-pre-wrap leading-relaxed max-w-full">
            💡 <strong class="text-stone-700 not-italic">디렉터의 비결 노트 : </strong>
            ${currentStep.details}
          </p>
        </div>
      </div>
    </div>

    <!-- Quick action or progress indicator -->
    <div class="mt-8 pt-4 border-t border-brand-pink-100/50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 text-xs w-full min-w-0">
      <span class="text-stone-400 font-mono shrink-0">
        WORKFLOW STEP PROGRESS: ${(activeWorkflowStep + 1)} OF 6
      </span>
      <button
        onclick="nextWorkflowStep()"
        class="text-[#E66A86] font-sans font-bold hover:text-[#CC4E6C] transition-colors inline-flex items-center justify-center sm:justify-start gap-1.5 group cursor-pointer focus:outline-hidden shrink-0"
      >
        <span>다음 단계 확인하기</span>
        <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
      </button>
    </div>
  `;
}

function selectWorkflowStep(idx) {
  activeWorkflowStep = idx;
  renderWorkflow();
}

function nextWorkflowStep() {
  activeWorkflowStep = (activeWorkflowStep + 1) % 6;
  renderWorkflow();
}

function renderVision() {
  const container = document.getElementById('vision-grid');
  if (!container) return;

  container.innerHTML = visionData.map((v, idx) => `
    <div class="bg-brand-pink-50/20 border border-brand-pink-100 rounded-2xl p-6 hover:bg-white hover:border-brand-pink-300 hover:shadow-xs transition-all duration-300 flex flex-col justify-between group">
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-[10px] sm:text-[11px] text-[#E66A86] font-mono font-bold tracking-wider uppercase bg-[#FFF0F2] px-2 rounded-md">
            VISION 0${idx + 1}
          </span>
          <svg class="w-4 h-4 text-brand-pink-300 group-hover:text-[#E66A86] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>
        </div>

        <div class="space-y-1.5">
          <h3 class="font-sans font-semibold text-stone-800 text-base group-hover:text-[#E66A86] transition-colors">
            ${v.title}
          </h3>
          <p class="text-stone-500 text-xs sm:text-[13px] leading-relaxed font-sans">
            ${v.description}
          </p>
        </div>
      </div>

      <div class="pt-4 mt-4 border-t border-brand-pink-100/30 flex items-center justify-between text-xs text-stone-400">
        <span class="font-sans font-bold text-stone-600 text-[10px] sm:text-xs">#${v.keyword}</span>
        <span class="font-mono text-[9px] text-stone-300 uppercase tracking-widest">COMMITMENT</span>
      </div>
    </div>
  `).join('');
}

// Guestbook comments handling
function setupGuestbook() {
  const commentForm = document.getElementById('guestbook-form');
  const boardContainer = document.getElementById('guestbook-board');

  // Load from LocalStorage
  const saved = localStorage.getItem('jisu_portfolio_guestbook_pure');
  if (saved) {
    try {
      guestbookComments = JSON.parse(saved);
    } catch (e) {
      guestbookComments = [...defaultSeedComments];
    }
  } else {
    guestbookComments = [...defaultSeedComments];
    localStorage.setItem('jisu_portfolio_guestbook_pure', JSON.stringify(defaultSeedComments));
  }

  // Render comments board
  renderGuestbookComments();

  // Form submit handler
  if (commentForm) {
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const writerName = document.getElementById('input-name').value.trim();
      const writerEmail = document.getElementById('input-email').value.trim();
      const msgSubject = document.getElementById('input-subject').value;
      const msgContent = document.getElementById('input-message').value.trim();

      if (!writerName || !msgContent) return;

      const newComment = {
        name: writerName,
        email: writerEmail || null,
        subject: msgSubject,
        message: msgContent,
        date: new Date().toISOString().split('T')[0]
      };

      guestbookComments.unshift(newComment);
      localStorage.setItem('jisu_portfolio_guestbook_pure', JSON.stringify(guestbookComments));

      renderGuestbookComments();

      // Show alert toast
      const alertToast = document.getElementById('guestbook-alert-toast');
      if (alertToast) {
        alertToast.classList.remove('hidden');
        setTimeout(() => {
          alertToast.classList.add('hidden');
        }, 4000);
      }

      // Reset form fields
      commentForm.reset();
    });
  }
}

function renderGuestbookComments() {
  const boardContainer = document.getElementById('guestbook-board');
  const countEl = document.getElementById('pinned-comment-count');
  if (!boardContainer) return;

  if (countEl) {
    countEl.innerText = guestbookComments.length;
  }

  boardContainer.innerHTML = guestbookComments.map((g, index) => `
    <div class="bg-brand-pink-50/30 border border-brand-pink-100/50 rounded-xl p-4 space-y-2 text-xs relative hover:border-brand-pink-200 transition-colors">
      <div class="flex items-center justify-between text-[11px] border-b border-brand-pink-100/30 pb-2">
        <div class="flex items-center gap-1.5">
          <span class="font-bold text-stone-700">${g.name}</span>
          ${g.email ? `<span class="text-stone-400">(${g.email})</span>` : ''}
        </div>
        <span class="text-stone-400 font-mono">${g.date}</span>
      </div>
      <p class="text-stone-600 leading-relaxed font-sans whitespace-pre-wrap">${g.message}</p>
      <div class="flex justify-between items-center pt-1.5 text-[10px] text-stone-400 font-mono">
        <span>🏷️ ${g.subject}</span>
        <span class="text-[#E66A86]/70">#LOCAL_FRIEND</span>
      </div>
    </div>
  `).join('');
}

// Modal handling
function openProjectModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById('project-detail-modal-overlay');
  const modalBody = document.getElementById('project-detail-modal-body');
  if (!modalOverlay || !modalBody) return;

  // Set background scrolling lock
  document.body.style.overflow = 'hidden';

  // Generate Approach steps
  const approachMarkup = (project.approach && project.approach.length > 0)
    ? `<div class="space-y-4">
         <h4 class="font-sans font-semibold text-stone-800 text-lg flex items-center gap-2 border-b border-brand-pink-100 pb-2">
           <svg class="w-5 h-5 text-[#E66A86]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
           <span>체계적인 기획 및 제작 접근과정</span>
         </h4>
         <div class="space-y-3">
           ${project.approach.map((step, idx) => `
             <div class="flex gap-3 text-sm">
               <div class="w-5 h-5 rounded-full bg-brand-pink-100 text-[#E66A86] font-sans text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                 ${idx + 1}
               </div>
               <p class="text-stone-600 leading-relaxed font-sans">${step}</p>
             </div>
           `).join('')}
         </div>
       </div>`
    : '';

  // Generate Deliverables markup
  const deliverablesMarkup = (project.deliverables && project.deliverables.length > 0)
    ? `<div class="space-y-4">
         <h4 class="font-sans font-semibold text-stone-800 text-lg flex items-center gap-2 border-b border-brand-pink-100 pb-2">
           <svg class="w-5 h-5 text-[#E66A86]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
           <span>핵심 기획 산출물 (Key Deliverables)</span>
         </h4>
         <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
           ${project.deliverables.map(item => `
             <div class="flex items-start gap-2 bg-stone-50 border border-stone-100 p-3 rounded-lg text-xs leading-relaxed text-stone-600">
               <span class="w-1.5 h-1.5 bg-[#FF85A1] rounded-full shrink-0 mt-1.5"></span>
               <span>${item}</span>
             </div>
           `).join('')}
         </div>
       </div>`
    : '';

  // Generate PDF links
  let pdfBtnMarkup = '';
  if (project.planPdf && project.pptPdf) {
    pdfBtnMarkup = `
      <div class="flex flex-wrap gap-3">
        <a href="${project.planPdf}" target="_blank" class="inline-flex items-center gap-2 bg-[#FFF5F6] hover:bg-[#FFF0F2] text-[#CC4E6C] border border-[#F6D7DF] px-5 py-3 rounded-full transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.02)] text-xs sm:text-sm font-semibold cursor-pointer">
          <span>📄 기획안 보기</span>
        </a>
        <a href="${project.pptPdf}" target="_blank" class="inline-flex items-center gap-2 bg-[#FFF5F6] hover:bg-[#FFF0F2] text-[#CC4E6C] border border-[#F6D7DF] px-5 py-3 rounded-full transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.02)] text-xs sm:text-sm font-semibold cursor-pointer">
          <span>📊 PPT 보기</span>
        </a>
      </div>
    `;
  } else if (project.pdf) {
    pdfBtnMarkup = `
      <div class="flex justify-start">
        <a href="${project.pdf}" target="_blank" class="inline-flex items-center gap-2 bg-[#FFF5F6] hover:bg-[#FFF0F2] text-[#CC4E6C] border border-[#F6D7DF] px-5 py-3 rounded-full transition-all duration-300 font-semibold text-xs sm:text-sm cursor-pointer">
          <svg class="w-3.5 h-3.5 text-[#CC4E6C]/85" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          <span>프로젝트 보기</span>
        </a>
      </div>
    `;
  }

  // Populate dynamic markup
  modalBody.innerHTML = `
    <!-- Top banner image area -->
    <div class="relative w-full h-48 sm:h-72 shrink-0 overflow-hidden bg-stone-50 flex items-center justify-center">
      <div class="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/20 to-transparent z-1"></div>
      <img
        src="${project.image}"
        alt="${project.title}"
        class="w-full h-full ${project.imageFit || 'object-cover'}"
      />
      ${project.id === 'damyang-festival' ? '<div class="absolute top-4 left-4 z-10 w-4.5 h-4.5 rounded-full bg-emerald-500 ring-4 ring-emerald-300/50 animate-pulse shadow-sm"></div>' : ''}
      <div class="absolute bottom-6 left-6 right-6 z-2 text-white font-sans">
        <span class="inline-block bg-[#E66A86]/90 text-white font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full mb-2">
          ${project.category}
        </span>
        <h3 class="font-sans font-semibold text-2xl sm:text-3xl tracking-tight leading-tight">
          ${project.title}
        </h3>
      </div>
    </div>

    <!-- Inner modal body description content -->
    <div class="p-6 sm:p-8 space-y-8 flex-1">
      <!-- Quick Metadata Stats grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-brand-pink-50/50 border border-brand-pink-100/50 text-xs sm:text-sm text-stone-600 font-sans">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E66A86] border border-brand-pink-100 shadow-3xs">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          </div>
          <div>
            <p class="text-[10px] text-stone-400 font-mono tracking-wider font-semibold uppercase">YEAR</p>
            <p class="font-medium text-stone-800">${project.year}</p>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E66A86] border border-brand-pink-100 shadow-3xs">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          </div>
          <div>
            <p class="text-[10px] text-stone-400 font-mono tracking-wider font-semibold uppercase">LOCATION</p>
            <p class="font-medium text-stone-800 truncate max-w-[130px]" title="${project.location}">${project.location}</p>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E66A86] border border-brand-pink-100 shadow-3xs">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </div>
          <div>
            <p class="text-[10px] text-stone-400 font-mono tracking-wider font-semibold uppercase">MY ROLE</p>
            <p class="font-medium text-stone-800 truncate max-w-[130px]" title="${project.role}">${project.role}</p>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E66A86] border border-brand-pink-100 shadow-3xs">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          </div>
          <div>
            <p class="text-[10px] text-stone-400 font-mono tracking-wider font-semibold uppercase">CATEGORY</p>
            <p class="font-medium text-stone-800 truncate max-w-[130px]" title="${project.category}">${project.category}</p>
          </div>
        </div>
      </div>

      <!-- Long decription project overviews -->
      <div class="space-y-4">
        <h4 class="font-sans font-semibold text-stone-800 text-lg flex items-center gap-2 border-b border-brand-pink-100 pb-2">
          <svg class="w-5 h-5 text-[#E66A86]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          <span>프로젝트 개요 및 기획 배경</span>
        </h4>
        <p class="text-stone-600 text-sm leading-relaxed whitespace-pre-line font-sans">${project.longDescription}</p>
      </div>

      <!-- Steps mapping -->
      ${approachMarkup}

      <!-- Key deliverables milestones -->
      ${deliverablesMarkup}

      <!-- Project tag badges -->
      <div class="flex flex-wrap gap-2 pt-4 border-t border-brand-pink-50">
        ${project.tags.map(tag => `<span class="bg-stone-100 text-stone-600 text-xs px-3 py-1 rounded-full hover:bg-brand-pink-50 hover:text-brand-pink-600 transition-colors">#${tag}</span>`).join('')}
      </div>

      <!-- Action file viewings -->
      <div class="pt-2">
        ${pdfBtnMarkup}
      </div>
    </div>
  `;

  // Display modal
  modalOverlay.classList.remove('hidden');
  modalOverlay.classList.add('flex');
}

function closeProjectModal() {
  const modalOverlay = document.getElementById('project-detail-modal-overlay');
  if (modalOverlay) {
    modalOverlay.classList.add('hidden');
    modalOverlay.classList.remove('flex');
    document.body.style.overflow = 'unset';
  }
}

// Minimal channel text copy helpers
function copyTextDirect(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    const copyBadge = document.getElementById(`copy-badge-${label}`);
    const copyLabel = document.getElementById(`copy-label-${label}`);

    if (copyBadge && copyLabel) {
      copyLabel.innerText = "복사됨";
      copyBadge.classList.add('text-emerald-500');
      copyBadge.innerHTML = '<svg class="w-3 h-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>';
      
      setTimeout(() => {
        copyLabel.innerText = "복사";
        copyBadge.classList.remove('text-emerald-500');
        copyBadge.innerHTML = '<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>';
      }, 2000);
    }
  });
}

// Dynamic ZIP Downloader of Clean Files for GitHub Pages!
function setupZipExport() {
  const zipBtn = document.getElementById('btn-zip-export');
  if (!zipBtn) return;

  zipBtn.addEventListener('click', async () => {
    zipBtn.disabled = true;
    const originalText = zipBtn.innerHTML;
    zipBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>패키징 중...</span>
    `;

    try {
      const zip = new JSZip();

      // 1. Read and add index.html, style.css, script.js
      const htmlText = await fetch('index.html').then(r => r.text());
      const cssText = await fetch('style.css').then(r => r.text());
      const jsText = await fetch('script.js').then(r => r.text());

      // Strip absolute workspace paths or specific parameters from HTML if needed
      zip.file('index.html', htmlText);
      zip.file('style.css', cssText);
      zip.file('script.js', jsText);

      // 2. Fetch and add profile & projects imagery securely
      const assetsFolder = zip.folder('assets');
      
      const imagesToFetch = [
        'profile.jpg',
        'local.png',
        'Damyang.png',
        'dolpali.png',
        'gungbokgung.png',
        'gunsanyoutube.png',
        'gunsanmiro.png'
      ];

      for (const imgName of imagesToFetch) {
        try {
          const blob = await fetch(`assets/${imgName}`).then(r => r.blob());
          assetsFolder.file(imgName, blob);
        } catch (e) {
          console.warn(`Could not bundle image ${imgName}:`, e);
        }
      }

      // 3. Fetch and add PDF document scopes
      const pdfsToFetch = [
        'local.pdf',
        'DamyangFestival.pdf',
        'dolpali-plan.pdf',
        'dolpali-ppt.pdf',
        'gunsanmiro.pdf',
        'gyeongbokgung.pdf'
      ];

      for (const pdfName of pdfsToFetch) {
        try {
          const blob = await fetch(pdfName).then(r => r.blob());
          zip.file(pdfName, blob);
        } catch (e) {
          console.warn(`Could not bundle pdf ${pdfName}:`, e);
        }
      }

      // 4. Generate the ZIP file
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'kimjisu-portfolio-static.zip');

      zipBtn.innerHTML = `
        <svg class="w-4 h-4 mr-1 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        <span>다운로드 완료!</span>
      `;

      setTimeout(() => {
        zipBtn.disabled = false;
        zipBtn.innerHTML = originalText;
      }, 3000);

    } catch (err) {
      console.error("ZIP Generation Failed: ", err);
      alert("ZIP 패키징 도중 오류가 발생했습니다. 브라우저 개발자 도구 콘솔의 에러 메시지를 확인하세요.");
      zipBtn.disabled = false;
      zipBtn.innerHTML = originalText;
    }
  });
}
