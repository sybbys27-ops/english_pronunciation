import { SoundPrincipleItem } from '../types/curriculum';

export const SOUND_PRINCIPLE_ITEMS: SoundPrincipleItem[] = [
  // 1. Voiceless vs Voiced
  {
    id: 'core-pb', stageId: 'core', groupId: 'core-voicing', groupTitle: '1. 무성음 vs 유성음',
    groupRule: '입 모양은 100% 똑같지만 목청(성대) 울림 여부에 따라 뜻이 달라지는 짝꿍입니다.',
    kind: 'sound-principle', category: 'voicing', isStarred: false,
    headline: 'P vs B',
    ruleSummary: '입술을 붙였다가 강하게 터뜨리는 소리',
    entries: [
      { soundLabel: '/p/ 무성', voiced: false, word: 'Pen', ipa: '/pen/', hint: '바람만 툭!' },
      { soundLabel: '/b/ 유성', voiced: true, word: 'Bed', ipa: '/bed/', hint: '목을 울리며 벧!' },
    ],
    displayText: 'P vs B (Pen / Bed)', speakText: 'Pen, Bed', meaningKo: '입술 폐쇄음 · 무성 vs 유성',
  },
  {
    id: 'core-td', stageId: 'core', groupId: 'core-voicing', groupTitle: '1. 무성음 vs 유성음',
    groupRule: '입 모양은 100% 똑같지만 목청(성대) 울림 여부에 따라 뜻이 달라지는 짝꿍입니다.',
    kind: 'sound-principle', category: 'voicing', isStarred: false,
    headline: 'T vs D',
    ruleSummary: '혀끝을 윗니 뒤 잇몸(치경)에 붙였다가 튕기는 소리',
    entries: [
      { soundLabel: '/t/ 무성', voiced: false, word: 'Top', ipa: '/tɑːp/', hint: '바람만 트!' },
      { soundLabel: '/d/ 유성', voiced: true, word: 'Dog', ipa: '/dɔːɡ/', hint: '목을 울리며 도그!' },
    ],
    displayText: 'T vs D (Top / Dog)', speakText: 'Top, Dog', meaningKo: '치경 폐쇄음 · 무성 vs 유성',
  },
  {
    id: 'core-kg', stageId: 'core', groupId: 'core-voicing', groupTitle: '1. 무성음 vs 유성음',
    groupRule: '입 모양은 100% 똑같지만 목청(성대) 울림 여부에 따라 뜻이 달라지는 짝꿍입니다.',
    kind: 'sound-principle', category: 'voicing', isStarred: false,
    headline: 'K vs G',
    ruleSummary: '목구멍 깊은 곳(연구개)을 막았다가 터뜨리는 소리',
    entries: [
      { soundLabel: '/k/ 무성', voiced: false, word: 'Cat', ipa: '/kæt/', hint: '바람만 크!' },
      { soundLabel: '/ɡ/ 유성', voiced: true, word: 'Go', ipa: '/ɡoʊ/', hint: '목을 울리며 고!' },
    ],
    displayText: 'K vs G (Cat / Go)', speakText: 'Cat, Go', meaningKo: '연구개 폐쇄음 · 무성 vs 유성',
  },
  {
    id: 'core-fv', stageId: 'core', groupId: 'core-voicing', groupTitle: '1. 무성음 vs 유성음',
    groupRule: '입 모양은 100% 똑같지만 목청(성대) 울림 여부에 따라 뜻이 달라지는 짝꿍입니다.',
    kind: 'sound-principle', category: 'voicing', isStarred: true,
    headline: 'F vs V',
    ruleSummary: '윗니로 아랫입술을 지긋이 누르며 바람을 밀어내는 소리',
    articulationKey: 'PB_FV',
    entries: [
      { soundLabel: '/f/ 무성', voiced: false, word: 'Fan', ipa: '/fæn/', hint: "윗니+아랫입술 사이로 바람만 스치듯 '프'" },
      { soundLabel: '/v/ 유성', voiced: true, word: 'Van', ipa: '/væn/', hint: "그 상태에서 스마트폰 진동처럼 '브으~'" },
    ],
    displayText: 'F vs V ★ (Fan / Van)', speakText: 'Fan, Van', meaningKo: '입술 마찰음 · 무성 vs 유성',
  },
  {
    id: 'core-sz', stageId: 'core', groupId: 'core-voicing', groupTitle: '1. 무성음 vs 유성음',
    groupRule: '입 모양은 100% 똑같지만 목청(성대) 울림 여부에 따라 뜻이 달라지는 짝꿍입니다.',
    kind: 'sound-principle', category: 'voicing', isStarred: true,
    headline: 'S vs Z',
    ruleSummary: '치아를 가볍게 맞물리고 사이로 틈을 만들어 내는 소리',
    articulationKey: 'S_Z',
    entries: [
      { soundLabel: '/s/ 무성', voiced: false, word: 'Sun', ipa: '/sʌn/', hint: '뱀이 스스 거리는 것처럼 날카로운 바람 소리' },
      { soundLabel: '/z/ 유성', voiced: true, word: 'Zoo', ipa: '/zuː/', hint: "벌이 파르르 윙윙거리는 것처럼 '즈으~'" },
    ],
    displayText: 'S vs Z ★ (Sun / Zoo)', speakText: 'Sun, Zoo', meaningKo: '치찰 마찰음 · 무성 vs 유성',
  },
  {
    id: 'core-th', stageId: 'core', groupId: 'core-voicing', groupTitle: '1. 무성음 vs 유성음',
    groupRule: '입 모양은 100% 똑같지만 목청(성대) 울림 여부에 따라 뜻이 달라지는 짝꿍입니다.',
    kind: 'sound-principle', category: 'voicing', isStarred: false,
    headline: 'TH (무성) vs TH (유성)',
    ruleSummary: '윗니와 아랫니 사이에 혀끝을 살짝 끼우는 소리',
    articulationKey: 'TH_SD',
    entries: [
      { soundLabel: '/θ/ 무성', voiced: false, word: 'Think', ipa: '/θɪŋk/', hint: "혀를 물고 바람만 '쓰'" },
      { soundLabel: '/ð/ 유성', voiced: true, word: 'This', ipa: '/ðɪs/', hint: "혀를 물고 목을 울리며 '드/즈'" },
    ],
    displayText: 'TH 무성/유성 (Think / This)', speakText: 'Think, This', meaningKo: '치간음 · 무성 vs 유성',
  },

  // 2. Lip Shape
  {
    id: 'core-wv', stageId: 'core', groupId: 'core-lips', groupTitle: '2. 입술 모양 — 입술의 움직임이 핵심',
    groupRule: '입술을 동그랗게 모으는지, 아니면 입술을 다물고 코로 소리를 내는지에 따라 나뉩니다.',
    kind: 'sound-principle', category: 'lips', isStarred: false,
    headline: 'W vs V',
    ruleSummary: '입술을 모으느냐, 윗니로 아랫입술을 누르느냐의 차이',
    articulationKey: 'W_V',
    entries: [
      { soundLabel: 'W /w/', voiced: true, word: 'Water', ipa: '/ˈwɔːtər/', hint: '시작할 때 뽀뽀하듯 입술을 아주 작고 동그랗게 모았다가 펼침' },
      { soundLabel: 'V /v/', voiced: true, word: 'Vase', ipa: '/veɪs/', hint: '입술을 절대 모으지 않고, 윗니로 아랫입술을 누름' },
    ],
    displayText: 'W vs V (Water / Vase)', speakText: 'Water, Vase', meaningKo: '입술 둥글림 vs 치순 마찰',
  },
  {
    id: 'core-mn', stageId: 'core', groupId: 'core-lips', groupTitle: '2. 입술 모양 — 입술의 움직임이 핵심',
    groupRule: '입술을 동그랗게 모으는지, 아니면 입술을 다물고 코로 소리를 내는지에 따라 나뉩니다.',
    kind: 'sound-principle', category: 'lips', isStarred: false,
    headline: 'M vs N',
    ruleSummary: '입을 닫거나 혀로 막아 코로 소리를 내는 비음(콧소리)',
    entries: [
      { soundLabel: 'M /m/', voiced: true, word: 'Mom', ipa: '/mɑːm/', hint: "두 입술을 완전히 꾹 다물고 코로 음~ 하며 '므'" },
      { soundLabel: 'N /n/', voiced: true, word: 'No', ipa: '/noʊ/', hint: "입술은 열되, 혀끝을 천장에 붙여 공기를 막고 코로 '느'" },
    ],
    displayText: 'M vs N (Mom / No)', speakText: 'Mom, No', meaningKo: '양순 비음 vs 치경 비음',
  },

  // 3. Tongue Position
  {
    id: 'core-lr', stageId: 'core', groupId: 'core-tongue', groupTitle: '3. 혀의 위치 — 천장에 닿느냐 안 닿느냐',
    groupRule: '혀의 미세한 위치 차이가 유음과 치찰음의 질을 결정합니다.',
    kind: 'sound-principle', category: 'tongue', isStarred: true,
    headline: 'L vs R',
    ruleSummary: '영어 발음 교정의 1순위 — 잇몸 접촉 여부',
    articulationKey: 'L_R',
    entries: [
      { soundLabel: 'L /l/', voiced: true, word: 'Lion', ipa: '/ˈlaɪən/', hint: '혀끝을 윗니 뒤 잇몸에 단단히 붙여서 공기를 양옆으로 흘림' },
      { soundLabel: 'R /r/', voiced: true, word: 'Red', ipa: '/red/', hint: '혀를 뒤로 말아 올리되, 입천장 어디에도 혀가 절대 닿지 않음' },
    ],
    displayText: 'L vs R ★ (Lion / Red)', speakText: 'Lion, Red', meaningKo: '교정 1순위 · 혀 접촉 여부',
  },
  {
    id: 'core-shj', stageId: 'core', groupId: 'core-tongue', groupTitle: '3. 혀의 위치 — 천장에 닿느냐 안 닿느냐',
    groupRule: '혀의 미세한 위치 차이가 유음과 치찰음의 질을 결정합니다.',
    kind: 'sound-principle', category: 'tongue', isStarred: false,
    headline: 'SH vs J',
    ruleSummary: '입술을 앞으로 내밀며 내는 둔탁한 소리',
    articulationKey: 'S_SH',
    entries: [
      { soundLabel: 'SH /ʃ/', voiced: false, word: 'Fish', ipa: '/fɪʃ/', hint: "입술을 앞으로 약간 내밀며 '쉬~' 하듯 바람 빼기" },
      { soundLabel: 'J /dʒ/', voiced: true, word: 'Jet', ipa: '/dʒet/', hint: "SH와 같은 입 모양에서 성대를 무겁고 강하게 터뜨리며 '쥐!'" },
    ],
    displayText: 'SH vs J (Fish / Jet)', speakText: 'Fish, Jet', meaningKo: '무성 마찰 vs 유성 파찰',
  },

  // 4. Airflow
  {
    id: 'core-h', stageId: 'core', groupId: 'core-airflow', groupTitle: '4. 공기 분출 — 목구멍과 입안을 여는 소리',
    groupRule: '소리가 걸리지 않고 공기가 빠져나가거나 모음과 부드럽게 합쳐지는 소리입니다.',
    kind: 'sound-principle', category: 'airflow', isStarred: false,
    headline: 'H (/h/)',
    ruleSummary: '목구멍 깊은 곳에서 나오는 순수한 한숨 소리',
    entries: [
      { soundLabel: 'H /h/ 무성', voiced: false, word: 'Hot', ipa: '/hɑːt/', hint: "입을 편안하게 벌리고 속에서부터 '하-' 하고 숨을 내뱉음" },
    ],
    displayText: 'H  /h/ (Hot)', speakText: 'Hot', meaningKo: '순수한 한숨 소리',
  },
  {
    id: 'core-y', stageId: 'core', groupId: 'core-airflow', groupTitle: '4. 공기 분출 — 목구멍과 입안을 여는 소리',
    groupRule: '소리가 걸리지 않고 공기가 빠져나가거나 모음과 부드럽게 합쳐지는 소리입니다.',
    kind: 'sound-principle', category: 'airflow', isStarred: false,
    headline: 'Y (/j/)',
    ruleSummary: '단독으로 소리 나지 않고 뒤의 모음과 합쳐지는 반모음',
    entries: [
      { soundLabel: 'Y /j/ 유성', voiced: true, word: 'Yes', ipa: '/jes/', hint: "아주 짧게 '이~' 장전을 했다가 '에스'와 합쳐지며 '예스!'" },
    ],
    displayText: 'Y  /j/ (Yes)', speakText: 'Yes', meaningKo: '뒤 모음과 결합하는 반모음',
  },

  // 5. Compound Sounds
  {
    id: 'core-q', stageId: 'core', groupId: 'core-compound', groupTitle: '5. 복합음 — 두 소리가 합쳐진 음',
    groupRule: '알파벳 하나가 두 가지 자음 소리를 연달아 내는 형태입니다.',
    kind: 'sound-principle', category: 'compound', isStarred: false,
    headline: 'Q (/kw/)',
    ruleSummary: '/k/ 소리와 /w/ 소리가 합쳐진 발음',
    entries: [
      { soundLabel: 'Q /kw/', word: 'Queen', ipa: '/kwiːn/', hint: "'크'를 하면서 동시에 입술을 동그랗게 모아 '쿠워' 하듯 발음" },
    ],
    displayText: 'Q  /kw/ (Queen)', speakText: 'Queen', meaningKo: '/k/ + /w/ 복합 발음',
  },
  {
    id: 'core-x', stageId: 'core', groupId: 'core-compound', groupTitle: '5. 복합음 — 두 소리가 합쳐진 음',
    groupRule: '알파벳 하나가 두 가지 자음 소리를 연달아 내는 형태입니다.',
    kind: 'sound-principle', category: 'compound', isStarred: false,
    headline: 'X (/ks/ · /ɡz/)',
    ruleSummary: '주로 /k/+/s/ 혹은 /ɡ/+/z/ 소리가 나는 발음',
    entries: [
      { soundLabel: 'X /ks/ 무성', voiced: false, word: 'Fox', ipa: '/fɑːks/', hint: "단어 끝에서 '크스' 하고 부드럽게 연결" },
      { soundLabel: 'X /ɡz/ 유성', voiced: true, word: 'Exam', ipa: '/ɪɡˈzæm/', hint: "모음 사이에서 목을 울리며 '그즈'" },
    ],
    displayText: 'X  /ks/ · /ɡz/ (Fox / Exam)', speakText: 'Fox, Exam', meaningKo: '위치에 따른 두 가지 복합음',
  },
];
