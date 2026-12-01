import { useEffect, useState } from 'react';
import { Cast, Minimize2, Tv } from 'lucide-react';
import { Header, type ActiveTab } from './components/Header';
import { HomeHub } from './components/HomeHub';
import { StoryReader } from './components/StoryReader';
import { LetterExplorer } from './components/LetterExplorer';
import { MyWorldExplorer } from './components/MyWorldExplorer';
import { WordGame } from './components/WordGame';
import { ParentModal } from './components/ParentModal';
import { CastModal } from './components/CastModal';
import { stopSpeaking, toggleRainAmbience } from './utils/audio';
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
      discoveredWords: Array.isArray(parsed.discoveredWords)
        ? parsed.discoveredWords
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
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

  // Apply living-room TV mode class to root HTML element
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

  // Monitor active cast connection lifecycle
  useEffect(() => {
    if (!castConnection) return;
    const handleDisconnect = () => {
      setCastConnection(null);
    };
    castConnection.addEventListener('close', handleDisconnect);
    castConnection.addEventListener('terminate', handleDisconnect);
    return () => {
      castConnection.removeEventListener('close', handleDisconnect);
      castConnection.removeEventListener('terminate', handleDisconnect);
    };
  }, [castConnection]);

  // Allow Escape key / TV remote back key to exit TV mode when no modal is open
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

  const handleNavigate = (tab: ActiveTab) => {
    stopSpeaking();
    toggleRainAmbience(false);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleMarkLetterPracticed = (char: string) => {
    setState((prev) => {
      const already = prev.practicedLetters.includes(char);
      return {
        ...prev,
        practicedLetters: already
          ? prev.practicedLetters
          : [...prev.practicedLetters, char],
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
      discoveredWords: [],
      stars: 0,
    }));
  };

  const isCastingOrTv = Boolean(castConnection) || tvMode;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#1C241E]">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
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
                  <span>പുറത്തുകടക്കാം</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <main
        className={`flex-1 w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 ${
          tvMode ? 'max-w-[1380px]' : 'max-w-[1200px]'
        }`}
      >
        {activeTab === 'home' && (
          <HomeHub
            showEnglishHelper={state.showEnglishHelper}
            speechRate={state.speechRate}
            completedStories={state.completedStories}
            practicedLetters={state.practicedLetters}
            discoveredWordsCount={state.discoveredWords.length}
            stars={state.stars}
            isCasting={isCastingOrTv}
            onNavigate={handleNavigate}
            onOpenCast={() => setCastModalOpen(true)}
          />
        )}

        {activeTab === 'stories' && (
          <StoryReader
            showEnglishHelper={state.showEnglishHelper}
            speechRate={state.speechRate}
            completedStories={state.completedStories}
            onCompleteStory={handleCompleteStory}
          />
        )}

        {activeTab === 'letters' && (
          <LetterExplorer
            showEnglishHelper={state.showEnglishHelper}
            speechRate={state.speechRate}
            practicedLetters={state.practicedLetters}
            onMarkPracticed={handleMarkLetterPracticed}
          />
        )}

        {activeTab === 'world' && (
          <MyWorldExplorer
            showEnglishHelper={state.showEnglishHelper}
            speechRate={state.speechRate}
            discoveredWords={state.discoveredWords}
            onDiscoverWord={handleDiscoverWord}
            onEarnStar={handleEarnStar}
          />
        )}

        {activeTab === 'game' && (
          <WordGame
            showEnglishHelper={state.showEnglishHelper}
            difficulty={state.difficulty}
            speechRate={state.speechRate}
            stars={state.stars}
            onEarnStar={handleEarnStar}
          />
        )}
      </main>

      <footer className="border-t border-[#E6EAE4] py-6 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5E6D62]">
          <p>
            അക്ഷരക്കൂട് · കേരളപാഠാവലി (ക്ലാസ് 1) മാതൃകയിലുള്ള മലയാളം പഠനവേദി
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hover:text-[#142018] transition-colors cursor-pointer"
            >
              ഹോം
            </button>
            <button
              type="button"
              onClick={() => setCastModalOpen(true)}
              className="inline-flex items-center gap-1 hover:text-[#15803D] font-semibold transition-colors cursor-pointer"
            >
              <Cast className="w-3.5 h-3.5" />
              <span>ടിവിയിൽ കാണാം</span>
            </button>
            <button
              type="button"
              onClick={() => setParentModalOpen(true)}
              className="hover:text-[#142018] transition-colors cursor-pointer"
            >
              രക്ഷിതാക്കൾക്ക്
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
