import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/curriculum';
import {
  playSuccessMelody,
  playTapChime,
  playTryAgainTone,
  speakMalayalam,
} from '../utils/audio';
import { WordMotifSvg } from './WordMotifSvg';

interface WordGameProps {
  showEnglishHelper: boolean;
  difficulty: 'beginner' | 'reader';
  speechRate: number;
  stars: number;
  onEarnStar: () => void;
}

export function WordGame({
  showEnglishHelper,
  difficulty,
  speechRate,
  stars,
  onEarnStar,
}: WordGameProps) {
  const [gameMode, setGameMode] = useState<'word' | 'letter'>('word');
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [pickedChoice, setPickedChoice] = useState<string | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean>(false);
  const [sessionScore, setSessionScore] = useState<number>(0);

  const pool = useMemo(() => {
    const modeItems = QUIZ_QUESTIONS.filter((q) => q.mode === gameMode);
    if (difficulty === 'beginner') {
      const easy = modeItems.filter((q) => q.difficulty === 'beginner');
      return easy.length > 0 ? easy : modeItems;
    }
    return modeItems;
  }, [gameMode, difficulty]);

  const currentQ = pool[questionIndex % pool.length];

  const handleChangeMode = (next: 'word' | 'letter') => {
    playTapChime();
    setGameMode(next);
    setQuestionIndex(0);
    setPickedChoice(null);
    setAnsweredCorrectly(false);
  };

  const handleSpeakPrompt = () => {
    speakMalayalam(currentQ.spokenMl, speechRate);
  };

  const handleChoose = (choice: string) => {
    setPickedChoice(choice);
    if (choice === currentQ.answer) {
      if (!answeredCorrectly) {
        setAnsweredCorrectly(true);
        setSessionScore((s) => s + 1);
        onEarnStar();
      }
      playSuccessMelody();
      speakMalayalam(`മികച്ചത്! ${choice}`, speechRate);
    } else {
      playTryAgainTone();
      speakMalayalam('ഒന്നുകൂടി ശ്രമിക്കാം', speechRate);
    }
  };

  const handleNext = () => {
    playTapChime();
    setQuestionIndex((idx) => (idx + 1) % pool.length);
    setPickedChoice(null);
    setAnsweredCorrectly(false);
  };

  return (
    <div className="space-y-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
            കളിക്കാം
          </h1>
          <p className="text-sm text-[#546358] mt-0.5 tabular-nums">
            ആകെ നക്ഷത്രങ്ങൾ: <strong className="text-[#B45309]">{stars}</strong>
            <span aria-hidden="true" className="mx-2">·</span>
            ഈ കളിയിൽ: <strong className="text-[#15803D]">{sessionScore}</strong>
            {showEnglishHelper && ` · ${difficulty === 'beginner' ? 'Beginner' : 'All Levels'}`}
          </p>
        </div>

        {/* Game Mode Segmented Control */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl self-start">
          <button
            type="button"
            onClick={() => handleChangeMode('word')}
            className={`min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
              gameMode === 'word'
                ? 'bg-white text-[#14532D] shadow-xs'
                : 'text-[#4B5A4F] hover:text-[#142018]'
            }`}
          >
            വാക്ക് കണ്ടെത്താം
          </button>
          <button
            type="button"
            onClick={() => handleChangeMode('letter')}
            className={`min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
              gameMode === 'letter'
                ? 'bg-white text-[#14532D] shadow-xs'
                : 'text-[#4B5A4F] hover:text-[#142018]'
            }`}
          >
            ആദ്യ അക്ഷരം ഏത്?
          </button>
        </div>
      </div>

      {/* Main Game Stage */}
      <div className="bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-10 space-y-8">
        {/* Prompt Row with Visual Clue */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 pb-6 border-b border-[#ECEFE9]">
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-[#F7FAF7] border border-[#E1EAE2] flex items-center justify-center shrink-0">
            <WordMotifSvg motif={currentQ.motif} className="w-24 h-24 sm:w-28 sm:h-28" />
          </div>

          <div className="flex-1 text-center md:text-left space-y-3">
            <p className="text-xs font-semibold text-[#5E6D62] tabular-nums">
              ചോദ്യം {(questionIndex % pool.length) + 1} / {pool.length}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142018] text-balance">
              {currentQ.promptMl}
            </h2>
            {showEnglishHelper && (
              <p className="text-sm text-[#546358] font-ui">{currentQ.promptEn}</p>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={handleSpeakPrompt}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.98] text-white text-base font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>ചോദ്യം കേൾക്കാം</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Big Tactile Answer Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQ.choices.map((choice) => {
            const isPicked = pickedChoice === choice;
            const isRight = choice === currentQ.answer;
            let btnStyle =
              'bg-white border-[#DDE3DC] hover:border-[#15803D] hover:bg-[#F7FAF7] text-[#142018]';

            if (isPicked && isRight) {
              btnStyle = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]';
            } else if (isPicked && !isRight) {
              btnStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
            } else if (answeredCorrectly && isRight) {
              btnStyle = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]';
            }

            return (
              <button
                key={choice}
                type="button"
                onClick={() => handleChoose(choice)}
                className={`min-h-[84px] px-6 py-5 rounded-2xl border-2 flex items-center justify-between gap-4 transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${btnStyle}`}
              >
                <span
                  className={`font-bold ${
                    gameMode === 'letter' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'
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

        {/* Feedback & Next Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
          <div className="min-h-[48px] flex items-center">
            {pickedChoice && (
              <div
                role="status"
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-base font-bold ${
                  answeredCorrectly
                    ? 'bg-[#ECFDF3] text-[#14532D] border border-[#BBF7D0]'
                    : 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]'
                }`}
              >
                {answeredCorrectly ? (
                  <>
                    <Star className="w-5 h-5 text-[#D97706] fill-[#F59E0B] shrink-0" />
                    <span>മിടുക്കൻ / മിടുക്കി! ഒരു നക്ഷത്രം കിട്ടി!</span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-5 h-5 text-[#D97706] shrink-0" />
                    <span>ഒന്നുകൂടി ശ്രമിക്കാം!</span>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-base font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer"
          >
            <span>അടുത്ത ചോദ്യം</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
