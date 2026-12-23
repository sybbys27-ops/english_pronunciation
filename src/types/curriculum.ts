export type StageId = 0 | 'alpha' | 'core' | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type AccentType = 'en-US' | 'en-GB';

export type AppView = 'overview' | 'studio' | 'quiz' | 'vault';

export interface StageMeta {
  id: StageId;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  durationHint: string;
  focusTag: string;
}

export interface StudyItemBase {
  id: string;
  stageId: StageId;
  groupId: string;
  groupTitle: string;
  groupRule?: string;
  displayText: string;
  speakText: string;
  meaningKo: string;
}

/* Stage 0: IPA Reading Guide */
export interface IpaSymbolItem extends StudyItemBase {
  kind: 'ipa';
  symbol: string;
  symbolName: string;
  category: 'stress' | 'length' | 'diacritic';
  exampleWord: string;
  exampleIpa: string;
  highlightChar: string;
  description: string;
  tip: string;
}

/* Stage 1: Minimal Pairs (Consonant Contrasts) */
export type ArticulationKey =
  | 'L_R'
  | 'PB_FV'
  | 'S_SH'
  | 'TH_SD'
  | 'W_V'
  | 'S_Z'
  | 'J_Z';

export interface MinimalPairItem extends StudyItemBase {
  kind: 'minimal-pair';
  articulationKey: ArticulationKey;
  leftWord: string;
  leftMeaning: string;
  leftSoundTag: string;
  leftIpa: string;
  rightWord: string;
  rightMeaning: string;
  rightSoundTag: string;
  rightIpa: string;
  contrastTip: string;
}

/* Stage 2: Stress, Vowel Length, TH, Silent Letters */
export interface StressPairItem extends StudyItemBase {
  kind: 'stress-pair';
  baseWord: string;
  basePronKo: string;
  nounDisplay: string;
  nounSyllables: [string, string];
  nounStressIndex: 0 | 1;
  nounMeaning: string;
  nounIpa: string;
  verbDisplay: string;
  verbSyllables: [string, string];
  verbStressIndex: 0 | 1;
  verbMeaning: string;
  verbIpa: string;
  nounSentence: string;
  verbSentence: string;
}

export interface VowelLengthItem extends StudyItemBase {
  kind: 'vowel-length';
  pairType: 'i-pair' | 'u-pair';
  longWord: string;
  longIpa: string;
  longMeaning: string;
  longHint: string;
  shortWord: string;
  shortIpa: string;
  shortMeaning: string;
  shortHint: string;
}

export interface ThWordItem extends StudyItemBase {
  kind: 'th-word';
  voiced: boolean;
  word: string;
  ipa: string;
  meaning: string;
  hint: string;
}

export interface SilentLetterItem extends StudyItemBase {
  kind: 'silent-letter';
  silentChar: string;
  pattern: string;
  word: string;
  silentIndices: number[];
  pronKo: string;
  ipa: string;
  meaning: string;
  note?: string;
}

/* Stage 3: Linking */
export type LinkingType = 'c-v' | 'c-c' | 'v-v';

export interface LinkingItem extends StudyItemBase {
  kind: 'linking';
  linkingType: LinkingType;
  phrase: string;
  literalKo: string;
  linkedKo: string;
  leftPart: string;
  rightPart: string;
  bridgeLabel?: string; // e.g., 'w', 'y', '연음', '생략'
  segments: Array<{ text: string; bridgeAfter?: string; mutedEnd?: boolean }>;
  tip: string;
}

/* Stage 4: T Transformations */
export type TTransformType = 'flap' | 'glottal' | 'nt-drop' | 'silent-st-ft';

export interface TTransformItem extends StudyItemBase {
  kind: 't-transform';
  transformType: TTransformType;
  word: string;
  literalKo: string;
  transformedKo: string;
  ipa: string;
  highlightPart: string;
  meaning: string;
  tip: string;
  note?: string;
}

/* Stage 5: Assimilation */
export type AssimilationType = 'T+Y=CH' | 'D+Y=J' | 'S+Y=SH' | 'Z+Y=ZH' | 'T+R=CHR' | 'D+R=JR';

export interface AssimilationItem extends StudyItemBase {
  kind: 'assimilation';
  formula: AssimilationType;
  leftSound: string;
  rightSound: string;
  resultSound: string;
  resultKo: string;
  expression: string;
  literalKo: string;
  fusedKo: string;
  meaning: string;
  withinWord: boolean;
  tip: string;
}

/* Stage 6: Schwa & H/Th Dropping */
export type ReductionType = 'word-schwa' | 'function-word' | 'h-drop' | 'th-drop';

export interface ReductionItem extends StudyItemBase {
  kind: 'reduction';
  reductionType: ReductionType;
  target: string;
  literalKo: string;
  reducedKo: string;
  exampleSentence?: string;
  sentenceLiteralKo?: string;
  sentenceReducedKo?: string;
  droppedChars?: string;
  tokens: Array<{ text: string; stress: 'high' | 'schwa' | 'drop' | 'normal' }>;
  meaning: string;
  tip: string;
}

/* Stage 7: Contractions */
export interface ContractionItem extends StudyItemBase {
  kind: 'contraction';
  tier: 'core' | 'advanced' | 'pronoun';
  formal: string;
  formalKo: string;
  contracted: string;
  contractedKo: string;
  sentenceFormal: string;
  sentenceSpoken: string;
  sentenceMeaning: string;
  tip: string;
}

/* Stage 8: Phrasal Verbs */
export type PhrasalFamily = 'get' | 'take' | 'put' | 'emotion' | 'look' | 'solve';

export interface PhrasalExample {
  en: string;
  ko: string;
}

export interface PhrasalVerbItem extends StudyItemBase {
  kind: 'phrasal-verb';
  family: PhrasalFamily;
  verbCore: string;
  particle: string;
  phrase: string;
  literalImage: string;
  meaning: string;
  directionVector: 'up' | 'down' | 'over' | 'along' | 'away' | 'through' | 'off' | 'out' | 'on' | 'forward' | 'up-with';
  examples: PhrasalExample[];
}

/* Foundation: Alphabet A-Z Representative Sounds */
export interface AlphabetWord {
  word: string;
  ipa: string;
}

export interface AlphabetSound {
  label: string; // e.g., 단모음, 장모음, 무성 폐쇄음, 복합음
  ipa: string; // e.g., /æ/
  tip: string;
  words: AlphabetWord[];
}

export interface AlphabetItem extends StudyItemBase {
  kind: 'alphabet';
  letter: string;
  isStarred: boolean; // ★ 핵심 교정 알파벳
  sounds: AlphabetSound[];
}

/* Foundation: Voicing & Sound Principles (무성 vs 유성, 입술, 혀, 공기, 복합음) */
export type PrincipleCategory =
  | 'voicing'
  | 'lips'
  | 'tongue'
  | 'airflow'
  | 'compound';

export interface SoundPrincipleEntry {
  soundLabel: string; // e.g., /p/ (무성)
  voiced?: boolean; // true = 유성, false = 무성, undefined = 해당 없음
  word: string;
  ipa: string;
  hint: string;
}

export interface SoundPrincipleItem extends StudyItemBase {
  kind: 'sound-principle';
  category: PrincipleCategory;
  isStarred: boolean;
  headline: string; // e.g., P vs B
  ruleSummary: string;
  entries: SoundPrincipleEntry[];
  articulationKey?: ArticulationKey;
}

export type StudyItem =
  | IpaSymbolItem
  | AlphabetItem
  | SoundPrincipleItem
  | MinimalPairItem
  | StressPairItem
  | VowelLengthItem
  | ThWordItem
  | SilentLetterItem
  | LinkingItem
  | TTransformItem
  | AssimilationItem
  | ReductionItem
  | ContractionItem
  | PhrasalVerbItem;

export interface QuizQuestion {
  id: string;
  stageId: StageId;
  itemId: string;
  typeLabel: string;
  prompt: string;
  subPrompt?: string;
  audioText?: string;
  hideAudioText?: boolean;
  options: Array<{ id: string; label: string; sub?: string }>;
  correctOptionId: string;
  explanation: string;
}

export interface UserProgress {
  masteredIds: string[];
  bookmarkedIds: string[];
  lastStageId: StageId;
  lastItemIdByStage: Partial<Record<StageId, string>>;
  quizStats: {
    totalAnswered: number;
    totalCorrect: number;
    bestStreak: number;
    currentStreak: number;
  };
  audioPrefs: {
    accent: AccentType;
    rate: number;
  };
}
