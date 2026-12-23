import { AlphabetItem } from '../types/curriculum';

export const ALPHABET_ITEMS: AlphabetItem[] = [
  {
    id: 'alpha-a', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'A', isStarred: false,
    sounds: [
      { label: '단모음', ipa: '/æ/', tip: "입을 크게 벌리는 '애'", words: [{ word: 'apple', ipa: '/ˈæpl/' }, { word: 'ant', ipa: '/ænt/' }, { word: 'bag', ipa: '/bæɡ/' }, { word: 'cat', ipa: '/kæt/' }] },
      { label: '장모음', ipa: '/eɪ/', tip: "알파벳 이름 소리 '에이'", words: [{ word: 'cake', ipa: '/keɪk/' }, { word: 'name', ipa: '/neɪm/' }, { word: 'baby', ipa: '/ˈbeɪbi/' }, { word: 'lake', ipa: '/leɪk/' }] },
    ],
    displayText: 'A  /æ/ · /eɪ/', speakText: 'apple, cake', meaningKo: '단모음 애 · 장모음 에이',
  },
  {
    id: 'alpha-b', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'B', isStarred: false,
    sounds: [
      { label: '유성 폐쇄음', ipa: '/b/', tip: "두 입술을 붙였다 떼며 성대를 울리는 'ㅂ'", words: [{ word: 'boy', ipa: '/bɔɪ/' }, { word: 'banana', ipa: '/bəˈnænə/' }, { word: 'bed', ipa: '/bed/' }, { word: 'book', ipa: '/bʊk/' }] },
    ],
    displayText: 'B  /b/', speakText: 'boy, banana', meaningKo: '유성 폐쇄음 ㅂ',
  },
  {
    id: 'alpha-c', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'C', isStarred: false,
    sounds: [
      { label: '무성 폐쇄음', ipa: '/k/', tip: "목뒤를 막았다가 터뜨리는 '크'", words: [{ word: 'cat', ipa: '/kæt/' }, { word: 'car', ipa: '/kɑːr/' }, { word: 'cup', ipa: '/kʌp/' }, { word: 'cake', ipa: '/keɪk/' }] },
      { label: '무성 마찰음', ipa: '/s/', tip: "e, i, y 앞에서 나는 날카로운 '스'", words: [{ word: 'city', ipa: '/ˈsɪti/' }, { word: 'center', ipa: '/ˈsentər/' }, { word: 'ice', ipa: '/aɪs/' }, { word: 'cycle', ipa: '/ˈsaɪkl/' }] },
    ],
    displayText: 'C  /k/ · /s/', speakText: 'cat, city', meaningKo: '무성 폐쇄음 크 · 마찰음 스',
  },
  {
    id: 'alpha-d', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'D', isStarred: false,
    sounds: [
      { label: '유성 폐쇄음', ipa: '/d/', tip: "혀끝을 윗니 뒤 잇몸에 붙였다 떼는 'ㄷ'", words: [{ word: 'dog', ipa: '/dɔːɡ/' }, { word: 'desk', ipa: '/desk/' }, { word: 'dad', ipa: '/dæd/' }, { word: 'door', ipa: '/dɔːr/' }] },
    ],
    displayText: 'D  /d/', speakText: 'dog, desk', meaningKo: '유성 폐쇄음 ㄷ',
  },
  {
    id: 'alpha-e', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'E', isStarred: false,
    sounds: [
      { label: '단모음', ipa: '/e/', tip: "입을 옆으로 살짝 벌리는 '에'", words: [{ word: 'egg', ipa: '/eɡ/' }, { word: 'bed', ipa: '/bed/' }, { word: 'desk', ipa: '/desk/' }, { word: 'pen', ipa: '/pen/' }] },
      { label: '장모음', ipa: '/iː/', tip: "입꼬리를 당기며 길게 '이-'", words: [{ word: 'he', ipa: '/hiː/' }, { word: 'me', ipa: '/miː/' }, { word: 'tree', ipa: '/triː/' }, { word: 'green', ipa: '/ɡriːn/' }] },
    ],
    displayText: 'E  /e/ · /iː/', speakText: 'egg, tree', meaningKo: '단모음 에 · 장모음 이-',
  },
  {
    id: 'alpha-f', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'F', isStarred: true,
    sounds: [
      { label: '무성 마찰음', ipa: '/f/', tip: "윗니로 아랫입술을 가볍게 누르고 바람만 '프'", words: [{ word: 'fan', ipa: '/fæn/' }, { word: 'fish', ipa: '/fɪʃ/' }, { word: 'fox', ipa: '/fɑːks/' }, { word: 'foot', ipa: '/fʊt/' }] },
    ],
    displayText: 'F ★  /f/', speakText: 'fan, fish', meaningKo: '무성 마찰음 프',
  },
  {
    id: 'alpha-g', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'G', isStarred: false,
    sounds: [
      { label: '유성 폐쇄음', ipa: '/ɡ/', tip: "목젖 근처를 막았다가 터뜨리는 '그'", words: [{ word: 'go', ipa: '/ɡoʊ/' }, { word: 'game', ipa: '/ɡeɪm/' }, { word: 'girl', ipa: '/ɡɜːrl/' }, { word: 'good', ipa: '/ɡʊd/' }] },
      { label: '파찰음', ipa: '/dʒ/', tip: "e, i, y 앞에서 입술을 내밀고 무겁게 '쥐'", words: [{ word: 'gem', ipa: '/dʒem/' }, { word: 'giant', ipa: '/ˈdʒaɪənt/' }, { word: 'cage', ipa: '/keɪdʒ/' }, { word: 'gym', ipa: '/dʒɪm/' }] },
    ],
    displayText: 'G  /ɡ/ · /dʒ/', speakText: 'go, gem', meaningKo: '유성 폐쇄음 그 · 파찰음 쥐',
  },
  {
    id: 'alpha-h', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'H', isStarred: false,
    sounds: [
      { label: '무성 마찰음', ipa: '/h/', tip: "목구멍 깊은 곳에서 나오는 한숨 소리 '흐'", words: [{ word: 'hot', ipa: '/hɑːt/' }, { word: 'hand', ipa: '/hænd/' }, { word: 'hat', ipa: '/hæt/' }, { word: 'home', ipa: '/hoʊm/' }] },
    ],
    displayText: 'H  /h/', speakText: 'hot, home', meaningKo: '무성 마찰음 흐',
  },
  {
    id: 'alpha-i', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'I', isStarred: false,
    sounds: [
      { label: '단모음', ipa: '/ɪ/', tip: "턱에 힘을 빼고 '이'와 '에'의 중간 소리", words: [{ word: 'ink', ipa: '/ɪŋk/' }, { word: 'sit', ipa: '/sɪt/' }, { word: 'pig', ipa: '/pɪɡ/' }, { word: 'pin', ipa: '/pɪn/' }] },
      { label: '이중모음', ipa: '/aɪ/', tip: "알파벳 이름 소리 '아이'", words: [{ word: 'kite', ipa: '/kaɪt/' }, { word: 'ice', ipa: '/aɪs/' }, { word: 'time', ipa: '/taɪm/' }, { word: 'night', ipa: '/naɪt/' }] },
    ],
    displayText: 'I  /ɪ/ · /aɪ/', speakText: 'ink, kite', meaningKo: '단모음 이 · 이중모음 아이',
  },
  {
    id: 'alpha-j', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'J', isStarred: true,
    sounds: [
      { label: '파찰음', ipa: '/dʒ/', tip: "입술을 앞으로 동그랗게 마중 내밀며 '쥐'", words: [{ word: 'jet', ipa: '/dʒet/' }, { word: 'juice', ipa: '/dʒuːs/' }, { word: 'job', ipa: '/dʒɑːb/' }, { word: 'jump', ipa: '/dʒʌmp/' }] },
    ],
    displayText: 'J ★  /dʒ/', speakText: 'jet, juice', meaningKo: '파찰음 쥐',
  },
  {
    id: 'alpha-k', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'K', isStarred: false,
    sounds: [
      { label: '무성 폐쇄음', ipa: '/k/', tip: "성대 울림 없이 입안에서만 강하게 터지는 '크'", words: [{ word: 'king', ipa: '/kɪŋ/' }, { word: 'key', ipa: '/kiː/' }, { word: 'kick', ipa: '/kɪk/' }, { word: 'kite', ipa: '/kaɪt/' }] },
    ],
    displayText: 'K  /k/', speakText: 'king, key', meaningKo: '무성 폐쇄음 크',
  },
  {
    id: 'alpha-l', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'L', isStarred: true,
    sounds: [
      { label: '유음', ipa: '/l/', tip: "혀끝을 윗니 안쪽 잇몸에 대고 '을-' 하면서 '러'", words: [{ word: 'lion', ipa: '/ˈlaɪən/' }, { word: 'lemon', ipa: '/ˈlemən/' }, { word: 'leg', ipa: '/leɡ/' }, { word: 'lamp', ipa: '/læmp/' }] },
    ],
    displayText: 'L ★  /l/', speakText: 'lion, lemon', meaningKo: '유음 을-/러',
  },
  {
    id: 'alpha-m', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'M', isStarred: false,
    sounds: [
      { label: '비음', ipa: '/m/', tip: "입술을 완전히 닫고 코로 소리를 내는 '므'", words: [{ word: 'mom', ipa: '/mɑːm/' }, { word: 'milk', ipa: '/mɪlk/' }, { word: 'map', ipa: '/mæp/' }, { word: 'moon', ipa: '/muːn/' }] },
    ],
    displayText: 'M  /m/', speakText: 'mom, milk', meaningKo: '비음 므',
  },
  {
    id: 'alpha-n', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'N', isStarred: false,
    sounds: [
      { label: '비음', ipa: '/n/', tip: "혀끝을 윗니 뒤 잇몸에 딱 붙이고 코로 내는 '느'", words: [{ word: 'no', ipa: '/noʊ/' }, { word: 'nest', ipa: '/nest/' }, { word: 'net', ipa: '/net/' }, { word: 'nose', ipa: '/noʊz/' }] },
    ],
    displayText: 'N  /n/', speakText: 'no, nose', meaningKo: '비음 느',
  },
  {
    id: 'alpha-o', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'O', isStarred: false,
    sounds: [
      { label: '단모음', ipa: '/ɑː/', tip: "입을 세로로 크게 벌리는 '아-'", words: [{ word: 'box', ipa: '/bɑːks/' }, { word: 'hot', ipa: '/hɑːt/' }, { word: 'dog', ipa: '/dɔːɡ/' }, { word: 'fox', ipa: '/fɑːks/' }] },
      { label: '이중모음', ipa: '/oʊ/', tip: "알파벳 이름 소리 '오우'", words: [{ word: 'home', ipa: '/hoʊm/' }, { word: 'no', ipa: '/noʊ/' }, { word: 'rope', ipa: '/roʊp/' }, { word: 'boat', ipa: '/boʊt/' }] },
    ],
    displayText: 'O  /ɑː/ · /oʊ/', speakText: 'box, home', meaningKo: '단모음 아- · 이중모음 오우',
  },
  {
    id: 'alpha-p', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'P', isStarred: false,
    sounds: [
      { label: '무성 폐쇄음', ipa: '/p/', tip: "입술을 꾹 닫았다가 성대 울림 없이 터뜨리는 '프'", words: [{ word: 'pen', ipa: '/pen/' }, { word: 'pig', ipa: '/pɪɡ/' }, { word: 'pan', ipa: '/pæn/' }, { word: 'pink', ipa: '/pɪŋk/' }] },
    ],
    displayText: 'P  /p/', speakText: 'pen, pig', meaningKo: '무성 폐쇄음 프',
  },
  {
    id: 'alpha-q', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'Q', isStarred: false,
    sounds: [
      { label: '복합음', ipa: '/kw/', tip: "입술을 동그랗게 모았다가 펼치며 '쿠워'", words: [{ word: 'queen', ipa: '/kwiːn/' }, { word: 'quiet', ipa: '/ˈkwaɪət/' }, { word: 'quick', ipa: '/kwɪk/' }, { word: 'quiz', ipa: '/kwɪz/' }] },
    ],
    displayText: 'Q  /kw/', speakText: 'queen, quick', meaningKo: '복합음 쿠워',
  },
  {
    id: 'alpha-r', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'R', isStarred: true,
    sounds: [
      { label: '유음', ipa: '/r/', tip: "입술을 '우' 하고 밀고, 혀를 뒤로 말되 천장에 닿지 않게 '루'", words: [{ word: 'red', ipa: '/red/' }, { word: 'ring', ipa: '/rɪŋ/' }, { word: 'run', ipa: '/rʌn/' }, { word: 'rose', ipa: '/roʊz/' }] },
    ],
    displayText: 'R ★  /r/', speakText: 'red, rose', meaningKo: '유음 루',
  },
  {
    id: 'alpha-s', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'S', isStarred: true,
    sounds: [
      { label: '무성 마찰음', ipa: '/s/', tip: "치아를 맞물리고 날카롭게 바람 빼는 '스'", words: [{ word: 'sun', ipa: '/sʌn/' }, { word: 'sit', ipa: '/sɪt/' }, { word: 'sad', ipa: '/sæd/' }, { word: 'bus', ipa: '/bʌs/' }] },
    ],
    displayText: 'S ★  /s/', speakText: 'sun, sit', meaningKo: '무성 마찰음 스',
  },
  {
    id: 'alpha-t', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'T', isStarred: false,
    sounds: [
      { label: '무성 폐쇄음', ipa: '/t/', tip: "혀끝을 윗니 뒤에 댔다가 튕기며 내는 '트'", words: [{ word: 'top', ipa: '/tɑːp/' }, { word: 'tree', ipa: '/triː/' }, { word: 'ten', ipa: '/ten/' }, { word: 'toy', ipa: '/tɔɪ/' }] },
    ],
    displayText: 'T  /t/', speakText: 'top, tree', meaningKo: '무성 폐쇄음 트',
  },
  {
    id: 'alpha-u', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'U', isStarred: false,
    sounds: [
      { label: '단모음', ipa: '/ʌ/', tip: "입을 크게 벌리지 않고 툭 던지듯 '어'", words: [{ word: 'up', ipa: '/ʌp/' }, { word: 'cup', ipa: '/kʌp/' }, { word: 'sun', ipa: '/sʌn/' }, { word: 'bus', ipa: '/bʌs/' }] },
      { label: '장모음 · 복합음', ipa: '/juː/', tip: "알파벳 이름 소리 '유-'", words: [{ word: 'cute', ipa: '/kjuːt/' }, { word: 'use', ipa: '/juːz/' }, { word: 'music', ipa: '/ˈmjuːzɪk/' }, { word: 'tube', ipa: '/tuːb/' }] },
    ],
    displayText: 'U  /ʌ/ · /juː/', speakText: 'up, cute', meaningKo: '단모음 어 · 장모음 유-',
  },
  {
    id: 'alpha-v', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'V', isStarred: true,
    sounds: [
      { label: '유성 마찰음', ipa: '/v/', tip: "F와 입모양은 같고 성대를 진동시키며 '브으~'", words: [{ word: 'van', ipa: '/væn/' }, { word: 'vase', ipa: '/veɪs/' }, { word: 'vest', ipa: '/vest/' }, { word: 'voice', ipa: '/vɔɪs/' }] },
    ],
    displayText: 'V ★  /v/', speakText: 'van, voice', meaningKo: '유성 마찰음 브으~',
  },
  {
    id: 'alpha-w', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'W', isStarred: true,
    sounds: [
      { label: '반모음', ipa: '/w/', tip: "입술을 뽀뽀하듯 가장 작고 둥글게 모았다가 푸는 '우워'", words: [{ word: 'water', ipa: '/ˈwɔːtər/' }, { word: 'wind', ipa: '/wɪnd/' }, { word: 'window', ipa: '/ˈwɪndoʊ/' }, { word: 'wall', ipa: '/wɔːl/' }] },
    ],
    displayText: 'W ★  /w/', speakText: 'water, wind', meaningKo: '반모음 우워',
  },
  {
    id: 'alpha-x', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'X', isStarred: false,
    sounds: [
      { label: '복합음 (무성)', ipa: '/ks/', tip: "주로 단어 끝에서 '크스'", words: [{ word: 'fox', ipa: '/fɑːks/' }, { word: 'box', ipa: '/bɑːks/' }, { word: 'six', ipa: '/sɪks/' }, { word: 'taxi', ipa: '/ˈtæksi/' }] },
      { label: '복합음 (유성)', ipa: '/ɡz/', tip: "모음 사이에서 유성음화되어 '그즈' (luxury는 /kʃ/)", words: [{ word: 'exam', ipa: '/ɪɡˈzæm/' }, { word: 'exit', ipa: '/ˈeɡzɪt/' }, { word: 'exact', ipa: '/ɪɡˈzækt/' }, { word: 'luxury', ipa: '/ˈlʌkʃəri/' }] },
    ],
    displayText: 'X  /ks/ · /ɡz/', speakText: 'fox, exam', meaningKo: '복합음 크스 · 그즈',
  },
  {
    id: 'alpha-y', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'Y', isStarred: false,
    sounds: [
      { label: '반모음', ipa: '/j/', tip: "단독 소리가 아니라 뒤의 모음과 빠르게 합쳐지며 '이'", words: [{ word: 'yes', ipa: '/jes/' }, { word: 'yellow', ipa: '/ˈjeloʊ/' }, { word: 'you', ipa: '/juː/' }, { word: 'yard', ipa: '/jɑːrd/' }] },
    ],
    displayText: 'Y  /j/', speakText: 'yes, yellow', meaningKo: '반모음 이(예·요·유)',
  },
  {
    id: 'alpha-z', stageId: 'alpha', groupId: 'alpha-vowels', groupTitle: '알파벳 A ~ Z 대표 발음', groupRule: '각 글자를 클릭해 대표 소리와 예시 단어를 모두 듣고 따라 말해 보세요.',
    kind: 'alphabet', letter: 'Z', isStarred: true,
    sounds: [
      { label: '유성 마찰음', ipa: '/z/', tip: "S와 입모양은 같고 치아 사이로 벌이 웅웅대듯 '즈으~'", words: [{ word: 'zoo', ipa: '/zuː/' }, { word: 'zebra', ipa: '/ˈziːbrə/' }, { word: 'zip', ipa: '/zɪp/' }, { word: 'zero', ipa: '/ˈzɪroʊ/' }] },
    ],
    displayText: 'Z ★  /z/', speakText: 'zoo, zebra', meaningKo: '유성 마찰음 즈으~',
  },
];
