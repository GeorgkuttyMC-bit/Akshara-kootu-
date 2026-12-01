import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Cast,
  CheckCircle2,
  Eraser,
  Eye,
  EyeOff,
  Gamepad2,
  Hash,
  Minus,
  Plus,
  RotateCcw,
  Shapes,
  Shuffle,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  MATHS_NUMBERS,
  MATHS_PATTERNS,
  MATHS_QUIZ,
  MATHS_SHAPES,
  MATHS_SPATIAL_CARDS,
  SUBJECT_IMAGES,
  type ShapeId,
} from '../data/subjects';
import {
  playSuccessMelody,
  playTapChime,
  playTryAgainTone,
  speakMalayalam,
  speakText,
} from '../utils/audio';
import { StorybookIllustration } from './StorybookIllustration';
import { WordMotifSvg } from './WordMotifSvg';

export type MathsSection = 'home' | 'numbers' | 'sandbox' | 'shapes' | 'quiz';

interface MathsTutorialProps {
  section: MathsSection;
  onChangeSection: (section: MathsSection) => void;
  difficulty: 'beginner' | 'reader';
  speechRate: number;
  isCasting: boolean;
  practicedNumbers: number[];
  stars: number;
  onMarkNumberPracticed: (num: number) => void;
  onEarnStar: () => void;
  onOpenCast: () => void;
}

const INK_COLORS = [
  { name: 'Leaf Green', hex: '#15803D' },
  { name: 'Marigold', hex: '#D97706' },
  { name: 'Sky Blue', hex: '#0284C7' },
];

const SHAPE_NAME_ML_BY_ID: Record<ShapeId, string> = {
  circle: 'വൃത്തം',
  square: 'സമചതുരം',
  triangle: 'ത്രികോണം',
  rectangle: 'ചതുരം',
  oval: 'അണ്ഡാകൃതി',
  star: 'നക്ഷത്രം',
};

const SHAPE_NAME_ML_BY_EN: Record<string, string> = {
  Circle: 'വൃത്തം',
  Square: 'സമചതുരം',
  Triangle: 'ത്രികോണം',
  Rectangle: 'ചതുരം',
  Oval: 'അണ്ഡാകൃതി',
  Star: 'നക്ഷത്രം',
  Morning: 'രാവിലെ',
  Evening: 'വൈകുന്നേരം',
  Night: 'രാത്രി',
  Midnight: 'അർദ്ധരാത്രി',
};

function ShapeGlyph({ shape, className = 'w-14 h-14' }: { shape: ShapeId; className?: string }) {
  switch (shape) {
    case 'circle':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="4" fill="#DCFCE7" stroke="#15803D" strokeWidth="4" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M32 9 L56 53 H8 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="16" width="52" height="32" rx="4" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="4" />
        </svg>
      );
    case 'oval':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="25" ry="17" fill="#FFEDD5" stroke="#EA580C" strokeWidth="4" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path
            d="M32 8 L38.5 23 L55 24.8 L42.5 35.8 L46 52 L32 43.5 L18 52 L21.5 35.8 L9 24.8 L25.5 23 Z"
            fill="#FEF9C3"
            stroke="#CA8A04"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function MathsTutorial({
  section,
  onChangeSection,
  difficulty,
  speechRate,
  isCasting,
  practicedNumbers,
  stars,
  onMarkNumberPracticed,
  onEarnStar,
  onOpenCast,
}: MathsTutorialProps) {
  // Count & Trace 1-20 state
  const [selectedNum, setSelectedNum] = useState<number>(3);
  const [countedSlots, setCountedSlots] = useState<number[]>([]);
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].hex);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [hasDrawn, setHasDrawn] = useState<boolean>(false);
  const [traceCelebrated, setTraceCelebrated] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef<boolean>(false);

  // Add & Subtract Sandbox state
  const [op, setOp] = useState<'add' | 'sub'>('add');
  const [groupA, setGroupA] = useState<number>(4);
  const [groupB, setGroupB] = useState<number>(3);

  // Shapes & Patterns state
  const [selectedShapeId, setSelectedShapeId] = useState<ShapeId>('circle');
  const [patternIdx, setPatternIdx] = useState<number>(0);
  const [patternPick, setPatternPick] = useState<ShapeId | null>(null);
  const [patternSolved, setPatternSolved] = useState<boolean>(false);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [pickedQuiz, setPickedQuiz] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState<boolean>(false);
  const [sessionScore, setSessionScore] = useState<number>(0);

  const activeNumObj =
    MATHS_NUMBERS.find((n) => n.value === selectedNum) || MATHS_NUMBERS[0];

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
    setCountedSlots([]);
    clearCanvas();
  }, [selectedNum, section]);

  const maxLimit = difficulty === 'beginner' ? 10 : 20;
  const effectiveB = op === 'sub' ? Math.min(groupB, groupA) : Math.min(groupB, maxLimit - groupA);
  const resultValue = op === 'add' ? groupA + effectiveB : groupA - effectiveB;

  const activeShape =
    MATHS_SHAPES.find((s) => s.id === selectedShapeId) || MATHS_SHAPES[0];
  const activePattern = MATHS_PATTERNS[patternIdx % MATHS_PATTERNS.length];

  const quizPool = useMemo(() => {
    if (difficulty === 'beginner') {
      return MATHS_QUIZ.filter((q) => q.difficulty === 'beginner');
    }
    return MATHS_QUIZ;
  }, [difficulty]);
  const currentQ = quizPool[quizIdx % quizPool.length];

  // Pointer drawing helpers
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

  // ---------------- SECTION 1: MATHS HOME HUB ----------------
  if (section === 'home') {
    return (
      <div className="space-y-12 font-ui">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <p className="text-sm font-semibold text-[#546358]">
                Samagra KITE Kerala · SCERT Class 1 Mathematics (ഒന്നാം ക്ലാസ് ഗണിതം)
              </p>
              <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.2] text-[#142018] text-balance">
                  Samagra Maths: Count, Play &amp; Solve
                </h1>
                <p className="text-lg sm:text-xl font-bold text-[#15803D] font-ml leading-snug">
                  സമഗ്ര ഒന്നാം ക്ലാസ് ഗണിതം: കളിച്ചും എണ്ണിയും പഠിക്കാം
                </p>
              </div>
              <p className="text-base text-[#48564C] leading-relaxed">
                Practice Samagra SCERT Class 1 Mathematics — Thithiri and Friends, Walk Walk and Walk, Aami’s Birthday, Joyful Onam, Fun with Shapes, Friends in the Shelf &amp; More and Less!
              </p>
              <div className="rounded-2xl bg-[#F4F9F5] border border-[#DCEADF] px-4 py-3 text-[15px] text-[#21422C] font-ml leading-relaxed">
                സമഗ്ര KITE കേരള SCERT ഒന്നാം ക്ലാസ് ഗണിത പാഠപുസ്തകത്തിലെ പാഠങ്ങൾ — തിത്തിരിയും കൂട്ടുകാരും, ആമിയുടെ പിറന്നാൾ, ഓണവിശേഷം, വരമേളം, അലമാരയിലെ കൂട്ടുകാർ, കൂടുതൽ കുറവ് എന്നിവ മലയാളം വിശദീകരണത്തോടെ പഠിക്കാം!
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    onChangeSection('numbers');
                  }}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3.5 bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-base sm:text-lg font-bold rounded-2xl transition-all whitespace-nowrap cursor-pointer"
                >
                  <Hash className="w-5 h-5 shrink-0" />
                  <span>Count 1 to 20</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    speakText(
                      'Welcome to Class 1 Maths! Let us count numbers, add fruits, and explore shapes.',
                      'en-IN',
                      speechRate
                    );
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-4 py-3.5 bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] text-sm sm:text-base font-bold rounded-2xl whitespace-nowrap cursor-pointer"
                >
                  <Volume2 className="w-5 h-5 shrink-0" />
                  <span>Listen</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    speakMalayalam(
                      'ഒന്നാം ക്ലാസ് ഗണിതത്തിലേക്ക് സ്വാഗതം! നമുക്ക് സംഖ്യകൾ എണ്ണാം, കൂട്ടാനും കുറയ്ക്കാനും പഠിക്കാം, രൂപങ്ങൾ തിരിച്ചറിയാം.',
                      speechRate
                    );
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-4 py-3.5 bg-[#EAF5ED] hover:bg-[#D7EEDF] border border-[#C6E2CE] text-[#14532D] text-sm font-bold font-ml rounded-2xl whitespace-nowrap cursor-pointer"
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
                  className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3.5 text-base font-bold rounded-2xl border transition-all whitespace-nowrap cursor-pointer ${
                    isCasting
                      ? 'bg-[#EAF5ED] border-[#15803D] text-[#14532D]'
                      : 'bg-white hover:bg-[#F3F6F2] border-[#DCE2DC] text-[#28352B]'
                  }`}
                >
                  <Cast className="w-5 h-5 shrink-0" />
                  <span>{isCasting ? 'Casting Active' : 'Cast to TV'}</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[#ECEFE9] flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#526056] tabular-nums">
                <span>
                  Numbers Practiced:{' '}
                  <strong className="text-[#1C241E]">
                    {practicedNumbers.length}/{MATHS_NUMBERS.length}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Shapes: <strong className="text-[#1C241E]">{MATHS_SHAPES.length}</strong>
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
              src={SUBJECT_IMAGES.mathsHero}
              alt="Child happily counting colorful wooden geometric blocks and baskets of apples, bananas, and mangoes"
              title="Class 1 Maths"
              aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
              className="w-full"
            />
          </div>
        </section>

        <section className="space-y-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142018]">
              Explore Samagra SCERT Class 1 Maths
            </h2>
            <p className="text-base font-semibold text-[#2E543A] font-ml mt-1">
              സമഗ്ര ഒന്നാം ക്ലാസ് ഗണിതത്തിൽ നിന്ന് ഇന്ന് ഏത് യൂണിറ്റ് പഠിക്കാം?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => {
                playTapChime();
                onChangeSection('numbers');
              }}
              className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="aspect-[4/3] w-full rounded-2xl bg-[#EEF6F0] border border-[#DAEBD9] flex flex-col items-center justify-center p-4">
                <div className="flex items-baseline gap-4 select-none tabular-nums">
                  <span className="text-6xl font-bold text-[#15803D]">1</span>
                  <span className="text-6xl font-bold text-[#D97706]">10</span>
                  <span className="text-6xl font-bold text-[#0284C7]">20</span>
                </div>
                <p className="mt-3 text-base font-semibold text-[#2E4033]">
                  Unit 1 Thithiri · Unit 4 Joyful Onam
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#15803D] font-ml">
                  ഒന്ന് മുതൽ ഇരുപത് വരെ
                </p>
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D]">
                      Thithiri &amp; Joyful Onam
                    </h3>
                    <p className="text-sm font-semibold text-[#15803D] font-ml">
                      യൂണിറ്റ് 1 &amp; 4: 1–20 എണ്ണലും പത്തുകളാക്കലും
                    </p>
                  </div>
                  <Hash className="w-5 h-5 text-[#15803D] shrink-0" />
                </div>
                <p className="text-sm text-[#4C5A50]">
                  Count 1–20 objects, group Onam flowers into tens &amp; ones, and trace digits.
                </p>
                <p className="text-sm text-[#284732] font-ml leading-relaxed">
                  തിത്തിരിയും കൂട്ടുകാരും, ഓണവിശേഷം — 1 മുതൽ 20 വരെ എണ്ണാനും പത്തിന്റെ കൂട്ടങ്ങൾ ഉണ്ടാക്കാനും പഠിക്കാം.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapChime();
                onChangeSection('sandbox');
              }}
              className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="aspect-[4/3] w-full rounded-2xl bg-[#EFF8FF] border border-[#CFE6FA] flex flex-col items-center justify-center p-4">
                <div className="text-5xl font-bold text-[#0284C7] tabular-nums select-none">
                  4 + 3 = 7
                </div>
                <p className="mt-3 text-base font-semibold text-[#075985]">
                  Unit 3 Aami’s Birthday · Unit 7 More &amp; Less
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#15803D] font-ml">
                  കൂട്ടലും കുറയ്ക്കലും
                </p>
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D]">
                      Aami’s Birthday &amp; More/Less
                    </h3>
                    <p className="text-sm font-semibold text-[#15803D] font-ml">
                      യൂണിറ്റ് 3 &amp; 7: കൂട്ടലും കുറയ്ക്കലും ലാബ്
                    </p>
                  </div>
                  <Calculator className="w-5 h-5 text-[#0284C7] shrink-0" />
                </div>
                <p className="text-sm text-[#4C5A50]">
                  Share birthday treats, compare more &amp; less, and hop along the number line!
                </p>
                <p className="text-sm text-[#284732] font-ml leading-relaxed">
                  ആമിയുടെ പിറന്നാൾ, കൂടുതൽ കുറവ് — പഴങ്ങൾ ചേർത്തും മാറ്റിയും കൂട്ടലും കുറയ്ക്കലും മനസ്സിലാക്കാം.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                playTapChime();
                onChangeSection('shapes');
              }}
              className="group text-left bg-white border border-[#E4E7E1] hover:border-[#15803D] rounded-3xl p-5 flex flex-col gap-4 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="aspect-[4/3] w-full rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex flex-col items-center justify-center gap-3 p-4">
                <div className="flex items-center justify-center gap-4">
                  <ShapeGlyph shape="circle" className="w-16 h-16" />
                  <ShapeGlyph shape="triangle" className="w-16 h-16" />
                  <ShapeGlyph shape="square" className="w-16 h-16" />
                </div>
                <p className="text-sm font-semibold text-[#92400E] font-ml">
                  Unit 2, 5 &amp; 6 · വരമേളം, അലമാര, പൂക്കളം
                </p>
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#142018] group-hover:text-[#15803D]">
                      Shelf, Shapes &amp; Pookalam
                    </h3>
                    <p className="text-sm font-semibold text-[#15803D] font-ml">
                      യൂണിറ്റ് 2, 5 &amp; 6: സ്ഥാനം, വരമേളം, ക്രമങ്ങൾ
                    </p>
                  </div>
                  <Shapes className="w-5 h-5 text-[#D97706] shrink-0" />
                </div>
                <p className="text-sm text-[#4C5A50]">
                  Friends in the Shelf positions, Fun with Shapes (വരമേളം), and Onam Pookalam patterns.
                </p>
                <p className="text-sm text-[#284732] font-ml leading-relaxed">
                  അകത്തും പുറത്തും, വൃത്തം-ത്രികോണം-സമചതുരം (വരമേളം), ഓണപ്പൂക്കള ക്രമങ്ങൾ എന്നിവ അറിയാം.
                </p>
              </div>
            </button>
          </div>
        </section>

        <section className="bg-[#EEF6F0] border border-[#D4E7D8] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-2xl font-bold text-[#142018]">
              Play the Class 1 Maths Challenge!
            </h2>
            <p className="text-base font-bold text-[#15803D] font-ml">
              ഗണിത ക്വിസ് കളിക്കാം, നക്ഷത്രങ്ങൾ നേടാം!
            </p>
            <p className="text-sm sm:text-base text-[#3E4F43]">
              Count pictures, solve quick addition and subtraction sums, and spot shapes to win shiny stars.
            </p>
            <p className="text-sm sm:text-[15px] text-[#244530] font-ml leading-relaxed">
              ചിത്രങ്ങൾ എണ്ണിയും കൂട്ടിയും കുറച്ചും രൂപങ്ങൾ തിരിച്ചറിഞ്ഞും ശരിയുത്തരം കണ്ടെത്തൂ!
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapChime();
              onChangeSection('quiz');
            }}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white text-lg font-bold rounded-2xl whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gamepad2 className="w-5 h-5 shrink-0" />
            <span>Start Maths Quiz</span>
          </button>
        </section>
      </div>
    );
  }

  // ---------------- SECTION 2: COUNT & TRACE 1-20 ----------------
  if (section === 'numbers') {
    const isPracticed = practicedNumbers.includes(selectedNum);

    const handleTapCounter = (idx: number) => {
      if (countedSlots.includes(idx)) {
        playTapChime(idx);
        speakText(String(idx + 1), 'en-IN', speechRate);
        return;
      }
      const nextCount = countedSlots.length + 1;
      setCountedSlots((prev) => [...prev, idx]);
      playTapChime(nextCount - 1);
      if (nextCount === selectedNum) {
        onMarkNumberPracticed(selectedNum);
        playSuccessMelody();
        speakText(`${nextCount}! Well done! ${selectedNum} ${activeNumObj.motif}s!`, 'en-IN', speechRate);
      } else {
        speakText(String(nextCount), 'en-IN', speechRate);
      }
    };

    return (
      <div className="space-y-8 font-ui">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#5E6D62]">
              Samagra SCERT Class 1 Maths · Unit 1: Thithiri &amp; Friends · Unit 4: Joyful Onam
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#142018] mt-0.5">
              Thithiri &amp; Joyful Onam (1–20)
              <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
                · 1 മുതൽ 20 വരെ എണ്ണലും പത്തുകളാക്കലും
              </span>
            </h1>
            <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
              യൂണിറ്റ് 1 (തിത്തിരിയും കൂട്ടുകാരും) &amp; യൂണിറ്റ് 4 (ഓണവിശേഷം): ഓരോ ചിത്രത്തിലും തൊട്ട് എണ്ണി നോക്കൂ, പിന്നെ അക്കം വിരൽകൊണ്ട് എഴുതി പഠിക്കാം!
            </p>
            <p className="text-xs text-[#546358] mt-1 tabular-nums">
              Practiced: {practicedNumbers.length}/{MATHS_NUMBERS.length}
            </p>
          </div>
        </div>

        {/* Two-Zone Counting + Tracing Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8">
          {/* Left Zone: Number Spotlight & Interactive Ten-Frame Counter */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#ECEFE9]">
              <div className="flex items-baseline gap-4">
                <span className="text-6xl sm:text-7xl font-bold text-[#15803D] tabular-nums leading-none">
                  {activeNumObj.value}
                </span>
                <div>
                  <p className="text-2xl font-bold text-[#142018]">{activeNumObj.word}</p>
                  <p className="text-lg font-bold text-[#15803D] font-ml">
                    {activeNumObj.wordMl}
                  </p>
                  <p className="text-xs text-[#5E6D62] tabular-nums">
                    Counted: {countedSlots.length} / {activeNumObj.value}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    speakText(`${activeNumObj.value}. ${activeNumObj.word}`, 'en-IN', speechRate)
                  }
                  className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>Listen</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    speakMalayalam(
                      `${activeNumObj.wordMl}. ഇവിടെ ${activeNumObj.wordMl} ചിത്രങ്ങൾ ഉണ്ട്. ഓരോന്നിലും തൊട്ട് എണ്ണി നോക്കൂ.`,
                      speechRate
                    );
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[46px] px-3.5 py-2 bg-[#EAF5ED] hover:bg-[#D7EEDF] border border-[#C6E2CE] text-[#14532D] text-xs font-bold font-ml rounded-xl whitespace-nowrap cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  <span>മലയാളത്തിൽ</span>
                </button>
              </div>
            </div>

            {/* Samagra Unit 4: Joyful Onam — Grouping in Tens & Ones */}
            <div className="rounded-2xl bg-[#F4F9F5] border border-[#DCEADF] px-4 py-3 space-y-0.5 tabular-nums">
              {activeNumObj.value < 10 ? (
                <>
                  <p className="text-sm font-bold text-[#14532D]">
                    Unit 4 Joyful Onam (Making 10): {activeNumObj.value} + {10 - activeNumObj.value} = 10
                  </p>
                  <p className="text-xs font-semibold text-[#1D4A2C] font-ml">
                    ഓണപ്പൂക്കളത്തിന് 10 ആക്കാൻ {activeNumObj.value}-നോട് {10 - activeNumObj.value} കൂടി കൂട്ടണം!
                  </p>
                </>
              ) : activeNumObj.value === 10 ? (
                <>
                  <p className="text-sm font-bold text-[#14532D]">
                    Unit 4 Joyful Onam: 1 Bundle of Ten (10 = 1 Ten + 0 Ones)
                  </p>
                  <p className="text-xs font-semibold text-[#1D4A2C] font-ml">
                    പത്ത് (10) എന്നാൽ 1 പത്തിന്റെ കൂട്ടം (1 Ten)!
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold text-[#14532D]">
                    Unit 4 Joyful Onam: {activeNumObj.value} = 10 + {activeNumObj.value - 10} (1 Ten &amp;{' '}
                    {activeNumObj.value - 10} Ones)
                  </p>
                  <p className="text-xs font-semibold text-[#1D4A2C] font-ml">
                    {activeNumObj.value} ({activeNumObj.wordMl}) = ഒരു പത്തും (10) {activeNumObj.value - 10} ഒന്നും!
                  </p>
                </>
              )}
            </div>

            {/* Interactive Ten-Frame Grid */}
            <div className="space-y-3">
              <div>
                <p className="text-sm font-semibold text-[#4B5A4F]">
                  Tap each object to count up to {activeNumObj.value}:
                </p>
                <p className="text-xs font-semibold text-[#284B34] font-ml mt-0.5">
                  ഓരോ ചിത്രത്തിലും തൊട്ട് {activeNumObj.value} ({activeNumObj.wordMl}) വരെ എണ്ണൂ:
                </p>
              </div>
              <div className="grid grid-cols-5 gap-2.5 p-4 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2]">
                {Array.from({ length: activeNumObj.value }).map((_, idx) => {
                  const counted = countedSlots.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleTapCounter(idx)}
                      className={`relative aspect-square rounded-2xl border-2 flex items-center justify-center transition-all active:scale-95 cursor-pointer ${
                        counted
                          ? 'bg-[#DCFCE7] border-[#15803D]'
                          : 'bg-white border-[#DCE3DC] hover:border-[#94B89E]'
                      }`}
                    >
                      <WordMotifSvg motif={activeNumObj.motif} className="w-10 h-10 sm:w-12 sm:h-12" />
                      {counted && (
                        <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#15803D] text-white text-xs font-bold flex items-center justify-center tabular-nums">
                          {countedSlots.indexOf(idx) + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    setCountedSlots([]);
                  }}
                  className="text-xs font-semibold text-[#546358] hover:text-[#142018] cursor-pointer"
                >
                  Reset Count · വീണ്ടും എണ്ണാം
                </button>
                {isPracticed && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      Mastered! <span className="font-ml">· പഠിച്ചു കഴിഞ്ഞു!</span>
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Zone: Digit Tracing Canvas */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#142018]">
                  Trace {activeNumObj.value}
                  <span className="ml-2 text-sm font-semibold text-[#15803D] font-ml">
                    · {activeNumObj.value} ({activeNumObj.wordMl}) എഴുതി പഠിക്കാം
                  </span>
                </h2>
                <p className="text-xs text-[#5E6D62]">Draw the number with your finger or mouse</p>
                <p className="text-xs text-[#2B4E37] font-ml mt-0.5">
                  വിരൽകൊണ്ടോ മൗസ് കൊണ്ടോ അക്കത്തിന് മുകളിലൂടെ വരച്ചു നോക്കൂ
                </p>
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
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                      inkColor === c.hex ? 'scale-110 border-[#142018]' : 'border-white shadow-xs'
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
                  <span>{showGuide ? 'Guide On' : 'Guide Off'}</span>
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
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-[11rem] font-bold text-[#DCE6DC] leading-none tabular-nums"
                >
                  {activeNumObj.value}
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
                <span>Clear</span>
              </button>

              <div className="flex items-center gap-3">
                {traceCelebrated && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15803D]">
                    <Star className="w-4 h-4 text-[#D97706] fill-[#F59E0B]" />
                    <span>Great number!</span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    playSuccessMelody();
                    onMarkNumberPracticed(selectedNum);
                    setTraceCelebrated(true);
                    speakText(`Great job! You wrote ${selectedNum}!`, 'en-IN', speechRate);
                  }}
                  disabled={!hasDrawn}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#15803D] hover:bg-[#166534] disabled:opacity-45 disabled:cursor-not-allowed text-white text-base font-bold rounded-2xl whitespace-nowrap cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>I Traced It!</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 1 to 20 Number Picker */}
        <section className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2.5">
          {MATHS_NUMBERS.map((item) => {
            const active = item.value === selectedNum;
            const done = practicedNumbers.includes(item.value);
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => {
                  playTapChime(item.value);
                  setSelectedNum(item.value);
                  speakText(`${item.value}. ${item.word}`, 'en-IN', speechRate);
                }}
                className={`relative min-h-[64px] p-3 rounded-2xl border text-center transition-all active:scale-95 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#EAF5ED] border-[#15803D] ring-1 ring-[#15803D]'
                    : 'bg-white border-[#E4E7E1] hover:border-[#A8C4AF]'
                }`}
              >
                {done && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] absolute top-1.5 right-1.5" />
                )}
                <div className="text-2xl font-bold text-[#15803D]">{item.value}</div>
                <div className="text-[11px] font-semibold text-[#5E6D62] truncate">
                  {item.word}
                </div>
                <div className="text-[11px] font-semibold text-[#1E5631] font-ml truncate">
                  {item.wordMl}
                </div>
              </button>
            );
          })}
        </section>
      </div>
    );
  }

  // ---------------- SECTION 3: ADD & SUBTRACT LAB (SIMULATION) ----------------
  if (section === 'sandbox') {
    const lineMax = difficulty === 'beginner' ? 10 : 20;

    const handleRandomSum = () => {
      playTapChime();
      if (op === 'add') {
        const a = Math.floor(Math.random() * (lineMax - 2)) + 1;
        const b = Math.floor(Math.random() * Math.max(1, lineMax - a)) + 1;
        setGroupA(a);
        setGroupB(b);
      } else {
        const a = Math.floor(Math.random() * (lineMax - 1)) + 2;
        const b = Math.floor(Math.random() * a) + 1;
        setGroupA(a);
        setGroupB(b);
      }
    };

    const equationSpoken =
      op === 'add'
        ? `${groupA} plus ${effectiveB} equals ${resultValue}`
        : `${groupA} minus ${effectiveB} equals ${resultValue}`;

    const equationExplainMl =
      op === 'add'
        ? `കൂട്ടൽ (+): ${groupA} ആപ്പിളും ${effectiveB} മാമ്പഴവും ഒരുമിച്ച് ചേർത്താൽ ആകെ ${resultValue} പഴങ്ങൾ കിട്ടും.`
        : `കുറയ്ക്കൽ (−): ${groupA} ആപ്പിളിൽ നിന്ന് ${effectiveB} എണ്ണം മാറ്റിയാൽ ബാക്കി ${resultValue} ആപ്പിളുകൾ ഉണ്ടാകും.`;

    const numberLineExplainMl =
      op === 'add'
        ? `സംഖ്യാരേഖ: ${groupA}-ൽ തുടങ്ങി ${effectiveB} ചാട്ടം മുന്നോട്ട് പോയാൽ ${resultValue}-ൽ എത്തും.`
        : `സംഖ്യാരേഖ: ${groupA}-ൽ തുടങ്ങി ${effectiveB} ചാട്ടം പിന്നോട്ട് പോയാൽ ${resultValue}-ൽ എത്തും.`;

    return (
      <div className="space-y-8 font-ui">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#5E6D62]">
              Samagra SCERT Class 1 Maths · Unit 3: Aami’s Birthday &amp; Unit 7: More and Less
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#142018] mt-0.5">
              Aami’s Birthday &amp; More/Less
              <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
                · കൂട്ടലും കുറയ്ക്കലും
              </span>
            </h1>
            <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
              യൂണിറ്റ് 3 (ആമിയുടെ പിറന്നാൾ) &amp; യൂണിറ്റ് 7 (കൂടുതൽ കുറവ്): കൂട്ടൽ (+) എന്നാൽ ചേർക്കൽ, കുറയ്ക്കൽ (−) എന്നാൽ മാറ്റൽ. താഴെ സംഖ്യകൾ മാറ്റി നോക്കാം!
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#ECEFE9] rounded-2xl self-start">
            <button
              type="button"
              onClick={() => {
                playTapChime();
                setOp('add');
              }}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                op === 'add'
                  ? 'bg-white text-[#15803D] shadow-xs'
                  : 'text-[#4B5A4F] hover:text-[#142018]'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>
                Addition (+) <span className="font-ml">· കൂട്ടൽ</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                playTapChime();
                setOp('sub');
              }}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                op === 'sub'
                  ? 'bg-white text-[#D97706] shadow-xs'
                  : 'text-[#4B5A4F] hover:text-[#142018]'
              }`}
            >
              <Minus className="w-4 h-4" />
              <span>
                Subtraction (−) <span className="font-ml">· കുറയ്ക്കൽ</span>
              </span>
            </button>
          </div>
        </div>

        {/* Two-Zone Sandbox Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8">
          {/* Left Zone: Interactive Visual Counters + Number Line */}
          <div className="lg:col-span-8 space-y-6">
            {/* Live Big Equation Banner + Dynamic Malayalam Explanation */}
            <div className="p-5 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-4 text-4xl sm:text-5xl font-bold tabular-nums">
                  <span className="text-[#15803D]">{groupA}</span>
                  <span className="text-[#546358]">{op === 'add' ? '+' : '−'}</span>
                  <span className="text-[#D97706]">{effectiveB}</span>
                  <span className="text-[#546358]">=</span>
                  <span className="text-[#0284C7]">{resultValue}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(equationSpoken, 'en-IN', speechRate)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span>Read Aloud</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playTapChime();
                      speakMalayalam(equationExplainMl, speechRate);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 bg-[#EAF5ED] hover:bg-[#D7EEDF] border border-[#C6E2CE] text-[#14532D] text-xs font-bold font-ml rounded-xl whitespace-nowrap cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    <span>മലയാളത്തിൽ</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRandomSum}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-white hover:bg-[#F1F5F1] border border-[#DCE2DC] text-[#28352B] text-sm font-semibold rounded-xl whitespace-nowrap cursor-pointer"
                  >
                    <Shuffle className="w-4 h-4 shrink-0" />
                    <span>Try Another</span>
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DCEADF] text-sm sm:text-[15px] font-semibold text-[#1D4A2C] font-ml leading-relaxed">
                {equationExplainMl}
              </div>
            </div>

            {/* Visual Fruit Counters */}
            {op === 'add' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FCFCF9] border border-[#E4E7E1] space-y-2.5">
                  <p className="text-xs font-bold text-[#15803D] tabular-nums">
                    Basket A: {groupA} Apples{' '}
                    <span className="font-ml font-semibold text-[#1D4A2C]">
                      · കൂട എ: {groupA} ആപ്പിൾ
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2 min-h-[60px]">
                    {Array.from({ length: groupA }).map((_, i) => (
                      <WordMotifSvg key={`a-${i}`} motif="apple" className="w-11 h-11" />
                    ))}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#FCFCF9] border border-[#E4E7E1] space-y-2.5">
                  <p className="text-xs font-bold text-[#D97706] tabular-nums">
                    Basket B: {effectiveB} Mangoes{' '}
                    <span className="font-ml font-semibold text-[#92400E]">
                      · കൂട ബി: {effectiveB} മാമ്പഴം
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2 min-h-[60px]">
                    {Array.from({ length: effectiveB }).map((_, i) => (
                      <WordMotifSvg key={`b-${i}`} motif="mango" className="w-11 h-11" />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-[#FCFCF9] border border-[#E4E7E1] space-y-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-[#4B5A4F] tabular-nums">
                    Start with {groupA} Apples · Take away {effectiveB} (faded) · {resultValue} left!
                  </p>
                  <p className="text-xs font-semibold text-[#1D4A2C] font-ml tabular-nums">
                    {groupA} ആപ്പിളിൽ തുടങ്ങാം · {effectiveB} എണ്ണം മാറ്റുന്നു · ബാക്കി {resultValue} ആപ്പിൾ!
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 min-h-[64px]">
                  {Array.from({ length: groupA }).map((_, i) => {
                    const takenAway = i >= groupA - effectiveB;
                    return (
                      <div
                        key={`sub-${i}`}
                        className={`relative transition-opacity ${
                          takenAway ? 'opacity-30' : 'opacity-100'
                        }`}
                      >
                        <WordMotifSvg motif="apple" className="w-12 h-12" />
                        {takenAway && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center text-[#DC2626] text-2xl font-bold"
                          >
                            ×
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Jumping Number Line Visualizer */}
            <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E6EAE4] space-y-2.5">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#546358]">
                  Number Line (Start at {groupA}, hop {op === 'add' ? 'forward' : 'back'}{' '}
                  {effectiveB} to land on {resultValue})
                </p>
                <p className="text-xs font-semibold text-[#1D4A2C] font-ml">
                  {numberLineExplainMl}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                {Array.from({ length: lineMax + 1 }).map((_, n) => {
                  const isStart = n === groupA;
                  const isEnd = n === resultValue;
                  const inJump =
                    op === 'add'
                      ? n > groupA && n <= resultValue
                      : n < groupA && n >= resultValue;
                  return (
                    <div
                      key={n}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold border transition-colors ${
                        isEnd
                          ? 'bg-[#0284C7] border-[#0369A1] text-white'
                          : isStart
                            ? 'bg-[#15803D] border-[#166534] text-white'
                            : inJump
                              ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                              : 'bg-white border-[#E2E6E0] text-[#546358]'
                      }`}
                    >
                      {n}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Zone: Tactile Stepper Controls */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-5 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-[#142018] block">
                    {op === 'add' ? 'First Number (A)' : 'Starting Number'}
                  </span>
                  <span className="text-xs font-semibold text-[#1E5631] font-ml block">
                    {op === 'add' ? 'ആദ്യ സംഖ്യ' : 'തുടങ്ങുന്ന സംഖ്യ'}
                  </span>
                </div>
                <span className="text-2xl font-bold text-[#15803D] tabular-nums">{groupA}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    setGroupA((v) => Math.max(op === 'sub' ? 1 : 0, v - 1));
                  }}
                  className="min-h-[48px] rounded-xl bg-white hover:bg-[#EEF6F0] border border-[#DCE2DC] flex items-center justify-center text-[#142018] cursor-pointer"
                  aria-label="Decrease first number"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    setGroupA((v) => Math.min(lineMax, v + 1));
                  }}
                  className="min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] flex items-center justify-center text-white cursor-pointer"
                  aria-label="Increase first number"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-[#142018] block">
                    {op === 'add' ? 'Add Number (B)' : 'Take Away'}
                  </span>
                  <span className="text-xs font-semibold text-[#92400E] font-ml block">
                    {op === 'add' ? 'കൂട്ടുന്ന സംഖ്യ' : 'കുറയ്ക്കുന്ന സംഖ്യ'}
                  </span>
                </div>
                <span className="text-2xl font-bold text-[#D97706] tabular-nums">
                  {effectiveB}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    setGroupB((v) => Math.max(0, v - 1));
                  }}
                  className="min-h-[48px] rounded-xl bg-white hover:bg-[#FEF3C7] border border-[#F3D89A] flex items-center justify-center text-[#142018] cursor-pointer"
                  aria-label="Decrease second number"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    const maxB = op === 'sub' ? groupA : Math.max(0, lineMax - groupA);
                    setGroupB((v) => Math.min(maxB, v + 1));
                  }}
                  className="min-h-[48px] rounded-xl bg-[#D97706] hover:bg-[#B45309] flex items-center justify-center text-white cursor-pointer"
                  aria-label="Increase second number"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- SECTION 4: SHAPES, SPATIAL & PATTERNS LAB ----------------
  if (section === 'shapes') {
    return (
      <div className="space-y-8 font-ui">
        <div>
          <p className="text-xs font-semibold text-[#5E6D62]">
            Samagra SCERT Class 1 Maths · Unit 2 &amp; 6: Friends in the Shelf · Unit 5: Fun with Shapes · Unit 4: Joyful Onam
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142018] mt-0.5">
            Shelf, Fun with Shapes &amp; Pookalam Patterns
            <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
              · അലമാരയിലെ കൂട്ടുകാർ, വരമേളം, ഓണപ്പൂക്കളം
            </span>
          </h1>
          <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
            യൂണിറ്റ് 2 &amp; 6-ലെ സ്ഥാന വാക്കുകൾ (അകത്ത്/പുറത്ത്), യൂണിറ്റ് 5 (വരമേളം)-ലെ രൂപങ്ങൾ, യൂണിറ്റ് 4 (ഓണവിശേഷം)-ലെ പൂക്കള ക്രമങ്ങൾ എന്നിവ പഠിക്കാം!
          </p>
        </div>

        {/* Samagra Unit 2 & Unit 6: Friends in the Shelf — Spatial Words */}
        <section className="bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-[#142018]">
              Unit 2 &amp; 6: Walk &amp; Friends in the Shelf — Spatial Words
              <span className="ml-2 text-base font-semibold text-[#15803D] font-ml">
                · അലമാരയിലെ കൂട്ടുകാർ (സ്ഥാനം)
              </span>
            </h2>
            <p className="text-sm text-[#284732] font-ml mt-0.5">
              ഓരോ കാർഡിലും തൊട്ട് അകത്ത്/പുറത്ത്, മുകളിൽ/താഴെ, മേൽ/അടിയിൽ, അടുത്ത്/അകലെ എന്നിവ കേട്ടു പഠിക്കൂ!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MATHS_SPATIAL_CARDS.map((card) => (
              <div
                key={card.id}
                className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E4E7E1] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <p className="text-base font-bold text-[#142018]">{card.pairEn}</p>
                  <p className="text-sm font-bold text-[#15803D] font-ml">{card.pairMl}</p>
                  <p className="text-xs text-[#4C5A50] leading-relaxed">{card.exampleEn}</p>
                  <p className="text-xs font-medium text-[#1D4A2C] font-ml leading-relaxed">
                    {card.exampleMl}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      playTapChime();
                      speakText(card.spokenEn, 'en-IN', speechRate);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] text-xs font-bold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>EN</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playTapChime();
                      speakMalayalam(card.spokenMl, speechRate);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#EAF5ED] hover:bg-[#D7EEDF] text-[#14532D] text-xs font-bold font-ml cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>മലയാളം</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Samagra Unit 5: Fun with Shapes (വരമേളം) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h2 className="text-xl font-bold text-[#142018]">
                Unit 5: Fun with Shapes (വരമേളം)
                <span className="ml-2 text-base font-semibold text-[#15803D] font-ml">
                  · വൃത്തം, സമചതുരം, ത്രികോണം, ചതുരം
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {MATHS_SHAPES.map((shape) => {
                const active = shape.id === activeShape.id;
                return (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => {
                      playTapChime();
                      setSelectedShapeId(shape.id);
                      speakText(shape.spoken, 'en-IN', speechRate);
                    }}
                    className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer ${
                      active
                        ? 'bg-[#EAF5ED] border-[#15803D] ring-1 ring-[#15803D]'
                        : 'bg-[#FAFAF7] border-[#E4E7E1] hover:border-[#A8C4AF]'
                    }`}
                  >
                    <ShapeGlyph shape={shape.id} className="w-16 h-16" />
                    <div className="text-center">
                      <span className="text-base font-bold text-[#142018] block">{shape.name}</span>
                      <span className="text-sm font-semibold text-[#15803D] font-ml block">
                        {shape.nameMl}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2] flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ShapeGlyph shape={activeShape.id} className="w-20 h-20" />
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(activeShape.spoken, 'en-IN', speechRate)}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold rounded-xl whitespace-nowrap cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span>Listen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playTapChime();
                      speakMalayalam(
                        `${activeShape.nameMl}. ${activeShape.explainMl} ${activeShape.rollSlideMl}. ഉദാഹരണങ്ങൾ: ${activeShape.examplesMl}.`,
                        speechRate
                      );
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#EAF5ED] border border-[#C6E2CE] text-[#14532D] text-xs font-bold font-ml rounded-xl whitespace-nowrap cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    <span>മലയാളത്തിൽ</span>
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-[#142018]">{activeShape.name}</h2>
                <p className="text-xl font-bold text-[#15803D] font-ml mt-0.5">
                  {activeShape.nameMl}
                </p>
              </div>

              <p className="rounded-xl bg-white border border-[#DCEADF] px-3.5 py-2.5 text-sm font-semibold text-[#1D4A2C] font-ml leading-relaxed">
                {activeShape.explainMl}
              </p>

              <div className="space-y-2 text-sm text-[#3E4F43] tabular-nums">
                <p>
                  <strong>Roll or Slide · <span className="font-ml">ഉരുളുമോ നിരങ്ങുമോ</span>:</strong>{' '}
                  {activeShape.rollSlideEn}
                  <span className="block text-[#1E5631] font-ml font-medium mt-0.5">
                    {activeShape.rollSlideMl}
                  </span>
                </p>
                <p>
                  <strong>Sides · <span className="font-ml">വശങ്ങൾ</span>:</strong> {activeShape.sides}{' '}
                  <span className="text-[#1E5631] font-ml font-medium">({activeShape.sidesMl})</span>
                </p>
                <p>
                  <strong>Corners · <span className="font-ml">മൂലകൾ</span>:</strong> {activeShape.corners}{' '}
                  <span className="text-[#1E5631] font-ml font-medium">({activeShape.cornersMl})</span>
                </p>
                <p>
                  <strong>Examples · <span className="font-ml">ഉദാഹരണങ്ങൾ</span>:</strong>{' '}
                  {activeShape.examples}
                  <span className="block text-[#1E5631] font-ml font-medium mt-0.5">
                    {activeShape.examplesMl}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Samagra Unit 4: Joyful Onam Pookalam Patterns */}
        <div className="bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#142018]">
                Unit 4: Joyful Onam — Complete the Pookalam Pattern
                <span className="ml-2 text-base font-semibold text-[#15803D] font-ml">
                  · ഓണപ്പൂക്കള ക്രമം (അടുത്ത രൂപം ഏതാണ്?)
                </span>
              </h2>
              <p className="text-sm text-[#546358]">{activePattern.hint}</p>
              <p className="text-sm font-semibold text-[#1D4A2C] font-ml">
                {activePattern.hintMl}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playTapChime();
                  speakMalayalam(activePattern.hintMl, speechRate);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EAF5ED] hover:bg-[#D7EEDF] border border-[#C6E2CE] text-[#14532D] text-xs font-bold font-ml rounded-xl whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>മലയാളത്തിൽ</span>
              </button>
              <span className="text-xs font-semibold text-[#5E6D62] tabular-nums">
                Pattern {(patternIdx % MATHS_PATTERNS.length) + 1} / {MATHS_PATTERNS.length}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 p-5 rounded-2xl bg-[#FAFAF7] border border-[#E6EAE4]">
            {activePattern.sequence.map((sh, i) => (
              <div
                key={i}
                className="w-16 h-16 rounded-2xl bg-white border border-[#E2E6E0] flex items-center justify-center"
              >
                <ShapeGlyph shape={sh} className="w-12 h-12" />
              </div>
            ))}
            <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-[#15803D] bg-[#EAF5ED] flex items-center justify-center">
              {patternSolved ? (
                <ShapeGlyph shape={activePattern.answer} className="w-12 h-12" />
              ) : (
                <span className="text-2xl font-bold text-[#15803D]">?</span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {activePattern.options.map((opt) => {
                const picked = patternPick === opt;
                const right = opt === activePattern.answer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setPatternPick(opt);
                      if (opt === activePattern.answer) {
                        if (!patternSolved) {
                          setPatternSolved(true);
                          onEarnStar();
                        }
                        playSuccessMelody();
                        speakText(`Great pattern! ${opt}!`, 'en-IN', speechRate);
                      } else {
                        playTryAgainTone();
                        speakText('Look at the pattern and try again!', 'en-IN', speechRate);
                      }
                    }}
                    className={`min-h-[68px] px-4 py-2 rounded-2xl border-2 flex items-center gap-2.5 transition-all cursor-pointer ${
                      picked && right
                        ? 'bg-[#DCFCE7] border-[#15803D]'
                        : picked && !right
                          ? 'bg-[#FEF2F2] border-[#DC2626]'
                          : 'bg-white border-[#DDE3DC] hover:border-[#15803D]'
                    }`}
                  >
                    <ShapeGlyph shape={opt} className="w-10 h-10" />
                    <div className="text-left">
                      <span className="text-base font-bold capitalize text-[#142018] block">
                        {opt}
                      </span>
                      <span className="text-xs font-semibold text-[#15803D] font-ml block">
                        {SHAPE_NAME_ML_BY_ID[opt]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                playTapChime();
                setPatternIdx((i) => (i + 1) % MATHS_PATTERNS.length);
                setPatternPick(null);
                setPatternSolved(false);
              }}
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold rounded-2xl whitespace-nowrap cursor-pointer"
            >
              <span>Next Pattern</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- SECTION 5: MATHS QUIZ GAME ----------------
  return (
    <div className="space-y-8 font-ui">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142018]">
            Maths Challenge
            <span className="ml-2.5 text-lg sm:text-xl font-semibold text-[#15803D] font-ml">
              · ഗണിത ക്വിസ്
            </span>
          </h1>
          <p className="text-sm sm:text-[15px] text-[#284732] font-ml mt-1">
            ചോദ്യം വായിച്ചോ കേട്ടോ ചിത്രങ്ങൾ എണ്ണി ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കൂ!
          </p>
          <p className="text-xs text-[#546358] mt-1 tabular-nums">
            Total Stars: <strong className="text-[#B45309]">{stars}</strong>
            <span aria-hidden="true" className="mx-2">·</span>
            Session Score: <strong className="text-[#15803D]">{sessionScore}</strong>
          </p>
        </div>
        <span className="text-xs font-semibold text-[#5E6D62] tabular-nums">
          Question {(quizIdx % quizPool.length) + 1} / {quizPool.length}
        </span>
      </div>

      <div className="bg-white border border-[#E4E7E1] rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="space-y-5 pb-6 border-b border-[#ECEFE9]">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#5E6D62]">
                Samagra SCERT Class 1 Maths · {currentQ.chapterTag}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#142018] text-balance">
                {currentQ.prompt}
              </h2>
              <p className="text-base sm:text-lg font-semibold text-[#1D4A2C] font-ml leading-relaxed">
                {currentQ.promptMl}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => speakText(currentQ.spoken, 'en-IN', speechRate)}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white text-base font-bold rounded-2xl whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-5 h-5 shrink-0" />
                <span>Listen</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapChime();
                  speakMalayalam(currentQ.promptMl, speechRate);
                }}
                className="inline-flex items-center gap-1.5 min-h-[48px] px-4 py-2.5 bg-[#EAF5ED] hover:bg-[#D7EEDF] border border-[#C6E2CE] text-[#14532D] text-sm font-bold font-ml rounded-2xl whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>മലയാളത്തിൽ</span>
              </button>
            </div>
          </div>

          {/* Visual Counters for Counting / Add / Subtract / Concept */}
          {currentQ.kind === 'count' && currentQ.countA && currentQ.motif && (
            <div className="flex flex-wrap gap-3 p-4 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2]">
              {Array.from({ length: currentQ.countA }).map((_, i) => (
                <WordMotifSvg key={i} motif={currentQ.motif!} className="w-14 h-14" />
              ))}
            </div>
          )}

          {currentQ.kind === 'add' && currentQ.countA && currentQ.countB && currentQ.motif && (
            <div className="flex flex-wrap items-center gap-4 p-4 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2]">
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: currentQ.countA }).map((_, i) => (
                  <WordMotifSvg key={`a-${i}`} motif={currentQ.motif!} className="w-12 h-12" />
                ))}
              </div>
              <span className="text-3xl font-bold text-[#15803D]">+</span>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: currentQ.countB }).map((_, i) => (
                  <WordMotifSvg key={`b-${i}`} motif={currentQ.motif!} className="w-12 h-12" />
                ))}
              </div>
            </div>
          )}

          {currentQ.kind === 'subtract' &&
            currentQ.countA &&
            currentQ.countB &&
            currentQ.motif && (
              <div className="flex flex-wrap gap-2.5 p-4 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2]">
                {Array.from({ length: currentQ.countA }).map((_, i) => {
                  const crossed = i >= currentQ.countA! - currentQ.countB!;
                  return (
                    <div key={i} className={`relative ${crossed ? 'opacity-30' : ''}`}>
                      <WordMotifSvg motif={currentQ.motif!} className="w-12 h-12" />
                      {crossed && (
                        <span className="absolute inset-0 flex items-center justify-center text-[#DC2626] text-2xl font-bold">
                          ×
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

          {currentQ.kind === 'shape' && currentQ.shapeTarget && (
            <div className="inline-flex p-5 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2]">
              <ShapeGlyph shape={currentQ.shapeTarget} className="w-24 h-24" />
            </div>
          )}

          {currentQ.kind === 'concept' && currentQ.motif && (
            <div className="inline-flex p-5 rounded-2xl bg-[#F7FAF7] border border-[#E1EAE2]">
              <WordMotifSvg motif={currentQ.motif} className="w-24 h-24" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {currentQ.choices.map((choice) => {
            const isPicked = pickedQuiz === choice;
            const isRight = choice === currentQ.answer;
            const mlShapeChoice = SHAPE_NAME_ML_BY_EN[choice];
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
                  setPickedQuiz(choice);
                  if (choice === currentQ.answer) {
                    if (!quizCorrect) {
                      setQuizCorrect(true);
                      setSessionScore((s) => s + 1);
                      onEarnStar();
                    }
                    playSuccessMelody();
                    speakText(`Awesome! The answer is ${choice}!`, 'en-IN', speechRate);
                  } else {
                    playTryAgainTone();
                    speakText('Good try! Count once more.', 'en-IN', speechRate);
                  }
                }}
                className={`min-h-[84px] px-6 py-5 rounded-2xl border-2 flex items-center justify-between gap-4 transition-all active:scale-[0.98] cursor-pointer tabular-nums ${cls}`}
              >
                <div className="text-left">
                  <span className="text-3xl font-bold block">{choice}</span>
                  {mlShapeChoice && (
                    <span className="text-sm font-semibold text-[#15803D] font-ml block mt-0.5">
                      {mlShapeChoice}
                    </span>
                  )}
                </div>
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
            {pickedQuiz && (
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
                      Super! You earned a star!{' '}
                      <span className="font-ml font-semibold">· മിടുക്കൻ / മിടുക്കി!</span>
                    </span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-5 h-5 text-[#D97706] shrink-0" />
                    <span>
                      Good try! Count again.{' '}
                      <span className="font-ml font-semibold">· ഒന്നുകൂടി എണ്ണി നോക്കൂ!</span>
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
              setPickedQuiz(null);
              setQuizCorrect(false);
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 bg-[#15803D] hover:bg-[#166534] text-white text-base font-bold rounded-2xl whitespace-nowrap cursor-pointer"
          >
            <span>Next Question</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
