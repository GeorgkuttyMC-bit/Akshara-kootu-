import { useEffect, useState } from 'react';
import { Header, type ActiveTab } from './components/Header';
import { HomeHub } from './components/HomeHub';
import { StoryReader } from './components/StoryReader';
import { LetterExplorer } from './components/LetterExplorer';
import { MyWorldExplorer } from './components/MyWorldExplorer';
import { WordGame } from './components/WordGame';
import { ParentModal } from './components/ParentModal';
import { stopSpeaking, toggleRainAmbience } from './utils/audio';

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
  const [state, setState] = useState<SavedProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota failures
    }
  }, [state]);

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

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#1C241E]">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onOpenParentCorner={() => setParentModalOpen(true)}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'home' && (
          <HomeHub
            showEnglishHelper={state.showEnglishHelper}
            speechRate={state.speechRate}
            completedStories={state.completedStories}
            practicedLetters={state.practicedLetters}
            discoveredWordsCount={state.discoveredWords.length}
            stars={state.stars}
            onNavigate={handleNavigate}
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
      />
    </div>
  );
}
