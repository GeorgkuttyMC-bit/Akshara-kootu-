import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Cast,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Maximize2,
  Minimize2,
  Share2,
  Tv,
  Wifi,
  X,
} from 'lucide-react';
import {
  checkCastDisplaysAvailable,
  detectPlatform,
  getTvUrl,
  isPresentationApiSupported,
  startSmartTvCast,
  type PresentationConnectionLike,
} from '../utils/cast';
import { playSuccessMelody, playTapChime } from '../utils/audio';

interface CastModalProps {
  isOpen: boolean;
  onClose: () => void;
  tvMode: boolean;
  onToggleTvMode: (enable: boolean) => void;
  activeConnection: PresentationConnectionLike | null;
  onConnectionChange: (conn: PresentationConnectionLike | null) => void;
}

export function CastModal({
  isOpen,
  onClose,
  tvMode,
  onToggleTvMode,
  activeConnection,
  onConnectionChange,
}: CastModalProps) {
  const [qrSvg, setQrSvg] = useState<string>('');
  const [availability, setAvailability] = useState<'checking' | 'available' | 'none' | 'unsupported'>('checking');
  const [castingBusy, setCastingBusy] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<'info' | 'success'>('info');
  const [copied, setCopied] = useState<boolean>(false);

  const tvUrl = getTvUrl();
  const platform = detectPlatform();
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!isOpen) return;
    setStatusMessage(null);

    if (tvUrl) {
      QRCode.toDataURL(tvUrl, {
        width: 196,
        margin: 1,
        color: {
          dark: '#142018',
          light: '#FFFFFF',
        },
      })
        .then((dataUrl) => setQrSvg(dataUrl))
        .catch(() => setQrSvg(''));
    }

    if (!isPresentationApiSupported()) {
      setAvailability('unsupported');
      return;
    }

    setAvailability('checking');
    checkCastDisplaysAvailable(tvUrl).then((res) => {
      setAvailability(res);
    });
  }, [isOpen, tvUrl]);

  if (!isOpen) return null;

  const handleCastNow = async () => {
    playTapChime();
    setCastingBusy(true);
    setStatusMessage(null);

    const result = await startSmartTvCast(tvUrl);
    setCastingBusy(false);

    if (result.ok && result.connection) {
      playSuccessMelody();
      onConnectionChange(result.connection);
      setStatusKind('success');
      setStatusMessage('Connected! Aksharakoodu is now casting on your Smart TV.');
    } else if (result.message) {
      setStatusKind('info');
      setStatusMessage(result.message);
    }
  };

  const handleStopCast = () => {
    playTapChime();
    try {
      activeConnection?.terminate();
    } catch {
      try {
        activeConnection?.close();
      } catch {
        // ignore
      }
    }
    onConnectionChange(null);
    setStatusKind('info');
    setStatusMessage('Disconnected from Smart TV.');
  };

  const handleCopyLink = async () => {
    playTapChime();
    try {
      await navigator.clipboard.writeText(tvUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusKind('info');
      setStatusMessage('Copy failed — you can select and copy the URL shown below.');
    }
  };

  const handleShare = async () => {
    if (!canShare) return;
    playTapChime();
    try {
      await navigator.share({
        title: 'അക്ഷരക്കൂട് — Class 1 Malayalam (TV Mode)',
        text: 'Open Aksharakoodu on your Smart TV browser',
        url: tvUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  const platformSteps =
    platform === 'ios'
      ? [
          'Connect your iPhone/iPad and Smart TV to the same Wi-Fi network.',
          'Swipe down from the top-right corner to open Control Center and tap Screen Mirroring (AirPlay).',
          'Select your Smart TV, then turn on TV Big-Screen Mode below for sofa-friendly Malayalam text.',
        ]
      : platform === 'android'
        ? [
            'Connect your phone and Smart TV / Chromecast to the same Wi-Fi network.',
            'Tap "Cast to Smart TV" above — or swipe down from the top of your phone and tap Cast / Smart View.',
            'Turn on TV Big-Screen Mode below for crisp full-screen reading on the TV.',
          ]
        : [
            'Make sure your computer and Smart TV / Chromecast share the same Wi-Fi network.',
            'Click "Cast to Smart TV" above — or in Chrome/Edge open menu (⋮) → Cast, save, and share → Cast.',
            'Enable TV Big-Screen Mode below so letters and stories scale clearly across the living room.',
          ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#142018]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cast-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#DCE2DC] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-xl font-ui">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#ECEFE9]">
          <div className="space-y-1">
            <h2
              id="cast-modal-title"
              className="text-xl font-bold text-[#142018] flex items-center gap-2.5"
            >
              <Tv className="w-5 h-5 text-[#15803D] shrink-0" />
              <span>ടിവിയിൽ കാണാം · Cast to Smart TV</span>
            </h2>
            <p className="text-sm text-[#546358]">
              Cast Aksharakoodu to a Chromecast, Google TV, AirPlay TV, or Smart TV browser for big-screen learning.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cast to Smart TV dialog"
            className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-[#475449] hover:bg-[#F2F5F2] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Option 1: Direct Smart TV Cast + Big-Screen TV Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Direct Cast Card */}
          <div className="p-5 rounded-2xl bg-[#F7FAF7] border border-[#DCE8DD] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#142018]">
                  Wireless Smart TV Cast
                </h3>
                <Wifi className="w-4 h-4 text-[#15803D] shrink-0" />
              </div>
              <p className="text-xs text-[#546358] leading-relaxed">
                {activeConnection
                  ? 'Currently casting Aksharakoodu to your connected TV display.'
                  : availability === 'available'
                    ? 'Smart TV / Chromecast detected on your Wi-Fi network.'
                    : availability === 'unsupported'
                      ? 'Use your device AirPlay / Smart View mirroring or the TV browser QR code below.'
                      : 'Sends Aksharakoodu directly to Chromecast or Android/Google TV on the same Wi-Fi.'}
              </p>
            </div>

            {activeConnection ? (
              <button
                type="button"
                onClick={handleStopCast}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <Cast className="w-4 h-4 shrink-0" />
                <span>Stop Casting</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCastNow}
                disabled={castingBusy}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <Cast className="w-4 h-4 shrink-0" />
                <span>
                  {castingBusy ? 'Searching for TVs...' : 'Cast to Smart TV'}
                </span>
              </button>
            )}
          </div>

          {/* TV Big-Screen Mode Card */}
          <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-[#E4E7E1] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#142018]">
                  TV Big-Screen Mode
                </h3>
                <Tv className="w-4 h-4 text-[#0284C7] shrink-0" />
              </div>
              <p className="text-xs text-[#546358] leading-relaxed">
                Expands to full screen with larger Malayalam letters, clear sofa-distance contrast, and TV remote / arrow-key navigation.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                playTapChime();
                onToggleTvMode(!tvMode);
                if (!tvMode) {
                  onClose();
                }
              }}
              className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-bold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                tvMode
                  ? 'bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] border border-[#7DD3FC]'
                  : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
              }`}
            >
              {tvMode ? (
                <>
                  <Minimize2 className="w-4 h-4 shrink-0" />
                  <span>Exit TV Mode</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 shrink-0" />
                  <span>Enter TV Fullscreen Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Status feedback from cast attempt */}
        {statusMessage && (
          <div
            role="status"
            className={`flex items-start gap-2.5 px-4 py-3 rounded-2xl text-xs leading-relaxed border ${
              statusKind === 'success'
                ? 'bg-[#ECFDF3] border-[#BBF7D0] text-[#14532D]'
                : 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
            }`}
          >
            {statusKind === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            ) : (
              <Info className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            )}
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Option 2: Open Directly on Smart TV Browser via QR or Link */}
        <div className="p-5 rounded-2xl bg-[#FAFAF7] border border-[#E4E7E1] flex flex-col sm:flex-row items-center gap-5">
          <div className="w-36 h-36 rounded-2xl bg-white border border-[#DCE2DC] p-2 flex items-center justify-center shrink-0">
            {qrSvg ? (
              <img
                src={qrSvg}
                alt="QR code to open Aksharakoodu in TV Mode"
                className="w-full h-full object-contain"
              />
            ) : (
              <Tv className="w-10 h-10 text-[#94A39A]" />
            )}
          </div>

          <div className="flex-1 space-y-3 w-full">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#142018]">
                Open on Any Smart TV Browser (LG, Samsung, Android TV, Fire TV)
              </h3>
              <p className="text-xs text-[#546358]">
                Scan this QR code or open the TV link on your Smart TV&apos;s built-in web browser. It automatically starts in Big-Screen TV Mode.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={tvUrl}
                aria-label="Smart TV link"
                onFocus={(e) => e.currentTarget.select()}
                className="flex-1 min-w-0 px-3 py-2 text-xs bg-white border border-[#DCE2DC] rounded-xl text-[#28352B] font-mono truncate"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 bg-white hover:bg-[#F1F5F1] border border-[#DCE2DC] rounded-xl text-xs font-semibold text-[#1C241E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803D]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
              {canShare && (
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share TV link"
                  className="inline-flex items-center justify-center w-10 h-[38px] bg-white hover:bg-[#F1F5F1] border border-[#DCE2DC] rounded-xl text-[#1C241E] shrink-0 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Step-by-step Mirroring Guide tailored to the user's device */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold text-[#4B5A4F]">
            Quick Mirroring Guide ({platform === 'ios' ? 'iPhone / iPad AirPlay' : platform === 'android' ? 'Android Cast / Smart View' : 'Laptop / Desktop Cast'})
          </h3>
          <ol className="space-y-1.5 text-xs text-[#546358] list-decimal list-inside">
            {platformSteps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#ECEFE9] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 bg-[#ECEFE9] hover:bg-[#DFE5DF] text-[#1C241E] text-sm font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
