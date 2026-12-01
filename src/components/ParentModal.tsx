import { useState } from 'react';
import { Cast, CheckCircle2, RotateCcw, Volume2, X } from 'lucide-react';
import { LETTERS, STORIES, WORLD_SCENES } from '../data/curriculum';
import { getMalayalamVoiceName, hasMalayalamVoice, speakMalayalam } from '../utils/audio';

interface ParentModalProps {
  isOpen: boolean;
  onClose: () => void;
  showEnglishHelper: boolean;
  onToggleEnglishHelper: () => void;
  difficulty: 'beginner' | 'reader';
  onChangeDifficulty: (d: 'beginner' | 'reader') => void;
  speechRate: number;
  onChangeSpeechRate: (r: number) => void;
  completedStories: string[];
  practicedLetters: string[];
  discoveredWords: string[];
  stars: number;
  onResetProgress: () => void;
  onOpenCastModal: () => void;
}

export function ParentModal({
  isOpen,
  onClose,
  showEnglishHelper,
  onToggleEnglishHelper,
  difficulty,
  onChangeDifficulty,
  speechRate,
  onChangeSpeechRate,
  completedStories,
  practicedLetters,
  discoveredWords,
  stars,
  onResetProgress,
  onOpenCastModal,
}: ParentModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const mlVoiceAvailable = hasMalayalamVoice();
  const mlVoiceName = getMalayalamVoiceName();
  const totalWorldWords = WORLD_SCENES.reduce((acc, s) => acc + s.hotspots.length, 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#142018]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#DCE2DC] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-xl font-ui">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#ECEFE9]">
          <div>
            <h2 id="parent-modal-title" className="text-xl font-bold text-[#142018]">
              രക്ഷിതാക്കൾക്ക് · Grown-Up Corner
            </h2>
            <p className="text-sm text-[#546358] mt-0.5">
              Customize reading helpers, pace, and track Class 1 practice progress.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Grown-Up Corner"
            className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-[#475449] hover:bg-[#F2F5F2] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Overview */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-[#142018]">Learning Progress</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F7FAF7] border border-[#E3ECE4]">
              <p className="text-xs text-[#546358]">Stories</p>
              <p className="text-xl font-bold text-[#15803D] tabular-nums mt-0.5">
                {completedStories.length}/{STORIES.length}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F7FAF7] border border-[#E3ECE4]">
              <p className="text-xs text-[#546358]">Letters</p>
              <p className="text-xl font-bold text-[#15803D] tabular-nums mt-0.5">
                {practicedLetters.length}/{LETTERS.length}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F7FAF7] border border-[#E3ECE4]">
              <p className="text-xs text-[#546358]">Picture Words</p>
              <p className="text-xl font-bold text-[#0284C7] tabular-nums mt-0.5">
                {discoveredWords.length}/{totalWorldWords}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A]">
              <p className="text-xs text-[#92400E]">Stars Earned</p>
              <p className="text-xl font-bold text-[#B45309] tabular-nums mt-0.5">
                {stars}
              </p>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#142018]">Learning Preferences</h3>

          {/* English & Phonetic Helper Toggle */}
          <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAFAF7] border border-[#E6EAE5]">
            <div>
              <p className="text-sm font-semibold text-[#142018]">
                English &amp; Phonetic Reading Helper
              </p>
              <p className="text-xs text-[#5A685E] mt-0.5">
                Show phonetic pronunciation &amp; English meanings below Malayalam lines. Turn off for full Malayalam immersion.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showEnglishHelper}
              onClick={onToggleEnglishHelper}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
                showEnglishHelper ? 'bg-[#15803D]' : 'bg-[#CBD5CE]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  showEnglishHelper ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Difficulty Mode */}
          <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E6EAE5] space-y-2.5">
            <p className="text-sm font-semibold text-[#142018]">Word Game Difficulty</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeDifficulty('beginner')}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  difficulty === 'beginner'
                    ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                    : 'bg-white border-[#DCE2DC] text-[#475449]'
                }`}
              >
                Beginner (Core words)
              </button>
              <button
                type="button"
                onClick={() => onChangeDifficulty('reader')}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  difficulty === 'reader'
                    ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                    : 'bg-white border-[#DCE2DC] text-[#475449]'
                }`}
              >
                Reader (All Class 1 words)
              </button>
            </div>
          </div>

          {/* Speech Speed & Malayalam Voice Test */}
          <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E6EAE5] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#142018]">Read-Aloud Pace</p>
              <button
                type="button"
                onClick={() =>
                  speakMalayalam('അമ്മ. ആന. ഇല. കുഞ്ഞിക്കോഴി.', speechRate)
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0369A1] bg-[#E0F2FE] hover:bg-[#BAE6FD] rounded-lg whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Test Malayalam Voice</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Slow (0.7x)', val: 0.7 },
                { label: 'Gentle (0.82x)', val: 0.82 },
                { label: 'Normal (0.95x)', val: 0.95 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => onChangeSpeechRate(opt.val)}
                  className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    Math.abs(speechRate - opt.val) < 0.02
                      ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                      : 'bg-white border-[#DCE2DC] text-[#475449]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#546358] flex items-start gap-2 pt-1">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  mlVoiceAvailable ? 'text-[#15803D]' : 'text-[#D97706]'
                }`}
              />
              <span>
                {mlVoiceAvailable
                  ? `Malayalam browser voice detected: ${mlVoiceName}.`
                  : 'Malayalam (ml-IN) voice was not automatically detected on this browser. Speech still attempts ml-IN, or enable Malayalam TTS in your device accessibility settings for clearest audio.'}
              </span>
            </div>
          </div>

          {/* Smart TV Cast Launcher */}
          <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F7FAF7] border border-[#DCE8DD]">
            <div>
              <p className="text-sm font-semibold text-[#142018]">
                Cast to Smart TV
              </p>
              <p className="text-xs text-[#5A685E] mt-0.5">
                Cast to Chromecast / Google TV, enable Fullscreen TV Mode, or open via Smart TV QR code.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCastModal();
              }}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Cast className="w-4 h-4 shrink-0" />
              <span>Cast to TV</span>
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#ECEFE9] flex flex-wrap items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#647368] hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Practice Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#991B1B]">Clear all stars &amp; progress?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1 text-xs font-semibold text-[#475449] bg-[#ECEFE9] rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
