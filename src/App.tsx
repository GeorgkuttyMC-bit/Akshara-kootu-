import { useEffect, useState } from 'react';
import { Cast, Minimize2, Tv } from 'lucide-react';
import { Header, type ActiveTab, type SubjectId } from './components/Header';
import { HomeHub } from './components/HomeHub';
import { StoryReader } from './components/StoryReader';
import { LetterExplorer } from './components/LetterExplorer';
import { MyWorldExplorer } from './components/MyWorldExplorer';
import { WordGame } from './components/WordGame';
import { LanguageTutorial, type LanguageSection } from './components/LanguageTutorial';
import { MathsTutorial, type MathsSection } from './components/MathsTutorial';
import { ParentModal } from './components/ParentModal';
import { CastModal } from './components/CastModal';
import { ENGLISH_CURRICULUM, HINDI_CURRICULUM } from './data/subjects';
import { playTapChime, stopSpeaking, toggleRainAmbience } from './utils/audio';
import {
  enterFullscreen,
  exitFullscreen,
  isInitialTvMode,
  type PresentationConnectionLike,
} from './utils/cast';

interface SavedProgress {
  showEnglishHelper: boolean;
  difficulty: 'beginner' | 'reader';
  speechRate: number;
  completedStories: string[];
  practicedLetters: string[];
  practicedNumbers: number[];
  discoveredWords: string[];
  stars: number;
}

const STORAGE_KEY = 'aksharakoodu_class1_v1';

const DEFAULT_PROGRESS: SavedProgress = {
  showEnglishHelper: true,
  difficulty: 'beginner',
  speechRate: 0.82,
  completedStories: [],
  practicedLetters: [],
  practicedNumbers: [],
  discoveredWords: [],
  stars: 0,
};

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedStories: Array.isArray(parsed.completedStories)
        ? parsed.completedStories
        : [],
      practicedLetters: Array.isArray(parsed.practicedLetters)
        ? parsed.practicedLetters
        : [],
      practicedNumbers: Array.isArray(parsed.practicedNumbers)
        ? parsed.practicedNumbers
        : [],
      discoveredWords: Array.isArray(parsed.discoveredWords)
        ? parsed.discoveredWords
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

const MALAYALAM_ACTIVITIES: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'ഹോം' },
  { id: 'stories', label: 'കഥകൾ' },
  { id: 'letters', label: 'അക്ഷരങ്ങൾ' },
  { id: 'world', label: 'എന്റെ ലോകം' },
  { id: 'game', label: 'കളിക്കാം' },
];

const ENGLISH_ACTIVITIES: { id: LanguageSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'stories', label: 'Stories' },
  { id: 'letters', label: 'Phonics & Letters' },
  { id: 'world', label: 'Picture World' },
  { id: 'game', label: 'Word Game' },
];

const HINDI_ACTIVITIES: { id: LanguageSection; label: string }[] = [
  { id: 'home', label: 'होम' },
  { id: 'stories', label: 'कहानियाँ' },
  { id: 'letters', label: 'वर्णमाला' },
  { id: 'world', label: 'मेरा संसार' },
  { id: 'game', label: 'खेलें' },
];

const MATHS_ACTIVITIES: { id: MathsSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'numbers', label: 'Count & Trace 1–20' },
  { id: 'sandbox', label: 'Add & Subtract' },
  { id: 'shapes', label: 'Shapes & Patterns' },
  { id: 'quiz', label: 'Maths Quiz' },
];

export default function App() {
  const [activeSubject, setActiveSubject] = useState<SubjectId>('malayalam');
  const [mlTab, setMlTab] = useState<ActiveTab>('home');
  const [enTab, setEnTab] = useState<LanguageSection>('home');
  const [hiTab, setHiTab] = useState<LanguageSection>('home');
  const [mathTab, setMathTab] = useState<MathsSection>('home');

  const [parentModalOpen, setParentModalOpen] = useState<boolean>(false);
  const [castModalOpen, setCastModalOpen] = useState<boolean>(false);
  const [tvMode, setTvMode] = useState<boolean>(() => isInitialTvMode());
  const [castConnection, setCastConnection] =
    useState<PresentationConnectionLike | null>(null);
  const [state, setState] = useState<SavedProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota failures
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (tvMode) {
      root.classList.add('tv-mode');
    } else {
      root.classList.remove('tv-mode');
    }
    return () => {
      root.classList.remove('tv-mode');
    };
  }, [tvMode]);

  useEffect(() => {
    if (!castConnection) return;
    const handleDisconnect = () => setCastConnection(null);
    castConnection.addEventListener('close', handleDisconnect);
    castConnection.addEventListener('terminate', handleDisconnect);
    return () => {
      castConnection.removeEventListener('close', handleDisconnect);
      castConnection.removeEventListener('terminate', handleDisconnect);
    };
  }, [castConnection]);

  useEffect(() => {
    if (!tvMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !castModalOpen && !parentModalOpen) {
        setTvMode(false);
        exitFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tvMode, castModalOpen, parentModalOpen]);

  const handleToggleTvMode = async (enable: boolean) => {
    setTvMode(enable);
    if (enable) {
      await enterFullscreen();
    } else {
      await exitFullscreen();
    }
  };

  const resetAudioAndScroll = () => {
    stopSpeaking();
    toggleRainAmbience(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (subject: SubjectId) => {
    playTapChime();
    resetAudioAndScroll();
    setActiveSubject(subject);
  };

  const handleGoHome = () => {
    playTapChime();
    resetAudioAndScroll();
    if (activeSubject === 'malayalam') setMlTab('home');
    else if (activeSubject === 'english') setEnTab('home');
    else if (activeSubject === 'hindi') setHiTab('home');
    else setMathTab('home');
  };

  const handleCompleteStory = (storyId: string) => {
    setState((prev) => {
      const already = prev.completedStories.includes(storyId);
      return {
        ...prev,
        completedStories: already
          ? prev.completedStories
          : [...prev.completedStories, storyId],
        stars: already ? prev.stars : prev.stars + 2,
      };
    });
  };

  const handleMarkLetterPracticed = (charKey: string) => {
    setState((prev) => {
      const already = prev.practicedLetters.includes(charKey);
      return {
        ...prev,
        practicedLetters: already
          ? prev.practicedLetters
          : [...prev.practicedLetters, charKey],
        stars: already ? prev.stars : prev.stars + 1,
      };
    });
  };

  const handleMarkNumberPracticed = (num: number) => {
    setState((prev) => {
      const already = prev.practicedNumbers.includes(num);
      return {
        ...prev,
        practicedNumbers: already
          ? prev.practicedNumbers
          : [...prev.practicedNumbers, num],
        stars: already ? prev.stars : prev.stars + 1,
      };
    });
  };

  const handleDiscoverWord = (wordKey: string) => {
    setState((prev) => {
      if (prev.discoveredWords.includes(wordKey)) return prev;
      return {
        ...prev,
        discoveredWords: [...prev.discoveredWords, wordKey],
      };
    });
  };

  const handleEarnStar = () => {
    setState((prev) => ({ ...prev, stars: prev.stars + 1 }));
  };

  const handleResetProgress = () => {
    setState((prev) => ({
      ...prev,
      completedStories: [],
      practicedLetters: [],
      practicedNumbers: [],
      discoveredWords: [],
      stars: 0,
    }));
  };

  const isCastingOrTv = Boolean(castConnection) || tvMode;

  // Malayalam-only completed count for Malayalam hub & StoryReader
  const mlCompletedStories = state.completedStories.filter(
    (id) => !id.startsWith('en-') && !id.startsWith('hi-')
  );
  const mlPracticedLetters = state.practicedLetters.filter(
    (k) => !k.includes(':')
  );
  const mlDiscoveredWords = state.discoveredWords.filter(
    (k) => !k.startsWith('en-') && !k.startsWith('hi-')
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#1C241E]">
      <Header
        activeSubject={activeSubject}
        onSelectSubject={handleSelectSubject}
        onGoHome={handleGoHome}
        onOpenParentCorner={() => setParentModalOpen(true)}
      />

      {/* Slim active Smart TV / Cast control bar when TV Mode or Wireless Cast is active */}
      {isCastingOrTv && (
        <div className="bg-[#EAF5ED] border-b border-[#CBE4D1] px-4 sm:px-6 py-2">
          <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2 text-[#14532D] font-semibold">
              <Tv className="w-4 h-4 shrink-0" />
              <span>
                {castConnection
                  ? 'സ്മാർട്ട് ടിവിയിലേക്ക് കാസ്റ്റ് ചെയ്യുന്നു · Casting to Smart TV'
                  : 'ടിവി ബിഗ്-സ്ക്രീൻ മോഡ് · TV Big-Screen Mode'}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCastModalOpen(true)}
                className="px-3 py-1 text-xs font-semibold text-[#14532D] bg-white border border-[#BFE0C7] rounded-lg hover:bg-[#F5FAF6] transition-colors whitespace-nowrap cursor-pointer"
              >
                Cast Settings
              </button>
              {tvMode && (
                <button
                  type="button"
                  onClick={() => handleToggleTvMode(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Exit TV Mode</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <main
        className={`flex-1 w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 ${
          tvMode ? 'max-w-[1380px]' : 'max-w-[1200px]'
        }`}
      >
        {/* Clean Subject Activity Bar (Workspace Toolbar below header) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Subject lessons"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl"
          >
            {activeSubject === 'malayalam' &&
              MALAYALAM_ACTIVITIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={mlTab === item.id}
                  onClick={() => {
                    playTapChime();
                    resetAudioAndScroll();
                    setMlTab(item.id);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    mlTab === item.id
                      ? 'bg-white text-[#14532D] shadow-xs'
                      : 'text-[#4B5A4F] hover:text-[#142018]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

            {activeSubject === 'english' &&
              ENGLISH_ACTIVITIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={enTab === item.id}
                  onClick={() => {
                    playTapChime();
                    resetAudioAndScroll();
                    setEnTab(item.id);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 text-sm font-semibold font-ui rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    enTab === item.id
                      ? 'bg-white text-[#14532D] shadow-xs'
                      : 'text-[#4B5A4F] hover:text-[#142018]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

            {activeSubject === 'hindi' &&
              HINDI_ACTIVITIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={hiTab === item.id}
                  onClick={() => {
                    playTapChime();
                    resetAudioAndScroll();
                    setHiTab(item.id);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 text-sm font-semibold font-hi rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    hiTab === item.id
                      ? 'bg-white text-[#14532D] shadow-xs'
                      : 'text-[#4B5A4F] hover:text-[#142018]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

            {activeSubject === 'maths' &&
              MATHS_ACTIVITIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={mathTab === item.id}
                  onClick={() => {
                    playTapChime();
                    resetAudioAndScroll();
                    setMathTab(item.id);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 text-sm font-semibold font-ui rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    mathTab === item.id
                      ? 'bg-white text-[#14532D] shadow-xs'
                      : 'text-[#4B5A4F] hover:text-[#142018]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
          </div>

          <button
            type="button"
            onClick={() => {
              playTapChime();
              setCastModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 text-xs font-semibold font-ui text-[#28352B] bg-white hover:bg-[#F2F5F2] border border-[#DCE2DC] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            <Cast className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
            <span>{isCastingOrTv ? 'TV Active' : 'Cast to TV'}</span>
          </button>
        </div>

        {/* SUBJECT 1: MALAYALAM */}
        {activeSubject === 'malayalam' && (
          <>
            {mlTab === 'home' && (
              <HomeHub
                showEnglishHelper={state.showEnglishHelper}
                speechRate={state.speechRate}
                completedStories={mlCompletedStories}
                practicedLetters={mlPracticedLetters}
                discoveredWordsCount={mlDiscoveredWords.length}
                stars={state.stars}
                isCasting={isCastingOrTv}
                onNavigate={(tab) => {
                  resetAudioAndScroll();
                  setMlTab(tab);
                }}
                onOpenCast={() => setCastModalOpen(true)}
              />
            )}
            {mlTab === 'stories' && (
              <StoryReader
                showEnglishHelper={state.showEnglishHelper}
                speechRate={state.speechRate}
                completedStories={mlCompletedStories}
                onCompleteStory={handleCompleteStory}
              />
            )}
            {mlTab === 'letters' && (
              <LetterExplorer
                showEnglishHelper={state.showEnglishHelper}
                speechRate={state.speechRate}
                practicedLetters={mlPracticedLetters}
                onMarkPracticed={handleMarkLetterPracticed}
              />
            )}
            {mlTab === 'world' && (
              <MyWorldExplorer
                showEnglishHelper={state.showEnglishHelper}
                speechRate={state.speechRate}
                discoveredWords={mlDiscoveredWords}
                onDiscoverWord={handleDiscoverWord}
                onEarnStar={handleEarnStar}
              />
            )}
            {mlTab === 'game' && (
              <WordGame
                showEnglishHelper={state.showEnglishHelper}
                difficulty={state.difficulty}
                speechRate={state.speechRate}
                stars={state.stars}
                onEarnStar={handleEarnStar}
              />
            )}
          </>
        )}

        {/* SUBJECT 2: ENGLISH */}
        {activeSubject === 'english' && (
          <LanguageTutorial
            curriculum={ENGLISH_CURRICULUM}
            section={enTab}
            onChangeSection={(sec) => {
              resetAudioAndScroll();
              setEnTab(sec);
            }}
            showEnglishHelper={state.showEnglishHelper}
            difficulty={state.difficulty}
            speechRate={state.speechRate}
            isCasting={isCastingOrTv}
            completedStories={state.completedStories}
            practicedLetters={state.practicedLetters}
            discoveredWords={state.discoveredWords}
            stars={state.stars}
            onCompleteStory={handleCompleteStory}
            onMarkLetterPracticed={handleMarkLetterPracticed}
            onDiscoverWord={handleDiscoverWord}
            onEarnStar={handleEarnStar}
            onOpenCast={() => setCastModalOpen(true)}
          />
        )}

        {/* SUBJECT 3: HINDI */}
        {activeSubject === 'hindi' && (
          <LanguageTutorial
            curriculum={HINDI_CURRICULUM}
            section={hiTab}
            onChangeSection={(sec) => {
              resetAudioAndScroll();
              setHiTab(sec);
            }}
            showEnglishHelper={state.showEnglishHelper}
            difficulty={state.difficulty}
            speechRate={state.speechRate}
            isCasting={isCastingOrTv}
            completedStories={state.completedStories}
            practicedLetters={state.practicedLetters}
            discoveredWords={state.discoveredWords}
            stars={state.stars}
            onCompleteStory={handleCompleteStory}
            onMarkLetterPracticed={handleMarkLetterPracticed}
            onDiscoverWord={handleDiscoverWord}
            onEarnStar={handleEarnStar}
            onOpenCast={() => setCastModalOpen(true)}
          />
        )}

        {/* SUBJECT 4: MATHS */}
        {activeSubject === 'maths' && (
          <MathsTutorial
            section={mathTab}
            onChangeSection={(sec) => {
              resetAudioAndScroll();
              setMathTab(sec);
            }}
            difficulty={state.difficulty}
            speechRate={state.speechRate}
            isCasting={isCastingOrTv}
            practicedNumbers={state.practicedNumbers}
            stars={state.stars}
            onMarkNumberPracticed={handleMarkNumberPracticed}
            onEarnStar={handleEarnStar}
            onOpenCast={() => setCastModalOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-[#E6EAE4] py-6 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5E6D62] font-ui">
          <p>
            അക്ഷരക്കൂട് · Samagra KITE Kerala (SCERT Class 1: കേരളപാഠാവലി · Honeybees · ഗണിതം) &amp; Class 1 Hindi
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleGoHome}
              className="hover:text-[#142018] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setCastModalOpen(true)}
              className="inline-flex items-center gap-1 hover:text-[#15803D] font-semibold transition-colors cursor-pointer"
            >
              <Cast className="w-3.5 h-3.5" />
              <span>Cast to TV</span>
            </button>
            <button
              type="button"
              onClick={() => setParentModalOpen(true)}
              className="hover:text-[#142018] transition-colors cursor-pointer"
            >
              Grown-Ups
            </button>
          </div>
        </div>
      </footer>

      <ParentModal
        isOpen={parentModalOpen}
        onClose={() => setParentModalOpen(false)}
        showEnglishHelper={state.showEnglishHelper}
        onToggleEnglishHelper={() =>
          setState((prev) => ({
            ...prev,
            showEnglishHelper: !prev.showEnglishHelper,
          }))
        }
        difficulty={state.difficulty}
        onChangeDifficulty={(difficulty) =>
          setState((prev) => ({ ...prev, difficulty }))
        }
        speechRate={state.speechRate}
        onChangeSpeechRate={(speechRate) =>
          setState((prev) => ({ ...prev, speechRate }))
        }
        completedStories={state.completedStories}
        practicedLetters={state.practicedLetters}
        practicedNumbers={state.practicedNumbers}
        discoveredWords={state.discoveredWords}
        stars={state.stars}
        onResetProgress={handleResetProgress}
        onOpenCastModal={() => setCastModalOpen(true)}
      />

      <CastModal
        isOpen={castModalOpen}
        onClose={() => setCastModalOpen(false)}
        tvMode={tvMode}
        onToggleTvMode={handleToggleTvMode}
        activeConnection={castConnection}
        onConnectionChange={setCastConnection}
      />
    </div>
  );
}
