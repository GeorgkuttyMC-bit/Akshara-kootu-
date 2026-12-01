import { ArrowRight, BookOpen, Cast, Compass, Gamepad2, PenTool, Volume2 } from 'lucide-react';
import { IMAGES, LETTERS, STORIES } from '../data/curriculum';
import { playTapChime, speakMalayalam } from '../utils/audio';
import { StorybookIllustration } from './StorybookIllustration';
import type { ActiveTab } from './Header';

interface HomeHubProps {
  showEnglishHelper: boolean;
  speechRate: number;
  completedStories: string[];
  practicedLetters: string[];
  discoveredWordsCount: number;
  stars: number;
  isCasting: boolean;
  onNavigate: (tab: ActiveTab) => void;
  onOpenCast: () => void;
}

export function HomeHub({
  showEnglishHelper,
  speechRate,
  completedStories,
  practicedLetters,
  discoveredWordsCount,
  stars,
  isCasting,
  onNavigate,
  onOpenCast,
}: HomeHubProps) {
  const handleStart = (tab: ActiveTab, spokenLabel?: string) => {
    playTapChime();
    if (spokenLabel) {
      speakMalayalam(spokenLabel, speechRate);
    }
    onNavigate(tab);
  };

  return (
    <div className="space-y-12">
      {/* Hero Section — Single Dominant Focal Anchor */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-[#546358] font-ui">
              സമഗ്ര KITE കേരളം · കേരളപാഠാവലി ക്ലാസ് 1{showEnglishHelper ? ' · SCERT Class 1 Malayalam' : ''}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.22] text-[#142018] text-balance">
              കളിച്ചും കേട്ടും മലയാളം പഠിക്കാം
            </h1>
            <p className="text-base sm:text-lg text-[#48564C] leading-relaxed">
              കഥകളും പാട്ടുകളും ചിത്രങ്ങളും വഴി അക്ഷരങ്ങളുടെ ലോകത്തേക്ക് സ്വാഗതം!
              {showEnglishHelper && (
                <span className="block mt-1.5 text-sm text-[#5E6D62] font-ui">
                  Discover Malayalam through Class 1 stories, rhymes, letter tracing, and picture games.
                </span>
              )}
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleStart('stories', 'നമുക്ക് കഥ വായിക്കാം')}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-lg font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <BookOpen className="w-5 h-5 shrink-0" />
                <span>കഥ വായിക്കാം</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playTapChime();
                  speakMalayalam('അക്ഷരക്കൂടിലേക്ക് സ്വാഗതം! കളിച്ചും കേട്ടും മലയാളം പഠിക്കാം.', speechRate);
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3.5 bg-[#E0F2FE] hover:bg-[#BAE6FD] active:scale-[0.98] text-[#0369A1] text-base font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>കേൾക്കാം</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playTapChime();
                  onOpenCast();
                }}
                className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3.5 text-base font-bold rounded-2xl border transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                  isCasting
                    ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                    : 'bg-white hover:bg-[#F3F6F2] border-[#DCE2DC] text-[#28352B]'
                }`}
              >
                <Cast className="w-5 h-5 shrink-0" />
                <span>{isCasting ? 'ടിവിയിൽ സജീവം' : 'ടിവിയിൽ കാണാം'}</span>
              </button>
            </div>

            <div className="pt-4 border-t border-[#ECEFE9] flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#526056] tabular-nums">
              <span>
                കഥകൾ: <strong className="text-[#1C241E]">{completedStories.length}/{STORIES.length}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                അക്ഷരങ്ങൾ: <strong className="text-[#1C241E]">{practicedLetters.length}/{LETTERS.length}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                വാക്കുകൾ: <strong className="text-[#1C241E]">{discoveredWordsCount}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                നക്ഷത്രങ്ങൾ: <strong className="text-[#B45309]">{stars}</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex">
          <StorybookIllustration
            src={IMAGES.heroNest}
            alt="Sunlit Kerala courtyard with mango tree, coconut palm, green parrot in a woven nest, and a little yellow chick"
            title="അക്ഷരക്കൂട്"
            aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
            className="w-full"
          />
        </div>
      </section>

      {/* Main 3 Illustrated Learning Portals */}
      <section aria-labelledby="hub-portals-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="hub-portals-heading" className="text-2xl sm:text-3xl font-bold text-[#142018]">
            ഇന്ന് എന്ത് പഠിക്കാം?
          </h2>
          {showEnglishHelper && (
            <p className="text-sm text-[#5A685E] font-ui">Choose an activity to begin</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Stories & Rhymes */}
          <button
            type="button"
            onClick={() => handleStart('stories', 'കഥകളും പാട്ടുകളും')}
            className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <StorybookIllustration
              src={IMAGES.storyBirds}
              alt="Little chick talking to a green parrot by its nest"
              aspectClass="aspect-[4/3]"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D] transition-colors">
                  കഥകളും പാട്ടുകളും
                </h3>
                <BookOpen className="w-5 h-5 text-[#15803D] shrink-0" />
              </div>
              <p className="text-[15px] text-[#4C5A50]">
                പറവകൾ പാറി, പൂവ് ചിരിച്ചു, മാനത്ത് പട്ടം, പിറന്നാൾ സമ്മാനം, പെയ്യട്ടങ്ങനെ പെയ്യട്ടെ!
              </p>
              {showEnglishHelper && (
                <p className="text-xs text-[#647368] font-ui pt-1">
                  Samagra SCERT Class 1 · 5 interactive units
                </p>
              )}
            </div>
          </button>

          {/* Card 2: Letter Play & Tracing */}
          <button
            type="button"
            onClick={() => handleStart('letters', 'അക്ഷരക്കളി')}
            className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <div className="aspect-[4/3] w-full rounded-2xl bg-[#EEF6F0] border border-[#DAEBD9] flex flex-col items-center justify-center p-4">
              <div className="flex items-baseline gap-4 select-none">
                <span className="text-6xl sm:text-7xl font-bold text-[#15803D]">അ</span>
                <span className="text-5xl sm:text-6xl font-bold text-[#D97706]">ആ</span>
                <span className="text-5xl sm:text-6xl font-bold text-[#0284C7]">ഇ</span>
              </div>
              <p className="mt-3 text-base font-semibold text-[#2E4033]">അമ്മ · ആന · ഇല</p>
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D] transition-colors">
                  അക്ഷരക്കളി
                </h3>
                <PenTool className="w-5 h-5 text-[#D97706] shrink-0" />
              </div>
              <p className="text-[15px] text-[#4C5A50]">
                സ്വരങ്ങളും വ്യഞ്ജനങ്ങളും കേൾക്കാം, വിരൽകൊണ്ട് എഴുതി പഠിക്കാം.
              </p>
              {showEnglishHelper && (
                <p className="text-xs text-[#647368] font-ui pt-1">
                  Letter Explorer &amp; Tracing Pad · 16 letters
                </p>
              )}
            </div>
          </button>

          {/* Card 3: My World Interactive Scenes */}
          <button
            type="button"
            onClick={() => handleStart('world', 'എന്റെ ലോകം')}
            className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <StorybookIllustration
              src={IMAGES.storyHome}
              alt="Kerala home interior with wooden table, bed, chair, books, and kitchen pot"
              aspectClass="aspect-[4/3]"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D] transition-colors">
                  എന്റെ ലോകം
                </h3>
                <Compass className="w-5 h-5 text-[#0284C7] shrink-0" />
              </div>
              <p className="text-[15px] text-[#4C5A50]">
                വീടും അടുക്കളയും തൊടിയും വീട്ടുകാരും — ചിത്രങ്ങളിൽ തൊട്ട് പേരുകൾ അറിയാം.
              </p>
              {showEnglishHelper && (
                <p className="text-xs text-[#647368] font-ui pt-1">
                  Interactive Picture Scenes · Tap &amp; Find
                </p>
              )}
            </div>
          </button>
        </div>
      </section>

      {/* Playful Word Game Banner */}
      <section className="bg-[#EEF6F0] border border-[#D4E7D8] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-2xl font-bold text-[#142018]">
            വാക്കുകളുടെ കളി കളിക്കാം!
          </h2>
          <p className="text-base text-[#3E4F43]">
            ചിത്രം കണ്ടും ശബ്ദം കേട്ടും ശരിയായ മലയാളം വാക്കും ആദ്യ അക്ഷരവും കണ്ടെത്തി നക്ഷത്രങ്ങൾ നേടൂ.
            {showEnglishHelper && (
              <span className="block text-sm text-[#55665A] font-ui mt-1">
                Play the listening word match and first-letter game to collect stars.
              </span>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleStart('game', 'നമുക്ക് കളിക്കാം')}
          className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 bg-[#D97706] hover:bg-[#B45309] active:scale-[0.98] text-white text-lg font-bold rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
        >
          <Gamepad2 className="w-5 h-5 shrink-0" />
          <span>കളി തുടങ്ങാം</span>
        </button>
      </section>
    </div>
  );
}
