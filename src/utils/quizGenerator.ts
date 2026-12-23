import { ALL_ITEMS, getItemsByStage } from '../data/curriculum';
import { QuizQuestion, StageId, StudyItem } from '../types/curriculum';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors<T>(pool: T[], exclude: T, count: number): T[] {
  return shuffle(pool.filter((x) => x !== exclude)).slice(0, count);
}

function buildQuestionFromItem(item: StudyItem, idx: number): QuizQuestion | null {
  switch (item.kind) {
    case 'alphabet': {
      const pool = ALL_ITEMS.filter((x) => x.kind === 'alphabet' && x.id !== item.id);
      const dists = shuffle(pool).slice(0, 3);
      const firstSound = item.sounds[0];
      const targetWord = firstSound.words[0];
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 'alpha',
        itemId: item.id,
        typeLabel: '알파벳 대표 발음',
        prompt: `알파벳 [ ${item.letter} ] 의 대표 발음 기호로 알맞은 것은?`,
        subPrompt: `예시: ${targetWord.word} ${targetWord.ipa}`,
        audioText: targetWord.word,
        options: shuffle([
          { id: item.id, label: firstSound.ipa, sub: `${firstSound.label} · ${targetWord.word}` },
          ...dists.map((d) => ({
            id: d.id,
            label: d.kind === 'alphabet' ? d.sounds[0].ipa : d.displayText,
            sub: d.kind === 'alphabet' ? `${d.sounds[0].label} · ${d.sounds[0].words[0].word}` : undefined,
          })),
        ]),
        correctOptionId: item.id,
        explanation: `${item.letter} — ${firstSound.label} ${firstSound.ipa}: ${firstSound.tip}`,
      };
    }

    case 'sound-principle': {
      if (item.entries.length >= 2) {
        const chooseIdx = Math.random() < 0.5 ? 0 : 1;
        const chosen = item.entries[chooseIdx];
        const first = item.entries[0];
        const second = item.entries[1];
        return {
          id: `q-${item.id}-${idx}`,
          stageId: 'core',
          itemId: item.id,
          typeLabel: item.category === 'voicing' ? '무성 vs 유성' : '조음 원리',
          prompt: '들리는 단어는 어느 쪽 소리일까요?',
          subPrompt: `${item.headline} · ${item.ruleSummary}`,
          audioText: chosen.word,
          hideAudioText: true,
          options: [
            { id: '0', label: first.word, sub: `${first.soundLabel} ${first.ipa}` },
            { id: '1', label: second.word, sub: `${second.soundLabel} ${second.ipa}` },
          ],
          correctOptionId: String(chooseIdx),
          explanation: `정답은 ${chosen.word}(${chosen.soundLabel} ${chosen.ipa})입니다. ${chosen.hint}`,
        };
      }
      const pool = ALL_ITEMS.filter((x) => x.kind === 'sound-principle' && x.id !== item.id);
      const dists = shuffle(pool).slice(0, 3);
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 'core',
        itemId: item.id,
        typeLabel: '조음 원리',
        prompt: `"${item.entries[0].word}" ${item.entries[0].ipa}의 발음 특징으로 알맞은 것은?`,
        audioText: item.entries[0].word,
        options: shuffle([
          { id: item.id, label: item.ruleSummary, sub: item.entries[0].soundLabel },
          ...dists.map((d) => ({
            id: d.id,
            label: d.kind === 'sound-principle' ? d.ruleSummary : d.meaningKo,
          })),
        ]),
        correctOptionId: item.id,
        explanation: `${item.headline}: ${item.entries[0].hint}`,
      };
    }

    case 'ipa': {
      const pool = ALL_ITEMS.filter((x) => x.kind === 'ipa' && x.id !== item.id);
      const dists = shuffle(pool).slice(0, 3);
      const opts = shuffle([
        { id: item.id, label: item.meaningKo, sub: item.symbolName },
        ...dists.map((d) => ({
          id: d.id,
          label: d.kind === 'ipa' ? d.meaningKo : d.meaningKo,
          sub: d.kind === 'ipa' ? d.symbolName : undefined,
        })),
      ]);
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 0,
        itemId: item.id,
        typeLabel: '발음 기호',
        prompt: `다음 기호 [ ${item.symbol} ] 의 의미는 무엇일까요?`,
        subPrompt: `예시: ${item.exampleWord} ${item.exampleIpa}`,
        audioText: item.exampleWord,
        options: opts,
        correctOptionId: item.id,
        explanation: `${item.symbol} (${item.symbolName}): ${item.description}`,
      };
    }

    case 'minimal-pair': {
      const chooseLeft = Math.random() < 0.5;
      const targetWord = chooseLeft ? item.leftWord : item.rightWord;
      const targetMeaning = chooseLeft ? item.leftMeaning : item.rightMeaning;
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 1,
        itemId: item.id,
        typeLabel: '소리 구별',
        prompt: '들리는 단어는 어느 쪽일까요?',
        subPrompt: `${item.leftSoundTag} vs ${item.rightSoundTag}`,
        audioText: targetWord,
        hideAudioText: true,
        options: [
          { id: 'left', label: item.leftWord, sub: item.leftIpa },
          { id: 'right', label: item.rightWord, sub: item.rightIpa },
        ],
        correctOptionId: chooseLeft ? 'left' : 'right',
        explanation: `정답은 ${targetWord}(${targetMeaning})입니다. ${item.contrastTip}`,
      };
    }

    case 'stress-pair': {
      const askNoun = Math.random() < 0.5;
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 2,
        itemId: item.id,
        typeLabel: '명전동후 강세',
        prompt: askNoun
          ? `"${item.baseWord}"가 명사(${item.nounMeaning.replace('명사: ', '')})로 쓰일 때 강세 위치는?`
          : `"${item.baseWord}"가 동사(${item.verbMeaning.replace('동사: ', '')})로 쓰일 때 강세 위치는?`,
        audioText: askNoun ? item.nounSentence : item.verbSentence,
        options: [
          { id: 'noun', label: item.nounDisplay, sub: item.nounIpa },
          { id: 'verb', label: item.verbDisplay, sub: item.verbIpa },
        ],
        correctOptionId: askNoun ? 'noun' : 'verb',
        explanation: `명전동후 법칙: 명사는 앞(${item.nounDisplay}), 동사는 뒤(${item.verbDisplay})에 강세를 둡니다.`,
      };
    }

    case 'vowel-length': {
      const askLong = Math.random() < 0.5;
      const target = askLong ? item.longWord : item.shortWord;
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 2,
        itemId: item.id,
        typeLabel: '장·단모음',
        prompt: '길이와 긴장도를 듣고 알맞은 단어를 고르세요.',
        audioText: target,
        hideAudioText: true,
        options: [
          { id: 'long', label: item.longWord, sub: item.longIpa },
          { id: 'short', label: item.shortWord, sub: item.shortIpa },
        ],
        correctOptionId: askLong ? 'long' : 'short',
        explanation: `${item.longWord}(${item.longMeaning})는 ${item.longHint}, ${item.shortWord}(${item.shortMeaning})는 ${item.shortHint}.`,
      };
    }

    case 'th-word': {
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 2,
        itemId: item.id,
        typeLabel: 'TH 유/무성',
        prompt: `"${item.word}"의 TH 소리는 성대가 울리나요?`,
        subPrompt: `${item.meaning} · ${item.ipa}`,
        audioText: item.word,
        options: [
          { id: 'voiceless', label: '무성음 θ (바람만 빼기)', sub: '성대 진동 없음' },
          { id: 'voiced', label: '유성음 ð (성대 울리기)', sub: '목구멍 진동 있음' },
        ],
        correctOptionId: item.voiced ? 'voiced' : 'voiceless',
        explanation: `${item.word}: ${item.hint}`,
      };
    }

    case 'silent-letter': {
      const candidateLetters = ['K', 'B', 'T', 'W', 'L', 'G'];
      const distractors = pickDistractors(candidateLetters, item.silentChar, 3);
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 2,
        itemId: item.id,
        typeLabel: '묵음 찾기',
        prompt: `"${item.word}"(${item.meaning})에서 소리 나지 않는 묵음 철자는?`,
        audioText: item.word,
        options: shuffle([item.silentChar, ...distractors]).map((l) => ({
          id: l,
          label: `${l} 묵음`,
        })),
        correctOptionId: item.silentChar,
        explanation: `${item.word}는 [${item.pronKo}]로 읽으며 ${item.silentChar}가 소리 나지 않습니다(${item.pattern}).`,
      };
    }

    case 'linking': {
      const allLink = ALL_ITEMS.filter((x) => x.kind === 'linking' && x.id !== item.id);
      const dists = shuffle(allLink).slice(0, 3);
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 3,
        itemId: item.id,
        typeLabel: '연음 법칙',
        prompt: `"${item.phrase}"가 원어민 속도로 자연스럽게 이어질 때 들리는 소리는?`,
        audioText: item.phrase,
        options: shuffle([
          { id: item.id, label: item.linkedKo },
          ...dists.map((d) => ({
            id: d.id,
            label: d.kind === 'linking' ? d.linkedKo : d.displayText,
          })),
        ]),
        correctOptionId: item.id,
        explanation: `${item.phrase} (${item.literalKo} → ${item.linkedKo}). ${item.tip}`,
      };
    }

    case 't-transform': {
      const typeLabelMap = {
        flap: 'Flap T (부드러운 ㄹ/d)',
        glottal: 'Glottal T (목구멍에서 끊기)',
        'nt-drop': 'N + T 현상 (N 뒤 생략)',
        'silent-st-ft': '고정 묵음 T (st/ft)',
      };
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 4,
        itemId: item.id,
        typeLabel: 'T 발음 변신',
        prompt: `"${item.word}"(${item.meaning})의 T 발음 변형 규칙은?`,
        subPrompt: `${item.literalKo} → ${item.transformedKo}`,
        audioText: item.word,
        options: (['flap', 'glottal', 'nt-drop', 'silent-st-ft'] as const).map((k) => ({
          id: k,
          label: typeLabelMap[k],
        })),
        correctOptionId: item.transformType,
        explanation: `${item.word} → [${item.transformedKo}] (${typeLabelMap[item.transformType]}). ${item.tip}`,
      };
    }

    case 'assimilation': {
      const formulas: Array<{ id: string; label: string }> = [
        { id: 'T+Y=CH', label: 'T + Y → CH (ㅊ)' },
        { id: 'D+Y=J', label: 'D + Y → J (ㅈ)' },
        { id: 'S+Y=SH', label: 'S + Y → SH (쉬)' },
        { id: 'Z+Y=ZH', label: 'Z + Y → ZH (쥐)' },
        { id: 'T+R=CHR', label: 'T + R → CHR (츄르)' },
        { id: 'D+R=JR', label: 'D + R → JR (쥬르)' },
      ];
      const dists = shuffle(formulas.filter((f) => f.id !== item.formula)).slice(0, 3);
      const correctObj = formulas.find((f) => f.id === item.formula)!;
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 5,
        itemId: item.id,
        typeLabel: '동화 현상',
        prompt: `"${item.expression}" (${item.literalKo} → ${item.fusedKo})에 적용된 융합 공식은?`,
        audioText: item.expression,
        options: shuffle([correctObj, ...dists]),
        correctOptionId: item.formula,
        explanation: `${item.expression} → [${item.fusedKo}]. ${item.tip}`,
      };
    }

    case 'reduction': {
      const pool = ALL_ITEMS.filter((x) => x.kind === 'reduction' && x.id !== item.id);
      const dists = shuffle(pool).slice(0, 3);
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 6,
        itemId: item.id,
        typeLabel: '약화 · 탈락',
        prompt: `"${item.displayText}"가 자연스럽게 약화·탈락되어 들리는 발음은?`,
        audioText: item.speakText,
        options: shuffle([
          { id: item.id, label: item.sentenceReducedKo ?? item.reducedKo },
          ...dists.map((d) => ({
            id: d.id,
            label: d.kind === 'reduction' ? (d.sentenceReducedKo ?? d.reducedKo) : d.displayText,
          })),
        ]),
        correctOptionId: item.id,
        explanation: `${item.displayText} → [${item.sentenceReducedKo ?? item.reducedKo}]. ${item.tip}`,
      };
    }

    case 'contraction': {
      const pool = ALL_ITEMS.filter((x) => x.kind === 'contraction' && x.id !== item.id);
      const dists = shuffle(pool).slice(0, 3);
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 7,
        itemId: item.id,
        typeLabel: '구어 축약',
        prompt: `"${item.formal}"가 일상 회화에서 줄어들면 어떻게 소리 날까요?`,
        audioText: item.sentenceFormal,
        options: shuffle([
          { id: item.id, label: item.contractedKo, sub: item.contracted },
          ...dists.map((d) => ({
            id: d.id,
            label: d.kind === 'contraction' ? d.contractedKo : d.displayText,
            sub: d.kind === 'contraction' ? d.contracted : undefined,
          })),
        ]),
        correctOptionId: item.id,
        explanation: `"${item.sentenceFormal}" → "${item.sentenceSpoken}" (${item.sentenceMeaning})`,
      };
    }

    case 'phrasal-verb': {
      const pool = ALL_ITEMS.filter((x) => x.kind === 'phrasal-verb' && x.id !== item.id);
      const dists = shuffle(pool).slice(0, 3);
      const ex = item.examples[0];
      return {
        id: `q-${item.id}-${idx}`,
        stageId: 8,
        itemId: item.id,
        typeLabel: '핵심 구동사',
        prompt: `다음 구동사 "${item.phrase}"의 뜻으로 알맞은 것은?`,
        subPrompt: ex.en,
        audioText: ex.en,
        options: shuffle([
          { id: item.id, label: item.meaning },
          ...dists.map((d) => ({
            id: d.id,
            label: d.kind === 'phrasal-verb' ? d.meaning : d.meaningKo,
          })),
        ]),
        correctOptionId: item.id,
        explanation: `${item.phrase} (${item.literalImage} → ${item.meaning}) / 예문: ${ex.ko}`,
      };
    }
  }
}

export function generateQuiz(scope: 'all' | StageId, count = 10): QuizQuestion[] {
  const pool = scope === 'all' ? ALL_ITEMS : getItemsByStage(scope);
  const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
  return picked
    .map((item, i) => buildQuestionFromItem(item, i))
    .filter((q): q is QuizQuestion => q !== null);
}
