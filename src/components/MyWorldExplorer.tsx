import { useState } from 'react';
import { CheckCircle2, Compass, Search, Star, Volume2 } from 'lucide-react';
import { WORLD_SCENES, type WorldHotspot, type WorldScene } from '../data/curriculum';
import {
  playSuccessMelody,
  playTapChime,
  playTryAgainTone,
  speakMalayalam,
} from '../utils/audio';

interface MyWorldExplorerProps {
  showEnglishHelper: boolean;
  speechRate: number;
  discoveredWords: string[];
  onDiscoverWord: (wordId: string) => void;
  onEarnStar: () => void;
}

export function MyWorldExplorer({
  showEnglishHelper,
  speechRate,
  discoveredWords,
  onDiscoverWord,
  onEarnStar,
}: MyWorldExplorerProps) {
  const [sceneId, setSceneId] = useState<string>(WORLD_SCENES[0].id);
  const [mode, setMode] = useState<'explore' | 'find'>('explore');
  const [activeHotspot, setActiveHotspot] = useState<WorldHotspot | null>(
    WORLD_SCENES[0].hotspots[0]
  );
  const [targetIndex, setTargetIndex] = useState<number>(0);
  const [findFeedback, setFindFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  const scene: WorldScene =
    WORLD_SCENES.find((s) => s.id === sceneId) || WORLD_SCENES[0];
  const findTarget = scene.hotspots[targetIndex % scene.hotspots.length];

  const handleSelectScene = (id: string) => {
    playTapChime();
    const nextScene = WORLD_SCENES.find((s) => s.id === id) || WORLD_SCENES[0];
    setSceneId(id);
    setImgFailed(false);
    setActiveHotspot(nextScene.hotspots[0]);
    setTargetIndex(0);
    setFindFeedback('idle');
  };

  const handleSwitchMode = (nextMode: 'explore' | 'find') => {
    playTapChime();
    setMode(nextMode);
    setFindFeedback('idle');
    if (nextMode === 'find') {
      const target = scene.hotspots[targetIndex % scene.hotspots.length];
      speakMalayalam(`${target.ml} എവിടെയാണ്?`, speechRate);
    }
  };

  const handleTapHotspot = (spot: WorldHotspot) => {
    setActiveHotspot(spot);
    onDiscoverWord(`${scene.id}:${spot.id}`);

    if (mode === 'explore') {
      playTapChime();
      speakMalayalam(`${spot.ml}. ${spot.sentenceMl}`, speechRate);
      return;
    }

    // Find It mode
    if (spot.id === findTarget.id) {
      setFindFeedback('correct');
      playSuccessMelody();
      onEarnStar();
      speakMalayalam(`മിടുക്കൻ! ഇതാണ് ${spot.ml}!`, speechRate);
    } else {
      setFindFeedback('wrong');
      playTryAgainTone();
      speakMalayalam(`അത് ${spot.ml} ആണ്. ${findTarget.ml} കണ്ടെത്തൂ!`, speechRate);
    }
  };

  const handleNextTarget = () => {
    playTapChime();
    const nextIdx = (targetIndex + 1) % scene.hotspots.length;
    setTargetIndex(nextIdx);
    setFindFeedback('idle');
    const nextTarget = scene.hotspots[nextIdx];
    speakMalayalam(`${nextTarget.ml} എവിടെയാണ്?`, speechRate);
  };

  const discoveredInScene = scene.hotspots.filter((h) =>
    discoveredWords.includes(`${scene.id}:${h.id}`)
  ).length;

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
            എന്റെ ലോകം
          </h1>
          <p className="text-sm text-[#546358] mt-0.5 tabular-nums">
            കണ്ടെത്തിയ വാക്കുകൾ: {discoveredInScene} / {scene.hotspots.length}
            {showEnglishHelper && ' · Tap objects in the picture to hear their Malayalam names'}
          </p>
        </div>

        {/* Mode Switcher: Explore vs Find It */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl self-start">
          <button
            type="button"
            onClick={() => handleSwitchMode('explore')}
            className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'explore'
                ? 'bg-white text-[#14532D] shadow-xs'
                : 'text-[#4B5A4F] hover:text-[#142018]'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>തൊട്ടു പഠിക്കാം</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('find')}
            className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'find'
                ? 'bg-white text-[#B45309] shadow-xs'
                : 'text-[#4B5A4F] hover:text-[#142018]'
            }`}
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>കണ്ടെത്താം!</span>
          </button>
        </div>
      </div>

      {/* Scene Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist" aria-label="Choose a picture scene">
        {WORLD_SCENES.map((s) => {
          const active = s.id === scene.id;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectScene(s.id)}
              className={`min-h-[58px] px-4 py-3 text-left rounded-2xl border transition-all cursor-pointer ${
                active
                  ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                  : 'bg-white border-[#E4E7E1] text-[#28352B] hover:border-[#B6C8BA]'
              }`}
            >
              <span className="text-base font-bold block">{s.titleMl}</span>
              <span className="text-xs text-[#5A685E] font-ui block mt-0.5">
                {showEnglishHelper ? s.titleEn : s.subtitleMl}
              </span>
            </button>
          );
        })}
      </div>

      {/* Find-It Prompt Banner */}
      {mode === 'find' && (
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xl sm:text-2xl font-bold text-[#92400E]">
              “{findTarget.ml}” എവിടെയാണ്? ചിത്രത്തിൽ തൊടൂ!
            </p>
            {showEnglishHelper && (
              <p className="text-sm text-[#B45309] font-ui">
                Where is the {findTarget.en} ({findTarget.tr})? Tap it in the picture.
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => speakMalayalam(`${findTarget.ml} എവിടെയാണ്?`, speechRate)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
            >
              <Volume2 className="w-4 h-4 shrink-0" />
              <span>കേൾക്കാം</span>
            </button>

            {findFeedback === 'correct' && (
              <button
                type="button"
                onClick={handleNextTarget}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
              >
                <span>അടുത്തത് →</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Two-Zone Interactive Picture Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-white border border-[#E4E7E1] rounded-3xl p-5 sm:p-7">
        {/* Left/Main Zone: Tappable Illustrated Scene */}
        <div className="lg:col-span-8">
          <div className="relative w-full overflow-hidden rounded-2xl border border-[#DCE2DC] bg-[#F2F5F0]">
            {imgFailed ? (
              <div className="aspect-[4/3] flex items-center justify-center p-8 text-center text-[#4B5A4F]">
                <p className="text-lg font-semibold">{scene.titleMl}</p>
              </div>
            ) : (
              <img
                src={scene.image}
                alt={`${scene.titleMl} — ${scene.titleEn}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-auto block select-none"
              />
            )}

            {/* Interactive Hotspots */}
            {scene.hotspots.map((spot, idx) => {
              const isSelected = activeHotspot?.id === spot.id;
              const isDiscovered = discoveredWords.includes(`${scene.id}:${spot.id}`);
              const isCorrectFound =
                mode === 'find' && findFeedback === 'correct' && spot.id === findTarget.id;

              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleTapHotspot(spot)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`${spot.ml} (${spot.en})`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 font-bold text-sm flex items-center justify-center transition-transform duration-150 hover:scale-110 active:scale-95 shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isCorrectFound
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

        {/* Right Zone: Active Word Spotlight & Quick Word Index */}
        <div className="lg:col-span-4 space-y-5">
          {/* Active Word Card */}
          <div className="p-5 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2] space-y-3">
            {mode === 'find' && findFeedback === 'correct' && (
              <div className="flex items-center gap-2 text-sm font-bold text-[#15803D]">
                <Star className="w-4 h-4 text-[#D97706] fill-[#F59E0B] shrink-0" />
                <span>മിടുക്കൻ! ശരിയായി കണ്ടെത്തി!</span>
              </div>
            )}
            {mode === 'find' && findFeedback === 'wrong' && (
              <p className="text-sm font-semibold text-[#B45309]">
                അത് {activeHotspot?.ml} ആണ്! ഒന്നുകൂടി നോക്കൂ.
              </p>
            )}

            {activeHotspot && (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-3xl font-bold text-[#142018]">
                      {activeHotspot.ml}
                    </h2>
                    {showEnglishHelper && (
                      <p className="text-sm text-[#546358] font-ui mt-0.5">
                        {activeHotspot.tr} · {activeHotspot.en}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakMalayalam(
                        `${activeHotspot.ml}. ${activeHotspot.sentenceMl}`,
                        speechRate
                      )
                    }
                    aria-label={`Listen to ${activeHotspot.ml}`}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white shrink-0 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="pt-3 border-t border-[#E3ECE4] space-y-1">
                  <p className="text-base font-semibold text-[#233228]">
                    {activeHotspot.sentenceMl}
                  </p>
                  {showEnglishHelper && (
                    <p className="text-xs text-[#5E6D62] font-ui">
                      {activeHotspot.sentenceEn}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          {/* All objects list in this scene (only shown in Explore mode so Find mode isn't spoiled) */}
          {mode === 'explore' && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#5E6D62]">
                ഈ ചിത്രത്തിലെ വാക്കുകൾ
              </p>
              <div className="grid grid-cols-2 gap-2">
                {scene.hotspots.map((spot, idx) => {
                  const active = activeHotspot?.id === spot.id;
                  const discovered = discoveredWords.includes(`${scene.id}:${spot.id}`);
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleTapHotspot(spot)}
                      className={`min-h-[46px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                          : 'bg-white border-[#E4E7E1] hover:border-[#B6C8BA] text-[#1C241E]'
                      }`}
                    >
                      <span className="text-sm font-bold truncate">
                        <span className="text-xs text-[#6B7A6F] mr-1.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        {spot.ml}
                      </span>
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
