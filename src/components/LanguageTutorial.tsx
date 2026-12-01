import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Cast,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  Compass,
  Eraser,
  Eye,
  EyeOff,
  Gamepad2,
  PenTool,
  RotateCcw,
  Search,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  LangLetterItem,
  LangStoryItem,
  LanguageCurriculum,
  LangWordToken,
  LangWorldHotspot,
} from '../data/subjects';
import {
  playSuccessMelody,
  playTapChime,
  playTryAgainTone,
  speakMalayalam,
  speakText,
  stopSpeaking,
  toggleRainAmbience,
} from '../utils/audio';
import { StorybookIllustration } from './StorybookIllustration';
import { WordMotifSvg } from './WordMotifSvg';

export type LanguageSection = 'home' | 'stories' | 'letters' | 'world' | 'game';

interface LanguageTutorialProps {
  curriculum: LanguageCurriculum;
  section: LanguageSection;
  onChangeSection: (section: LanguageSection) => void;
  showEnglishHelper: boolean;
  difficulty: 'beginner' | 'reader';
  speechRate: number;
  isCasting: boolean;
  completedStories: string[];
  practicedLetters: string[];
  discoveredWords: string[];
  stars: number;
  onCompleteStory: (storyId: string) => void;
  onMarkLetterPracticed: (letterKey: string) => void;
  onDiscoverWord: (wordKey: string) => void;
  onEarnStar: () => void;
  onOpenCast: () => void;
}

const INK_COLORS = [
  { name: 'Leaf Green', hex: '#15803D' },
  { name: 'Marigold', hex: '#D97706' },
  { name: 'Sky Blue', hex: '#0284C7' },
];

export function LanguageTutorial({
  curriculum,
  section,
  onChangeSection,
  showEnglishHelper,
  difficulty,
  speechRate,
  isCasting,
  completedStories,
  practicedLetters,
  discoveredWords,
  stars,
  onCompleteStory,
  onMarkLetterPracticed,
  onDiscoverWord,
  onEarnStar,
  onOpenCast,
}: LanguageTutorialProps) {
  const { labels, speechLang, fontClass } = curriculum;
  const isHindi = curriculum.id === 'hindi';
  const showHelperText = isHindi && showEnglishHelper;

  // Story state
  const [storyId, setStoryId] = useState<string>(curriculum.stories[0].id);
  const [pageIdx, setPageIdx] = useState<number>(0);
  const [selectedWord, setSelectedWord] = useState<LangWordToken | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [rainOn, setRainOn] = useState<boolean>(false);
  const [storyAnswer, setStoryAnswer] = useState<string | null>(null);
  const [storyCorrect, setStoryCorrect] = useState<boolean>(false);

  // Letter & Tracing state
  const [letterFilter, setLetterFilter] = useState<'all' | 'vowel' | 'consonant'>('all');
  const [selectedChar, setSelectedChar] = useState<string>(curriculum.letters[0].char);
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].hex);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [hasDrawn, setHasDrawn] = useState<boolean>(false);
  const [traceDone, setTraceDone] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef<boolean>(false);

  // Picture World state
  const [sceneId, setSceneId] = useState<string>(curriculum.scenes[0].id);
  const [worldMode, setWorldMode] = useState<'explore' | 'find'>('explore');
  const [activeSpot, setActiveSpot] = useState<LangWorldHotspot | null>(
    curriculum.scenes[0].hotspots[0]
  );
  const [findIdx, setFindIdx] = useState<number>(0);
  const [findStatus, setFindStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [sceneImgFailed, setSceneImgFailed] = useState<boolean>(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState<'word' | 'letter'>('word');
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [pickedChoice, setPickedChoice] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState<boolean>(false);
  const [sessionScore, setSessionScore] = useState<number>(0);

  // Reset local selections when switching between English and Hindi
  useEffect(() => {
    setStoryId(curriculum.stories[0].id);
    setPageIdx(0);
    setSelectedWord(null);
    setStoryAnswer(null);
    setStoryCorrect(false);
    setLetterFilter('all');
    setSelectedChar(curriculum.letters[0].char);
    setSceneId(curriculum.scenes[0].id);
    setWorldMode('explore');
    setActiveSpot(curriculum.scenes[0].hotspots[0]);
    setFindIdx(0);
    setFindStatus('idle');
    setSceneImgFailed(false);
    setQuizMode('word');
    setQuizIdx(0);
    setPickedChoice(null);
    setQuizCorrect(false);
    setSessionScore(0);
    setRainOn(false);
    toggleRainAmbience(false);
    stopSpeaking();
  }, [curriculum]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      toggleRainAmbience(false);
    };
  }, []);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    setTraceDone(false);
  };

  useEffect(() => {
    clearCanvas();
  }, [selectedChar, section, curriculum.id]);

  // Derived data
  const story: LangStoryItem =
    curriculum.stories.find((s) => s.id === storyId) || curriculum.stories[0];
  const totalStorySteps = story.pages.length + 1;
  const isStoryQuestionStep = pageIdx === story.pages.length;
  const currentStoryPage = !isStoryQuestionStep ? story.pages[pageIdx] : null;

  const filteredLetters = curriculum.letters.filter((l) =>
    letterFilter === 'all' ? true : l.group === letterFilter
  );
  const activeLetter: LangLetterItem =
    curriculum.letters.find((l) => l.char === selectedChar) || curriculum.letters[0];
  const activeLetterKey = `${curriculum.id}:${activeLetter.char}`;

  const activeScene =
    curriculum.scenes.find((s) => s.id === sceneId) || curriculum.scenes[0];
  const findTarget = activeScene.hotspots[findIdx % activeScene.hotspots.length];

  const quizPool = useMemo(() => {
    const byMode = curriculum.quiz.filter((q) => q.mode === quizMode);
    if (difficulty === 'beginner') {
      const easy = byMode.filter((q) => q.difficulty === 'beginner');
      return easy.length > 0 ? easy : byMode;
    }
    return byMode;
  }, [curriculum.quiz, quizMode, difficulty]);
  const currentQuiz = quizPool[quizIdx % quizPool.length];

  const subjectStoriesDone = curriculum.stories.filter((s) =>
    completedStories.includes(s.id)
  ).length;
  const subjectLettersDone = curriculum.letters.filter((l) =>
    practicedLetters.includes(`${curriculum.id}:${l.char}`)
  ).length;
  const subjectWordsDone = curriculum.scenes.reduce(
    (sum, sc) =>
      sum +
      sc.hotspots.filter((h) => discoveredWords.includes(`${sc.id}:${h.id}`)).length,
    0
  );

  // Canvas Pointer Handlers
  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPointerPos(e);
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 14;
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();
    setHasDrawn(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPointerPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onPointerUp = () => {
    drawingRef.current = false;
  };

  // ---------------- SECTION 1: SUBJECT HOME HUB ----------------
  if (section === 'home') {
    return (
      <div className={`space-y-12 ${fontClass}`}>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <p className="text-sm font-semibold text-[#546358] font-ui">
                {curriculum.heroKicker}
              </p>
              <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.2] text-[#142018] text-balance">
                  {curriculum.heroTitle}
                </h1>
                <p className="text-lg sm:text-xl font-bold text-[#15803D] font-ml leading-snug">
                  {curriculum.heroTitleMl}
                </p>
              </div>
              <p className="text-base text-[#48564C] leading-relaxed">
                {curriculum.heroSubtitle}
              </p>
              <div className="rounded-2xl bg-[#F4F9F5] border border-[#DCEADF] px-4 py-3 text-[15px] text-[#21422C] font-ml leading-relaxed">
                {curriculum.heroSubtitleMl}
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    onChangeSection('stories');
                  }}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3.5 bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-base sm:text-lg font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-5 h-5 shrink-0" />
                  <span>{labels.readStoryCta}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    speakText(curriculum.heroWelcomeSpoken, speechLang, speechRate);
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-4 py-3.5 bg-[#E0F2FE] hover:bg-[#BAE6FD] active:scale-[0.98] text-[#0369A1] text-sm sm:text-base font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer"
                >
                  <Volume2 className="w-5 h-5 shrink-0" />
                  <span>{labels.listen}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    speakMalayalam(curriculum.heroWelcomeMl, speechRate);
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-4 py-3.5 bg-[#EAF5ED] hover:bg-[#D7EEDF] active:scale-[0.98] text-[#14532D] text-sm font-bold font-ml rounded-2xl border border-[#C6E2CE] transition-all whitespace-nowrap cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>മലയാളത്തിൽ</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    onOpenCast();
                  }}
                  className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3.5 text-base font-bold rounded-2xl border transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer ${
                    isCasting
                      ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                      : 'bg-white hover:bg-[#F3F6F2] border-[#DCE2DC] text-[#28352B]'
                  }`}
                >
                  <Cast className="w-5 h-5 shrink-0" />
                  <span>{isCasting ? labels.castingActive : labels.castToTv}</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[#ECEFE9] flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#526056] tabular-nums">
                <span>
                  {labels.stories}:{' '}
                  <strong className="text-[#1C241E]">
                    {subjectStoriesDone}/{curriculum.stories.length}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {labels.letters}:{' '}
                  <strong className="text-[#1C241E]">
                    {subjectLettersDone}/{curriculum.letters.length}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {labels.world}: <strong className="text-[#1C241E]">{subjectWordsDone}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Stars: <strong className="text-[#B45309]">{stars}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <StorybookIllustration
              src={curriculum.heroImage}
              alt={curriculum.heroAlt}
              title={curriculum.heroTitle}
              aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
              className="w-full"
            />
          </div>
        </section>

        {/* 3 Main Illustrated Portals */}
        <section className="space-y-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142018]">
              {labels.chooseToday}
            </h2>
            <p className="text-base font-semibold text-[#2E543A] font-ml mt-1">
              {labels.chooseTodayMl}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => {
                playTapChime();
                onChangeSection('stories');
              }}
              className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
            >
              <StorybookIllustration
                src={curriculum.storyPortalImage}
                alt={labels.stories}
                aspectClass="aspect-[4/3]"
              />
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D] transition-colors">
                      {labels.stories}
                    </h3>
                    <p className="text-sm font-semibold text-[#15803D] font-ml">
                      {labels.storiesMl}
                    </p>
                  </div>
                  <BookOpen className="w-5 h-5 text-[#15803D] shrink-0" />
                </div>
                <p className="text-sm text-[#4C5A50]">{labels.storiesDesc}</p>
                <p className="text-sm text-[#284732] font-ml leading-relaxed">
                  {labels.storiesDescMl}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapChime();
                onChangeSection('letters');
              }}
              className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
            >
              <div className="aspect-[4/3] w-full rounded-2xl bg-[#EEF6F0] border border-[#DAEBD9] flex flex-col items-center justify-center p-4">
                <div className="flex items-baseline gap-4 select-none">
                  <span className="text-6xl sm:text-7xl font-bold text-[#15803D]">
                    {curriculum.previewLetters[0]}
                  </span>
                  <span className="text-5xl sm:text-6xl font-bold text-[#D97706]">
                    {curriculum.previewLetters[1]}
                  </span>
                  <span className="text-5xl sm:text-6xl font-bold text-[#0284C7]">
                    {curriculum.previewLetters[2]}
                  </span>
                </div>
                <p className="mt-3 text-base font-semibold text-[#2E4033]">
                  {curriculum.previewWords}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#15803D] font-ml">
                  {curriculum.previewWordsMl}
                </p>
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D] transition-colors">
                      {labels.letters}
                    </h3>
                    <p className="text-sm font-semibold text-[#15803D] font-ml">
                      {labels.lettersMl}
                    </p>
                  </div>
                  <PenTool className="w-5 h-5 text-[#D97706] shrink-0" />
                </div>
                <p className="text-sm text-[#4C5A50]">{labels.lettersDesc}</p>
                <p className="text-sm text-[#284732] font-ml leading-relaxed">
                  {labels.lettersDescMl}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapChime();
                onChangeSection('world');
              }}
              className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
            >
              <StorybookIllustration
                src={curriculum.worldPortalImage}
                alt={labels.world}
                aspectClass="aspect-[4/3]"
              />
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D] transition-colors">
                      {labels.world}
                    </h3>
                    <p className="text-sm font-semibold text-[#15803D] font-ml">
                      {labels.worldMl}
                    </p>
                  </div>
                  <Compass className="w-5 h-5 text-[#0284C7] shrink-0" />
                </div>
                <p className="text-sm text-[#4C5A50]">{labels.worldDesc}</p>
                <p className="text-sm text-[#284732] font-ml leading-relaxed">
                  {labels.worldDescMl}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Word Game Banner */}
        <section className="bg-[#EEF6F0] border border-[#D4E7D8] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-2xl font-bold text-[#142018]">
              {labels.gameBannerTitle}
            </h2>
            <p className="text-base font-bold text-[#15803D] font-ml">
              {labels.gameBannerTitleMl}
            </p>
            <p className="text-sm sm:text-base text-[#3E4F43]">{labels.gameBannerDesc}</p>
            <p className="text-sm sm:text-[15px] text-[#244530] font-ml leading-relaxed">
              {labels.gameBannerDescMl}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapChime();
              onChangeSection('game');
            }}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 bg-[#D97706] hover:bg-[#B45309] active:scale-[0.98] text-white text-lg font-bold rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gamepad2 className="w-5 h-5 shrink-0" />
            <span>{labels.startGame}</span>
          </button>
        </section>
      </div>
    );
  }

  // ---------------- SECTION 2: STORIES & RHYMES ----------------
  if (section === 'stories') {
    const handleSelectStory = (id: string) => {
      playTapChime();
      stopSpeaking();
      toggleRainAmbience(false);
      setRainOn(false);
      setIsSpeaking(false);
      setStoryId(id);
      setPageIdx(0);
      setSelectedWord(null);
      setStoryAnswer(null);
      setStoryCorrect(false);
    };

    const handleReadPage = () => {
      const text = currentStoryPage
        ? currentStoryPage.lines.map((l) => l.text).join(' ')
        : story.question.spoken;
      speakText(
        text,
        speechLang,
        speechRate,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    };

    const handleTapWord = (token: LangWordToken) => {
      playTapChime();
      setSelectedWord(token);
      speakText(
        token.text,
        speechLang,
        speechRate,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    };

    const handleAnswerStoryQuiz = (choice: string) => {
      setStoryAnswer(choice);
      if (choice === story.question.answer) {
        setStoryCorrect(true);
        playSuccessMelody();
        onCompleteStory(story.id);
        speakText(labels.praiseSpoken, speechLang, speechRate);
      } else {
        setStoryCorrect(false);
        playTryAgainTone();
        speakText(labels.tryAgainSpoken, speechLang, speechRate);
      }
    };

    return (
      <div className={`space-y-8 ${fontClass}`}>
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
                {labels.stories}
                <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
                  · {labels.storiesMl}
                </span>
              </h1>
              <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
                {curriculum.sectionGuidesMl.stories}
              </p>
            </div>
            <p className="text-sm text-[#546358] font-ui tabular-nums">
              {subjectStoriesDone} / {curriculum.stories.length}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3" role="tablist">
            {curriculum.stories.map((item) => {
              const active = item.id === story.id;
              const done = completedStories.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectStory(item.id)}
                  className={`min-h-[68px] px-4 py-3 text-left rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                      : 'bg-white border-[#E4E7E1] text-[#28352B] hover:border-[#B6C8BA]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-bold truncate">{item.title}</span>
                    {done && <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />}
                  </div>
                  <p className="text-xs font-semibold text-[#1E5631] font-ml mt-0.5 truncate">
                    {item.titleMl}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E4E7E1] rounded-3xl p-5 sm:p-8">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <StorybookIllustration
              src={story.image}
              alt={story.imageAlt}
              title={story.title}
              aspectClass="aspect-[4/3]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div>
                <p className="text-xs text-[#5E6D62] font-ui">{story.unitLabel}</p>
                <h2 className="text-xl font-bold text-[#142018]">
                  {story.title}
                  {showHelperText && story.titleHelper && (
                    <span className="ml-2 text-sm font-normal text-[#5E6D62] font-ui">
                      · {story.titleHelper}
                    </span>
                  )}
                </h2>
                <p className="text-sm font-semibold text-[#15803D] font-ml mt-0.5">
                  {story.titleMl}
                </p>
              </div>

              {story.hasRainAudio && (
                <button
                  type="button"
                  onClick={() => {
                    const next = !rainOn;
                    setRainOn(next);
                    toggleRainAmbience(next);
                  }}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    rainOn
                      ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1]'
                      : 'bg-[#F6F8F6] border-[#DCE2DC] text-[#3B4A3F] hover:bg-[#EDF1EE]'
                  }`}
                >
                  <CloudRain className="w-4 h-4 shrink-0" />
                  <span>{rainOn ? labels.rainOff : labels.rainOn}</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#ECEFE9]">
              <span className="text-sm font-semibold text-[#4B5A4F] tabular-nums">
                {isStoryQuestionStep
                  ? labels.storyQuestion
                  : `${labels.pageLabel} ${pageIdx + 1} / ${story.pages.length}`}
              </span>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalStorySteps }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      playTapChime();
                      setSelectedWord(null);
                      setPageIdx(idx);
                    }}
                    aria-label={`Step ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === pageIdx
                        ? 'w-7 bg-[#15803D]'
                        : idx < pageIdx
                          ? 'w-2.5 bg-[#86EFAC]'
                          : 'w-2.5 bg-[#DFE4DF]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {!isStoryQuestionStep && currentStoryPage ? (
              <div className="space-y-5 flex-1 flex flex-col justify-center">
                {currentStoryPage.lines.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    className="bg-[#F7F9F6] border border-[#E5EAE4] rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      {line.words.map((token, wIdx) => {
                        const isPicked = selectedWord?.text === token.text;
                        return (
                          <button
                            key={`${lIdx}-${wIdx}`}
                            type="button"
                            onClick={() => handleTapWord(token)}
                            className={`px-3 py-1.5 rounded-xl text-2xl sm:text-[1.7rem] font-bold leading-snug transition-all cursor-pointer ${
                              isPicked
                                ? 'bg-[#DCFCE7] text-[#14532D]'
                                : 'bg-white text-[#142018] hover:bg-[#EEF6F0] border border-[#E6EBE5]'
                            }`}
                          >
                            {token.text}
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-2 border-t border-[#E4ECE5] flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-[15px] font-semibold text-[#1D4A2C] font-ml leading-relaxed">
                          {line.ml}
                        </p>
                        {showHelperText && (line.tr || line.en) && (
                          <div className="text-xs text-[#546358] font-ui space-y-0.5 pt-0.5">
                            {line.tr && <p className="font-semibold text-[#3C4A40]">{line.tr}</p>}
                            {line.en && <p>{line.en}</p>}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          playTapChime();
                          speakMalayalam(line.ml, speechRate);
                        }}
                        aria-label="മലയാളത്തിൽ കേൾക്കാം"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#EAF5ED] hover:bg-[#D7EEDF] text-[#14532D] text-xs font-bold font-ml whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 shrink-0" />
                        <span>മലയാളം</span>
                      </button>
                    </div>
                  </div>
                ))}

                <div className="min-h-[60px] flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#F4F9F5] border border-[#DCEADF]">
                  {selectedWord ? (
                    <>
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="text-lg font-bold text-[#15803D]">
                          {selectedWord.text}
                        </span>
                        <span className="text-base font-bold text-[#14532D] font-ml">
                          — {selectedWord.ml}
                        </span>
                        {showHelperText && (selectedWord.tr || selectedWord.en) && (
                          <span className="text-xs text-[#546358] font-ui">
                            ({[selectedWord.tr, selectedWord.en].filter(Boolean).join(' · ')})
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTapWord(selectedWord)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-[#0369A1] bg-[#E0F2FE] hover:bg-[#BAE6FD] rounded-xl whitespace-nowrap cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>{labels.again}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playTapChime();
                            speakMalayalam(selectedWord.ml, speechRate);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold font-ml text-[#14532D] bg-white hover:bg-[#EAF5ED] border border-[#C6E2CE] rounded-xl whitespace-nowrap cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>മലയാളം</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-0.5">
                      <p className="text-sm text-[#4C5A50]">{labels.tapWordHint}</p>
                      <p className="text-xs font-medium text-[#284B34] font-ml">
                        {labels.tapWordHintMl}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-5 flex-1 flex flex-col justify-center">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-[#142018] leading-snug">
                    {story.question.prompt}
                  </h3>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F4F9F5] border border-[#DCEADF] px-4 py-2.5">
                    <p className="text-base font-semibold text-[#1D4A2C] font-ml">
                      {story.question.promptMl}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playTapChime();
                        speakMalayalam(story.question.promptMl, speechRate);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#EAF5ED] border border-[#C6E2CE] text-[#14532D] text-xs font-bold font-ml whitespace-nowrap cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>മലയാളത്തിൽ</span>
                    </button>
                  </div>
                  {showHelperText && story.question.promptHelper && (
                    <p className="text-xs text-[#546358] font-ui">
                      {story.question.promptHelper}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {story.question.options.map((opt) => {
                    const isSelected = storyAnswer === opt.text;
                    const isRight = opt.text === story.question.answer;
                    let cls =
                      'bg-white border-[#DDE3DC] hover:border-[#15803D] text-[#142018]';
                    if (isSelected && isRight) {
                      cls = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]';
                    } else if (isSelected && !isRight) {
                      cls = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                    }
                    return (
                      <button
                        key={opt.text}
                        type="button"
                        onClick={() => handleAnswerStoryQuiz(opt.text)}
                        className={`min-h-[68px] px-5 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all active:scale-[0.99] cursor-pointer ${cls}`}
                      >
                        <div>
                          <span className="text-xl font-bold block">{opt.text}</span>
                          <span className="text-sm font-semibold text-[#1E5631] font-ml block mt-0.5">
                            {opt.ml}
                          </span>
                          {showHelperText && opt.helper && (
                            <span className="text-xs text-[#546358] font-ui">
                              {opt.helper}
                            </span>
                          )}
                        </div>
                        {isSelected && isRight && (
                          <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0" />
                        )}
                        {isSelected && !isRight && (
                          <XCircle className="w-6 h-6 text-[#DC2626] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {storyAnswer && (
                  <div
                    role="status"
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-bold ${
                      storyCorrect
                        ? 'bg-[#ECFDF3] text-[#14532D] border border-[#BBF7D0]'
                        : 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]'
                    }`}
                  >
                    {storyCorrect ? (
                      <>
                        <Star className="w-5 h-5 text-[#D97706] fill-[#F59E0B] shrink-0" />
                        <span>
                          {labels.praise}{' '}
                          <span className="font-ml font-semibold">· {labels.praiseMl}</span>
                        </span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-5 h-5 text-[#D97706] shrink-0" />
                        <span>
                          {labels.tryAgain}{' '}
                          <span className="font-ml font-semibold">· {labels.tryAgainMl}</span>
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="pt-4 border-t border-[#ECEFE9] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleReadPage}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.98] text-white text-base font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>{isSpeaking ? labels.listening : labels.listen}</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (pageIdx <= 0) return;
                    playTapChime();
                    stopSpeaking();
                    setSelectedWord(null);
                    setPageIdx((p) => p - 1);
                  }}
                  disabled={pageIdx === 0}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[50px] px-4 py-3 rounded-2xl border border-[#DCE2DC] bg-white hover:bg-[#F3F6F3] disabled:opacity-40 disabled:cursor-not-allowed text-[#1C241E] text-base font-semibold whitespace-nowrap cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 shrink-0" />
                  <span>{labels.prev}</span>
                </button>

                {!isStoryQuestionStep ? (
                  <button
                    type="button"
                    onClick={() => {
                      playTapChime();
                      stopSpeaking();
                      setSelectedWord(null);
                      setPageIdx((p) => p + 1);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[50px] px-5 py-3 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white text-base font-bold whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {pageIdx === story.pages.length - 1 ? labels.questionBtn : labels.next}
                    </span>
                    <ChevronRight className="w-5 h-5 shrink-0" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx =
                        (curriculum.stories.findIndex((s) => s.id === story.id) + 1) %
                        curriculum.stories.length;
                      handleSelectStory(curriculum.stories[nextIdx].id);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[50px] px-5 py-3 rounded-2xl bg-[#D97706] hover:bg-[#B45309] text-white text-base font-bold whitespace-nowrap cursor-pointer"
                  >
                    <span>{labels.nextStory}</span>
                    <ChevronRight className="w-5 h-5 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- SECTION 3: LETTERS & TRACING PAD ----------------
  if (section === 'letters') {
    const isPracticed = practicedLetters.includes(activeLetterKey);

    return (
      <div className={`space-y-8 ${fontClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
              {labels.letters}
              <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
                · {labels.lettersMl}
              </span>
            </h1>
            <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
              {curriculum.sectionGuidesMl.letters}
            </p>
            <p className="text-xs text-[#546358] mt-1 tabular-nums font-ui">
              {subjectLettersDone} / {curriculum.letters.length}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl self-start">
            {(
              [
                { id: 'all', label: labels.all },
                { id: 'vowel', label: labels.vowels },
                { id: 'consonant', label: labels.consonants },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playTapChime();
                  setLetterFilter(tab.id);
                }}
                className={`min-h-[40px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                  letterFilter === tab.id
                    ? 'bg-white text-[#14532D] shadow-xs'
                    : 'text-[#4B5A4F] hover:text-[#142018]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#5E6D62] font-ui">
                    {activeLetter.soundCue}
                  </p>
                  <p className="text-sm font-semibold text-[#1D4A2C] font-ml mt-0.5">
                    {activeLetter.soundMl}
                  </p>
                  <div className="text-[5.25rem] sm:text-[6.25rem] font-bold leading-none text-[#15803D] mt-2 select-none">
                    {activeLetter.traceDisplay}
                  </div>
                </div>
                <div className="p-3 bg-[#F6F9F5] border border-[#E6ECE5] rounded-2xl">
                  <WordMotifSvg motif={activeLetter.motif} className="w-20 h-20" />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7FAF7] border border-[#E3ECE4] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-3xl font-bold text-[#142018]">
                      <span className="text-[#15803D]">
                        {activeLetter.word.slice(0, activeLetter.char.length)}
                      </span>
                      <span>{activeLetter.word.slice(activeLetter.char.length)}</span>
                    </p>
                    <p className="text-lg font-bold text-[#15803D] font-ml mt-0.5">
                      {activeLetter.wordMl}
                    </p>
                    {(showHelperText || !isHindi) && (
                      <p className="text-xs text-[#546358] font-ui mt-0.5">
                        {activeLetter.wordHelper}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onMarkLetterPracticed(activeLetterKey);
                        speakText(
                          `${activeLetter.char}. ${activeLetter.word}`,
                          speechLang,
                          speechRate
                        );
                      }}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 shrink-0" />
                      <span>{labels.listen}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playTapChime();
                        speakMalayalam(
                          `${activeLetter.soundMl}. ${activeLetter.wordMl}`,
                          speechRate
                        );
                      }}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 bg-[#EAF5ED] hover:bg-[#D7EEDF] text-[#14532D] border border-[#C6E2CE] text-xs font-bold font-ml rounded-xl whitespace-nowrap cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 shrink-0" />
                      <span>മലയാളത്തിൽ</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#4B5A4F]">
                  {labels.moreWords}{' '}
                  <span className="font-ml text-[#2E543A]">· കൂടുതൽ വാക്കുകൾ</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {activeLetter.moreWords.map((mw) => (
                    <button
                      key={mw.text}
                      type="button"
                      onClick={() => {
                        playTapChime();
                        speakText(mw.text, speechLang, speechRate);
                      }}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-white hover:bg-[#EEF6F0] border border-[#DCE3DC] rounded-xl text-base font-semibold text-[#1C241E] transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                      <span>{mw.text}</span>
                      <span className="text-sm font-semibold text-[#15803D] font-ml">
                        ({mw.ml})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {isPracticed && (
              <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D] pt-3 border-t border-[#ECEFE9]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{labels.practicedBadge}</span>
              </div>
            )}
          </div>

          {/* Interactive HTML5 Tracing Pad */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#142018]">
                  {labels.traceHeading}
                  <span className="ml-2 text-sm font-semibold text-[#15803D] font-ml">
                    · {labels.traceHeadingMl}
                  </span>
                </h2>
                <p className="text-xs text-[#5E6D62] font-ui">{labels.traceHint}</p>
                <p className="text-xs text-[#2B4E37] font-ml mt-0.5">{labels.traceHintMl}</p>
              </div>

              <div className="flex items-center gap-2">
                {INK_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => {
                      playTapChime();
                      setInkColor(c.hex);
                    }}
                    aria-label={c.name}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                      inkColor === c.hex
                        ? 'scale-110 border-[#142018]'
                        : 'border-white shadow-xs hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}

                <button
                  type="button"
                  onClick={() => setShowGuide((g) => !g)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-[#475449] bg-[#F3F6F2] hover:bg-[#E7ECE6] rounded-xl cursor-pointer whitespace-nowrap"
                >
                  {showGuide ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>{showGuide ? labels.showGuide : labels.hideGuide}</span>
                </button>
              </div>
            </div>

            <div className="relative w-full h-[270px] sm:h-[300px] rounded-2xl bg-[#FCFCF9] border-2 border-dashed border-[#CFD8CE] overflow-hidden select-none touch-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-1/2 border-t border-dashed border-[#E2E8E1]"
              />
              {showGuide && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-[10rem] sm:text-[11.5rem] font-bold text-[#DCE6DC] leading-none"
                >
                  {activeLetter.traceDisplay}
                </div>
              )}

              <canvas
                ref={canvasRef}
                width={640}
                height={320}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerLeave={onPointerUp}
                className="relative z-10 w-full h-full cursor-crosshair"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  playTapChime();
                  clearCanvas();
                }}
                className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 bg-white hover:bg-[#F3F6F2] border border-[#DCE2DC] text-[#28352B] text-sm font-semibold rounded-2xl whitespace-nowrap cursor-pointer"
              >
                <Eraser className="w-4 h-4 shrink-0" />
                <span>{labels.clear}</span>
              </button>

              <div className="flex items-center gap-3">
                {traceDone && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15803D]">
                    <Star className="w-4 h-4 text-[#D97706] fill-[#F59E0B]" />
                    <span>{labels.wellTraced}</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => {
                    playSuccessMelody();
                    onMarkLetterPracticed(activeLetterKey);
                    setTraceDone(true);
                    speakText(
                      `${labels.praiseSpoken} ${activeLetter.word}`,
                      speechLang,
                      speechRate
                    );
                  }}
                  disabled={!hasDrawn}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#15803D] hover:bg-[#166534] disabled:opacity-45 disabled:cursor-not-allowed text-white text-base font-bold rounded-2xl whitespace-nowrap cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{labels.iTracedIt}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <section className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {filteredLetters.map((item) => {
            const active = item.char === activeLetter.char;
            const done = practicedLetters.includes(`${curriculum.id}:${item.char}`);
            return (
              <button
                key={item.char}
                type="button"
                onClick={() => {
                  playTapChime();
                  setSelectedChar(item.char);
                  speakText(`${item.char}. ${item.word}`, speechLang, speechRate);
                }}
                className={`relative p-4 rounded-2xl border text-center transition-all active:scale-[0.97] cursor-pointer ${
                  active
                    ? 'bg-[#EAF5ED] border-[#15803D] ring-1 ring-[#15803D]'
                    : 'bg-white border-[#E4E7E1] hover:border-[#A8C4AF]'
                }`}
              >
                {done && (
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] absolute top-2.5 right-2.5" />
                )}
                <div className="text-3xl sm:text-4xl font-bold text-[#15803D] leading-tight">
                  {item.traceDisplay}
                </div>
                <div className="text-base font-bold text-[#1C241E] mt-1 truncate">
                  {item.word}
                </div>
                <div className="text-xs font-semibold text-[#2E543A] font-ml truncate mt-0.5">
                  {item.wordMl}
                </div>
              </button>
            );
          })}
        </section>
      </div>
    );
  }

  // ---------------- SECTION 4: INTERACTIVE PICTURE WORLD ----------------
  if (section === 'world') {
    const discoveredInScene = activeScene.hotspots.filter((h) =>
      discoveredWords.includes(`${activeScene.id}:${h.id}`)
    ).length;

    const handleTapSpot = (spot: LangWorldHotspot) => {
      setActiveSpot(spot);
      onDiscoverWord(`${activeScene.id}:${spot.id}`);

      if (worldMode === 'explore') {
        playTapChime();
        speakText(`${spot.word}. ${spot.sentence}`, speechLang, speechRate);
        return;
      }

      if (spot.id === findTarget.id) {
        setFindStatus('correct');
        playSuccessMelody();
        onEarnStar();
        speakText(labels.foundPraise(spot.word), speechLang, speechRate);
      } else {
        setFindStatus('wrong');
        playTryAgainTone();
        speakText(labels.wrongSpot(spot.word, findTarget.word), speechLang, speechRate);
      }
    };

    return (
      <div className={`space-y-8 ${fontClass}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
              {labels.world}
              <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
                · {labels.worldMl}
              </span>
            </h1>
            <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
              {curriculum.sectionGuidesMl.world}
            </p>
            <p className="text-xs text-[#546358] mt-1 tabular-nums font-ui">
              {discoveredInScene} / {activeScene.hotspots.length}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl self-start">
            <button
              type="button"
              onClick={() => {
                playTapChime();
                setWorldMode('explore');
                setFindStatus('idle');
              }}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                worldMode === 'explore'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#4B5A4F] hover:text-[#142018]'
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>{labels.exploreMode}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playTapChime();
                setWorldMode('find');
                setFindStatus('idle');
                speakText(labels.findSpoken(findTarget.word), speechLang, speechRate);
              }}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                worldMode === 'find'
                  ? 'bg-white text-[#B45309] shadow-xs'
                  : 'text-[#4B5A4F] hover:text-[#142018]'
              }`}
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>{labels.findMode}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="tablist">
          {curriculum.scenes.map((sc) => {
            const active = sc.id === activeScene.id;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playTapChime();
                  setSceneId(sc.id);
                  setSceneImgFailed(false);
                  setActiveSpot(sc.hotspots[0]);
                  setFindIdx(0);
                  setFindStatus('idle');
                }}
                className={`min-h-[62px] px-4 py-3 text-left rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                    : 'bg-white border-[#E4E7E1] text-[#28352B] hover:border-[#B6C8BA]'
                }`}
              >
                <span className="text-base font-bold block">{sc.title}</span>
                <span className="text-xs font-semibold text-[#1E5631] font-ml block mt-0.5">
                  {sc.titleMl}
                </span>
              </button>
            );
          })}
        </div>

        {worldMode === 'find' && (
          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xl sm:text-2xl font-bold text-[#92400E]">
                {labels.findPrompt(findTarget.word)}
              </p>
              <p className="text-base font-semibold text-[#78350F] font-ml">
                {labels.findPromptMl(findTarget.word, findTarget.wordMl)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  speakText(labels.findSpoken(findTarget.word), speechLang, speechRate)
                }
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>{labels.listen}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapChime();
                  speakMalayalam(
                    labels.findPromptMl(findTarget.word, findTarget.wordMl),
                    speechRate
                  );
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 bg-white hover:bg-[#FEF3C7] border border-[#F3D89A] text-[#78350F] text-xs font-bold font-ml rounded-xl whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                <span>മലയാളത്തിൽ</span>
              </button>

              {findStatus === 'correct' && (
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    const next = (findIdx + 1) % activeScene.hotspots.length;
                    setFindIdx(next);
                    setFindStatus('idle');
                    speakText(
                      labels.findSpoken(activeScene.hotspots[next].word),
                      speechLang,
                      speechRate
                    );
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
                >
                  <span>{labels.next} →</span>
                </button>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-white border border-[#E4E7E1] rounded-3xl p-5 sm:p-7">
          <div className="lg:col-span-8">
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#DCE2DC] bg-[#F2F5F0]">
              {sceneImgFailed ? (
                <div className="aspect-[4/3] flex items-center justify-center p-8 text-[#4B5A4F]">
                  <p className="text-lg font-semibold">{activeScene.title}</p>
                </div>
              ) : (
                <img
                  src={activeScene.image}
                  alt={activeScene.title}
                  referrerPolicy="no-referrer"
                  onError={() => setSceneImgFailed(true)}
                  className="w-full h-auto block select-none"
                />
              )}

              {activeScene.hotspots.map((spot, idx) => {
                const isSelected = activeSpot?.id === spot.id;
                const isDiscovered = discoveredWords.includes(`${activeScene.id}:${spot.id}`);
                const isRightFound =
                  worldMode === 'find' && findStatus === 'correct' && spot.id === findTarget.id;

                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleTapSpot(spot)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={spot.word}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 font-bold text-sm flex items-center justify-center transition-transform duration-150 hover:scale-110 active:scale-95 shadow-md cursor-pointer ${
                      isRightFound
                        ? 'bg-[#15803D] border-white text-white scale-115'
                        : isSelected
                          ? 'bg-[#D97706] border-white text-white scale-110'
                          : isDiscovered
                            ? 'bg-[#15803D]/90 border-white text-white'
                            : 'bg-white/95 border-[#15803D] text-[#14532D]'
                    }`}
                  >
                    <span className="tabular-nums">{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="p-5 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2] space-y-3">
              {worldMode === 'find' && findStatus === 'correct' && activeSpot && (
                <div className="flex items-center gap-2 text-sm font-bold text-[#15803D]">
                  <Star className="w-4 h-4 text-[#D97706] fill-[#F59E0B] shrink-0" />
                  <span>{labels.foundPraise(activeSpot.word)}</span>
                </div>
              )}
              {worldMode === 'find' && findStatus === 'wrong' && activeSpot && (
                <p className="text-sm font-semibold text-[#B45309]">
                  {labels.wrongSpot(activeSpot.word, findTarget.word)}
                </p>
              )}

              {activeSpot && (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-3xl font-bold text-[#142018]">
                        {activeSpot.word}
                      </h2>
                      <p className="text-lg font-bold text-[#15803D] font-ml mt-0.5">
                        {activeSpot.wordMl}
                      </p>
                      {showHelperText && activeSpot.helper && (
                        <p className="text-xs text-[#546358] font-ui mt-0.5">
                          {activeSpot.helper}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          `${activeSpot.word}. ${activeSpot.sentence}`,
                          speechLang,
                          speechRate
                        )
                      }
                      aria-label={`Listen to ${activeSpot.word}`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="pt-3 border-t border-[#E3ECE4] space-y-2">
                    <p className="text-base font-semibold text-[#233228]">
                      {activeSpot.sentence}
                    </p>
                    <p className="text-sm font-semibold text-[#1D4A2C] font-ml leading-relaxed">
                      {activeSpot.sentenceMl}
                    </p>
                    {showHelperText && activeSpot.sentenceHelper && (
                      <p className="text-xs text-[#5E6D62] font-ui">
                        {activeSpot.sentenceHelper}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        playTapChime();
                        speakMalayalam(
                          `${activeSpot.wordMl}. ${activeSpot.sentenceMl}`,
                          speechRate
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#EAF5ED] border border-[#C6E2CE] text-[#14532D] text-xs font-bold font-ml whitespace-nowrap cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 shrink-0" />
                      <span>മലയാളത്തിൽ കേൾക്കാം</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {worldMode === 'explore' && (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#5E6D62]">
                  {labels.sceneWordsHeading}{' '}
                  <span className="font-ml text-[#2E543A]">· ചിത്രത്തിലെ വാക്കുകൾ</span>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {activeScene.hotspots.map((spot, idx) => {
                    const active = activeSpot?.id === spot.id;
                    const discovered = discoveredWords.includes(`${activeScene.id}:${spot.id}`);
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleTapSpot(spot)}
                        className={`min-h-[54px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                            : 'bg-white border-[#E4E7E1] hover:border-[#B6C8BA] text-[#1C241E]'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="text-sm font-bold block truncate">
                            <span className="text-xs text-[#6B7A6F] mr-1 tabular-nums">
                              {idx + 1}.
                            </span>
                            {spot.word}
                          </span>
                          <span className="text-xs font-semibold text-[#1E5631] font-ml block truncate">
                            {spot.wordMl}
                          </span>
                        </div>
                        {discovered && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---------------- SECTION 5: WORD & LETTER GAME ----------------
  return (
    <div className={`space-y-8 ${fontClass}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
            {labels.game}
            <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
              · {labels.gameMl}
            </span>
          </h1>
          <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
            {curriculum.sectionGuidesMl.game}
          </p>
          <p className="text-xs text-[#546358] mt-1 tabular-nums font-ui">
            Stars: <strong className="text-[#B45309]">{stars}</strong>
            <span aria-hidden="true" className="mx-2">·</span>
            Session: <strong className="text-[#15803D]">{sessionScore}</strong>
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl self-start">
          <button
            type="button"
            onClick={() => {
              playTapChime();
              setQuizMode('word');
              setQuizIdx(0);
              setPickedChoice(null);
              setQuizCorrect(false);
            }}
            className={`min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
              quizMode === 'word'
                ? 'bg-white text-[#14532D] shadow-xs'
                : 'text-[#4B5A4F] hover:text-[#142018]'
            }`}
          >
            {labels.wordMode}
          </button>
          <button
            type="button"
            onClick={() => {
              playTapChime();
              setQuizMode('letter');
              setQuizIdx(0);
              setPickedChoice(null);
              setQuizCorrect(false);
            }}
            className={`min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
              quizMode === 'letter'
                ? 'bg-white text-[#14532D] shadow-xs'
                : 'text-[#4B5A4F] hover:text-[#142018]'
            }`}
          >
            {labels.letterMode}
          </button>
        </div>
      </div>

      <div className="bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 pb-6 border-b border-[#ECEFE9]">
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-[#F7FAF7] border border-[#E1EAE2] flex items-center justify-center shrink-0">
            <WordMotifSvg motif={currentQuiz.motif} className="w-24 h-24 sm:w-28 sm:h-28" />
          </div>

          <div className="flex-1 text-center md:text-left space-y-3">
            <p className="text-xs font-semibold text-[#5E6D62] tabular-nums font-ui">
              {(quizIdx % quizPool.length) + 1} / {quizPool.length}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142018] text-balance">
              {currentQuiz.prompt}
            </h2>
            <p className="text-base sm:text-lg font-semibold text-[#1D4A2C] font-ml leading-relaxed">
              {currentQuiz.promptMl}
            </p>
            {showHelperText && currentQuiz.promptHelper && (
              <p className="text-xs text-[#546358] font-ui">{currentQuiz.promptHelper}</p>
            )}

            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <button
                type="button"
                onClick={() => speakText(currentQuiz.spoken, speechLang, speechRate)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white text-base font-bold rounded-2xl whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>{labels.listenQuestion}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapChime();
                  speakMalayalam(currentQuiz.promptMl, speechRate);
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 bg-[#EAF5ED] hover:bg-[#D7EEDF] border border-[#C6E2CE] text-[#14532D] text-sm font-bold font-ml rounded-2xl whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>മലയാളത്തിൽ കേൾക്കാം</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuiz.choices.map((choice) => {
            const isPicked = pickedChoice === choice;
            const isRight = choice === currentQuiz.answer;
            let cls =
              'bg-white border-[#DDE3DC] hover:border-[#15803D] hover:bg-[#F7FAF7] text-[#142018]';
            if (isPicked && isRight) {
              cls = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]';
            } else if (isPicked && !isRight) {
              cls = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
            } else if (quizCorrect && isRight) {
              cls = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]';
            }

            return (
              <button
                key={choice}
                type="button"
                onClick={() => {
                  setPickedChoice(choice);
                  if (choice === currentQuiz.answer) {
                    if (!quizCorrect) {
                      setQuizCorrect(true);
                      setSessionScore((s) => s + 1);
                      onEarnStar();
                    }
                    playSuccessMelody();
                    speakText(`${labels.praiseSpoken} ${choice}`, speechLang, speechRate);
                  } else {
                    playTryAgainTone();
                    speakText(labels.tryAgainSpoken, speechLang, speechRate);
                  }
                }}
                className={`min-h-[84px] px-6 py-5 rounded-2xl border-2 flex items-center justify-between gap-4 transition-all active:scale-[0.98] cursor-pointer ${cls}`}
              >
                <span
                  className={`font-bold ${
                    quizMode === 'letter' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {choice}
                </span>
                {isPicked && isRight && (
                  <CheckCircle2 className="w-7 h-7 text-[#15803D] shrink-0" />
                )}
                {isPicked && !isRight && (
                  <XCircle className="w-7 h-7 text-[#DC2626] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
          <div className="min-h-[48px] flex items-center">
            {pickedChoice && (
              <div
                role="status"
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-base font-bold ${
                  quizCorrect
                    ? 'bg-[#ECFDF3] text-[#14532D] border border-[#BBF7D0]'
                    : 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]'
                }`}
              >
                {quizCorrect ? (
                  <>
                    <Star className="w-5 h-5 text-[#D97706] fill-[#F59E0B] shrink-0" />
                    <span>
                      {labels.starEarned}{' '}
                      <span className="font-ml font-semibold">· {labels.praiseMl}</span>
                    </span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-5 h-5 text-[#D97706] shrink-0" />
                    <span>
                      {labels.tryAgain}{' '}
                      <span className="font-ml font-semibold">· {labels.tryAgainMl}</span>
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              playTapChime();
              setQuizIdx((i) => (i + 1) % quizPool.length);
              setPickedChoice(null);
              setQuizCorrect(false);
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 bg-[#15803D] hover:bg-[#166534] text-white text-base font-bold rounded-2xl whitespace-nowrap cursor-pointer"
          >
            <span>{labels.nextQuestion}</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
