import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eraser, Eye, EyeOff, Star, Volume2 } from 'lucide-react';
import { LETTERS, type LetterItem } from '../data/curriculum';
import { playSuccessMelody, playTapChime, speakMalayalam } from '../utils/audio';
import { WordMotifSvg } from './WordMotifSvg';

interface LetterExplorerProps {
  showEnglishHelper: boolean;
  speechRate: number;
  practicedLetters: string[];
  onMarkPracticed: (char: string) => void;
}

const INK_COLORS = [
  { name: 'പച്ച (Green)', hex: '#15803D' },
  { name: 'മഞ്ഞൾ (Marigold)', hex: '#D97706' },
  { name: 'നീല (Sky Blue)', hex: '#0284C7' },
];

export function LetterExplorer({
  showEnglishHelper,
  speechRate,
  practicedLetters,
  onMarkPracticed,
}: LetterExplorerProps) {
  const [filter, setFilter] = useState<'all' | 'vowel' | 'consonant'>('all');
  const [selectedChar, setSelectedChar] = useState<string>(LETTERS[0].char);
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].hex);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [hasDrawn, setHasDrawn] = useState<boolean>(false);
  const [traceCelebrated, setTraceCelebrated] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);

  const filteredLetters = LETTERS.filter((l) =>
    filter === 'all' ? true : l.group === filter
  );

  const activeLetter: LetterItem =
    LETTERS.find((l) => l.char === selectedChar) || LETTERS[0];

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    setTraceCelebrated(false);
  };

  useEffect(() => {
    clearCanvas();
  }, [selectedChar]);

  const handleSelectLetter = (item: LetterItem) => {
    playTapChime();
    setSelectedChar(item.char);
    speakMalayalam(`${item.char}. ${item.word}`, speechRate);
  };

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPointerPos(e);
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 14;
    // Draw a dot on tap
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();
    setHasDrawn(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPointerPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleCompleteTrace = () => {
    playSuccessMelody();
    onMarkPracticed(activeLetter.char);
    setTraceCelebrated(true);
    speakMalayalam(`മികച്ചത്! ${activeLetter.char}. ${activeLetter.word}`, speechRate);
  };

  const isPracticed = practicedLetters.includes(activeLetter.char);

  return (
    <div className="space-y-8">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
            അക്ഷരക്കളി
          </h1>
          <p className="text-sm text-[#546358] mt-0.5 tabular-nums">
            പഠിച്ച അക്ഷരങ്ങൾ: {practicedLetters.length} / {LETTERS.length}
            {showEnglishHelper && ' · Letters & Tracing'}
          </p>
        </div>

        {/* Segmented Filter Control */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl self-start">
          {(
            [
              { id: 'all', label: 'എല്ലാം' },
              { id: 'vowel', label: 'സ്വരങ്ങൾ' },
              { id: 'consonant', label: 'വ്യഞ്ജനങ്ങൾ' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playTapChime();
                setFilter(tab.id);
              }}
              className={`min-h-[40px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#4B5A4F] hover:text-[#142018]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Interactive Letter & Tracing Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8">
        {/* Left Zone: Big Letter Spotlight & Class 1 Anchor Words */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5E6D62]">
                  {activeLetter.group === 'vowel' ? 'സ്വരാക്ഷരം' : 'വ്യഞ്ജനാക്ഷരം'}
                  {showEnglishHelper ? ` · Sound "${activeLetter.soundTr}"` : ''}
                </p>
                <div className="text-[5.5rem] sm:text-[6.5rem] font-bold leading-none text-[#15803D] mt-2 select-none">
                  {activeLetter.char}
                </div>
              </div>

              <div className="p-3 bg-[#F6F9F5] border border-[#E6ECE5] rounded-2xl">
                <WordMotifSvg motif={activeLetter.motif} className="w-20 h-20" />
              </div>
            </div>

            {/* Anchor Word Card */}
            <div className="p-4 rounded-2xl bg-[#F7FAF7] border border-[#E3ECE4] flex items-center justify-between gap-4">
              <div>
                <p className="text-3xl font-bold text-[#142018]">
                  <span className="text-[#15803D]">{activeLetter.word.slice(0, activeLetter.char.length)}</span>
                  <span>{activeLetter.word.slice(activeLetter.char.length)}</span>
                </p>
                {showEnglishHelper && (
                  <p className="text-sm text-[#546358] font-ui mt-1">
                    {activeLetter.wordTr} · {activeLetter.meaning}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onMarkPracticed(activeLetter.char);
                  speakMalayalam(`${activeLetter.char}. ${activeLetter.word}`, speechRate);
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.98] text-white text-base font-bold rounded-2xl transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>കേൾക്കാം</span>
              </button>
            </div>

            {/* More Class 1 Words */}
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#4B5A4F]">
                കൂടുതൽ വാക്കുകൾ{showEnglishHelper ? ' (Tap to hear)' : ''}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {activeLetter.moreWords.map((mw) => (
                  <button
                    key={mw.ml}
                    type="button"
                    onClick={() => {
                      playTapChime();
                      speakMalayalam(mw.ml, speechRate);
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-white hover:bg-[#EEF6F0] border border-[#DCE3DC] rounded-xl text-base font-semibold text-[#1C241E] transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span>{mw.ml}</span>
                    {showEnglishHelper && (
                      <span className="text-xs text-[#647368] font-ui">({mw.en})</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isPracticed && (
            <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D] pt-3 border-t border-[#ECEFE9]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>ഈ അക്ഷരം പഠിച്ചു കഴിഞ്ഞു!</span>
            </div>
          )}
        </div>

        {/* Right Zone: Interactive Finger / Mouse Tracing Pad */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#142018]">എഴുതി പഠിക്കാം</h2>
              {showEnglishHelper && (
                <p className="text-xs text-[#5E6D62] font-ui">
                  Trace the letter with your finger or mouse
                </p>
              )}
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
                <span>{showGuide ? 'വര കാണാം' : 'വര മറയ്ക്കാം'}</span>
              </button>
            </div>
          </div>

          {/* Canvas Container */}
          <div className="relative w-full h-[270px] sm:h-[300px] rounded-2xl bg-[#FCFCF9] border-2 border-dashed border-[#CFD8CE] overflow-hidden select-none touch-none">
            {/* Guide baseline lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-1/2 border-t border-dashed border-[#E2E8E1]"
            />
            {/* Faint letter guide underneath */}
            {showGuide && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-[11rem] sm:text-[12.5rem] font-bold text-[#DCE6DC] leading-none"
              >
                {activeLetter.char}
              </div>
            )}

            <canvas
              ref={canvasRef}
              width={640}
              height={320}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative z-10 w-full h-full cursor-crosshair"
            />
          </div>

          {/* Tracing Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                playTapChime();
                clearCanvas();
              }}
              className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 bg-white hover:bg-[#F3F6F2] border border-[#DCE2DC] text-[#28352B] text-sm font-semibold rounded-2xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eraser className="w-4 h-4 shrink-0" />
              <span>മായ്ക്കാം</span>
            </button>

            <div className="flex items-center gap-3">
              {traceCelebrated && (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15803D]">
                  <Star className="w-4 h-4 text-[#D97706] fill-[#F59E0B]" />
                  <span>നന്നായി എഴുതി!</span>
                </span>
              )}

              <button
                type="button"
                onClick={handleCompleteTrace}
                disabled={!hasDrawn}
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#15803D] hover:bg-[#166534] disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.98] text-white text-base font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>ഞാൻ എഴുതി!</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Letter Grid Selector */}
      <section aria-label="Select a Malayalam letter" className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {filteredLetters.map((item) => {
          const active = item.char === activeLetter.char;
          const practiced = practicedLetters.includes(item.char);
          return (
            <button
              key={item.char}
              type="button"
              onClick={() => handleSelectLetter(item)}
              className={`relative p-4 rounded-2xl border text-center transition-all active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                active
                  ? 'bg-[#EAF5ED] border-[#15803D] ring-1 ring-[#15803D]'
                  : 'bg-white border-[#E4E7E1] hover:border-[#A8C4AF]'
              }`}
            >
              {practiced && (
                <CheckCircle2
                  className="w-4 h-4 text-[#15803D] absolute top-2.5 right-2.5"
                  aria-label="Practiced"
                />
              )}
              <div className="text-4xl font-bold text-[#15803D] leading-tight">
                {item.char}
              </div>
              <div className="text-base font-bold text-[#1C241E] mt-1">
                {item.word}
              </div>
              {showEnglishHelper && (
                <div className="text-[11px] text-[#5E6D62] font-ui mt-0.5 truncate">
                  {item.meaning}
                </div>
              )}
            </button>
          );
        })}
      </section>
    </div>
  );
}
