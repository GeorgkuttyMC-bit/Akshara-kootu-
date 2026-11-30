import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  RotateCcw,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { STORIES, type StoryItem, type WordToken } from '../data/curriculum';
import {
  playSuccessMelody,
  playTapChime,
  playTryAgainTone,
  speakMalayalam,
  stopSpeaking,
  toggleRainAmbience,
} from '../utils/audio';
import { StorybookIllustration } from './StorybookIllustration';

interface StoryReaderProps {
  showEnglishHelper: boolean;
  speechRate: number;
  completedStories: string[];
  onCompleteStory: (storyId: string) => void;
}

export function StoryReader({
  showEnglishHelper,
  speechRate,
  completedStories,
  onCompleteStory,
}: StoryReaderProps) {
  const [selectedStoryId, setSelectedStoryId] = useState<string>(STORIES[0].id);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [selectedWord, setSelectedWord] = useState<WordToken | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [rainOn, setRainOn] = useState<boolean>(false);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState<boolean>(false);

  const story: StoryItem = STORIES.find((s) => s.id === selectedStoryId) || STORIES[0];
  const totalSteps = story.pages.length + 1; // pages + final comprehension question
  const isQuestionStep = pageIndex === story.pages.length;
  const currentPage = !isQuestionStep ? story.pages[pageIndex] : null;

  useEffect(() => {
    return () => {
      stopSpeaking();
      toggleRainAmbience(false);
    };
  }, []);

  useEffect(() => {
    if (!story.hasRainAudio && rainOn) {
      toggleRainAmbience(false);
      setRainOn(false);
    }
  }, [story.hasRainAudio, rainOn]);

  const handleSelectStory = (id: string) => {
    playTapChime();
    stopSpeaking();
    setIsSpeaking(false);
    setSelectedStoryId(id);
    setPageIndex(0);
    setSelectedWord(null);
    setQuizAnswer(null);
    setQuizCorrect(false);
  };

  const handleReadPage = () => {
    if (!currentPage) {
      speakMalayalam(
        story.question.spokenMl,
        speechRate,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
      return;
    }
    const text = currentPage.lines.map((l) => l.ml).join(' ');
    speakMalayalam(
      text,
      speechRate,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleTapWord = (token: WordToken) => {
    playTapChime();
    setSelectedWord(token);
    speakMalayalam(
      token.ml,
      speechRate,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handlePrev = () => {
    if (pageIndex <= 0) return;
    playTapChime();
    stopSpeaking();
    setIsSpeaking(false);
    setSelectedWord(null);
    setPageIndex((p) => p - 1);
  };

  const handleNext = () => {
    if (pageIndex >= totalSteps - 1) return;
    playTapChime();
    stopSpeaking();
    setIsSpeaking(false);
    setSelectedWord(null);
    setPageIndex((p) => p + 1);
  };

  const handleToggleRain = () => {
    const next = !rainOn;
    setRainOn(next);
    toggleRainAmbience(next);
  };

  const handleAnswerQuiz = (optionMl: string) => {
    setQuizAnswer(optionMl);
    if (optionMl === story.question.answer) {
      setQuizCorrect(true);
      playSuccessMelody();
      onCompleteStory(story.id);
      speakMalayalam('മിടുക്കൻ! ശരിയുത്തരം!', speechRate);
    } else {
      setQuizCorrect(false);
      playTryAgainTone();
      speakMalayalam('ഒന്നുകൂടി ശ്രമിക്കാം', speechRate);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Title & Story Switcher */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
            കഥകളും പാട്ടുകളും
          </h1>
          <p className="text-sm text-[#546358] font-ui tabular-nums">
            {completedStories.length} / {STORIES.length} കഥകൾ പൂർത്തിയാക്കി
          </p>
        </div>

        {/* Interactive Story Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Choose a Class 1 story">
          {STORIES.map((item) => {
            const active = item.id === story.id;
            const done = completedStories.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectStory(item.id)}
                className={`min-h-[60px] px-4 py-3 text-left rounded-2xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                  active
                    ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                    : 'bg-white border-[#E4E7E1] text-[#28352B] hover:border-[#B6C8BA]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold truncate">{item.titleMl}</span>
                  {done && <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" aria-label="Completed" />}
                </div>
                <p className="text-xs text-[#5A685E] mt-0.5 truncate font-ui">
                  {showEnglishHelper ? item.titleEn : item.unitLabel}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Storybook Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E4E7E1] rounded-3xl p-5 sm:p-8">
        {/* Left Zone: Illustration */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <StorybookIllustration
            src={story.image}
            alt={story.imageAlt}
            title={story.titleMl}
            aspectClass="aspect-[4/3]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div>
              <p className="text-xs text-[#5E6D62] font-ui">{story.unitLabel}</p>
              <h2 className="text-xl font-bold text-[#142018]">
                {story.titleMl}
                {showEnglishHelper && (
                  <span className="ml-2 text-sm font-normal text-[#5E6D62] font-ui">
                    · {story.titleEn}
                  </span>
                )}
              </h2>
            </div>

            {story.hasRainAudio && (
              <button
                type="button"
                onClick={handleToggleRain}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                  rainOn
                    ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1]'
                    : 'bg-[#F6F8F6] border-[#DCE2DC] text-[#3B4A3F] hover:bg-[#EDF1EE]'
                }`}
              >
                <CloudRain className="w-4 h-4 shrink-0" />
                <span>{rainOn ? 'മഴ നിർത്താം' : 'മഴയുടെ ശബ്ദം'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Zone: Reading Page or Comprehension Question */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          {/* Progress header */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#ECEFE9]">
            <span className="text-sm font-semibold text-[#4B5A4F] tabular-nums">
              {isQuestionStep
                ? 'കഥയിലെ ചോദ്യം'
                : `പേജ് ${pageIndex + 1} / ${story.pages.length}`}
            </span>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: totalSteps }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playTapChime();
                    setSelectedWord(null);
                    setPageIndex(idx);
                  }}
                  aria-label={`Go to step ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === pageIndex
                      ? 'w-7 bg-[#15803D]'
                      : idx < pageIndex
                        ? 'w-2.5 bg-[#86EFAC]'
                        : 'w-2.5 bg-[#DFE4DF]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Reading lines OR Question */}
          {!isQuestionStep && currentPage ? (
            <div className="space-y-5 flex-1 flex flex-col justify-center">
              {currentPage.lines.map((line, lineIdx) => (
                <div
                  key={lineIdx}
                  className="bg-[#F7F9F6] border border-[#E5EAE4] rounded-2xl p-5 space-y-3"
                >
                  {/* Individual tappable Malayalam words */}
                  <div className="flex flex-wrap items-center gap-2">
                    {line.words.map((token, wIdx) => {
                      const isPicked = selectedWord?.ml === token.ml;
                      return (
                        <button
                          key={`${lineIdx}-${wIdx}`}
                          type="button"
                          onClick={() => handleTapWord(token)}
                          className={`px-3 py-1.5 rounded-xl text-2xl sm:text-[1.75rem] font-bold leading-snug transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                            isPicked
                              ? 'bg-[#DCFCE7] text-[#14532D]'
                              : 'bg-white text-[#142018] hover:bg-[#EEF6F0] border border-[#E6EBE5]'
                          }`}
                        >
                          {token.ml}
                        </button>
                      );
                    })}
                  </div>

                  {showEnglishHelper && (
                    <div className="pt-1 text-sm text-[#546358] font-ui space-y-0.5">
                      <p className="font-semibold text-[#3C4A40]">{line.tr}</p>
                      <p>{line.en}</p>
                    </div>
                  )}
                </div>
              ))}

              {/* Active tapped word spotlight */}
              <div className="min-h-[56px] flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#FAFAF7] border border-[#E8ECE7]">
                {selectedWord ? (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="text-lg font-bold text-[#15803D]">{selectedWord.ml}</span>
                      {showEnglishHelper && (
                        <span className="text-sm text-[#546358] font-ui">
                          {selectedWord.tr} · {selectedWord.en}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTapWord(selectedWord)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-[#0369A1] bg-[#E0F2FE] hover:bg-[#BAE6FD] rounded-xl whitespace-nowrap cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>വീണ്ടും</span>
                    </button>
                  </>
                ) : (
                  <p className="text-sm text-[#5C6B60]">
                    ഏതെങ്കിലും വാക്കിൽ തൊട്ടാൽ അത് കേൾക്കാം.
                    {showEnglishHelper && (
                      <span className="ml-1 font-ui text-[#6F7E73]">
                        (Tap any Malayalam word to hear it.)
                      </span>
                    )}
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* Final Comprehension Question */
            <div className="space-y-5 flex-1 flex flex-col justify-center">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#142018] leading-snug">
                  {story.question.promptMl}
                </h3>
                {showEnglishHelper && (
                  <p className="text-sm text-[#546358] font-ui">
                    {story.question.promptTr} · {story.question.promptEn}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {story.question.options.map((opt) => {
                  const isSelected = quizAnswer === opt.ml;
                  const isCorrectOpt = opt.ml === story.question.answer;
                  let stateStyle =
                    'bg-white border-[#DDE3DC] hover:border-[#15803D] text-[#142018]';
                  if (isSelected && isCorrectOpt) {
                    stateStyle = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]';
                  } else if (isSelected && !isCorrectOpt) {
                    stateStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                  }

                  return (
                    <button
                      key={opt.ml}
                      type="button"
                      onClick={() => handleAnswerQuiz(opt.ml)}
                      className={`min-h-[64px] px-5 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all active:scale-[0.99] cursor-pointer ${stateStyle}`}
                    >
                      <div>
                        <span className="text-xl font-bold block">{opt.ml}</span>
                        {showEnglishHelper && (
                          <span className="text-xs text-[#546358] font-ui">
                            {opt.tr} · {opt.en}
                          </span>
                        )}
                      </div>
                      {isSelected && isCorrectOpt && (
                        <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0" />
                      )}
                      {isSelected && !isCorrectOpt && (
                        <XCircle className="w-6 h-6 text-[#DC2626] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {quizAnswer && (
                <div
                  role="status"
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-bold ${
                    quizCorrect
                      ? 'bg-[#ECFDF3] text-[#14532D] border border-[#BBF7D0]'
                      : 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]'
                  }`}
                >
                  {quizCorrect ? (
                    <>
                      <Star className="w-5 h-5 text-[#D97706] fill-[#F59E0B] shrink-0" />
                      <span>മിടുക്കൻ / മിടുക്കി! ശരിയുത്തരം!</span>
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
          )}

          {/* Bottom Controls: Listen + Prev / Next */}
          <div className="pt-4 border-t border-[#ECEFE9] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReadPage}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.98] text-white text-base font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            >
              <Volume2 className="w-5 h-5 shrink-0" />
              <span>{isSpeaking ? 'വായിക്കുന്നു...' : 'കേൾക്കാം'}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={pageIndex === 0}
                className="inline-flex items-center justify-center gap-1.5 min-h-[50px] px-4 py-3 rounded-2xl border border-[#DCE2DC] bg-white hover:bg-[#F3F6F3] disabled:opacity-40 disabled:cursor-not-allowed text-[#1C241E] text-base font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 shrink-0" />
                <span>പിന്നോട്ട്</span>
              </button>

              {!isQuestionStep ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[50px] px-5 py-3 rounded-2xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-base font-bold transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>{pageIndex === story.pages.length - 1 ? 'ചോദ്യം' : 'അടുത്തത്'}</span>
                  <ChevronRight className="w-5 h-5 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (STORIES.findIndex((s) => s.id === story.id) + 1) % STORIES.length;
                    handleSelectStory(STORIES[nextIdx].id);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[50px] px-5 py-3 rounded-2xl bg-[#D97706] hover:bg-[#B45309] active:scale-[0.98] text-white text-base font-bold transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>അടുത്ത കഥ</span>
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
