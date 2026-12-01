// Browser Smart TV Casting (W3C Presentation API), Fullscreen TV Mode & Device Guidance

export interface PresentationConnectionLike {
  id: string;
  state: 'connecting' | 'connected' | 'closed' | 'terminated';
  terminate: () => void;
  close: () => void;
  send: (data: string) => void;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
}

interface PresentationAvailabilityLike {
  value: boolean;
  addEventListener: (type: 'change', listener: () => void) => void;
  removeEventListener: (type: 'change', listener: () => void) => void;
}

interface PresentationRequestConstructor {
  new (urls: string | string[]): {
    start: () => Promise<PresentationConnectionLike>;
    getAvailability: () => Promise<PresentationAvailabilityLike>;
  };
}

function getPresentationRequestCtor(): PresentationRequestConstructor | null {
  if (typeof window === 'undefined') return null;
  const ctor = (
    window as unknown as { PresentationRequest?: PresentationRequestConstructor }
  ).PresentationRequest;
  return typeof ctor === 'function' ? ctor : null;
}

export function isPresentationApiSupported(): boolean {
  return getPresentationRequestCtor() !== null;
}

export function getTvUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('tv', '1');
    return url.toString();
  } catch {
    return window.location.href;
  }
}

export function isInitialTvMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const url = new URL(window.location.href);
    return url.searchParams.get('tv') === '1';
  } catch {
    return false;
  }
}

export async function checkCastDisplaysAvailable(
  url: string
): Promise<'available' | 'none' | 'unsupported'> {
  const Ctor = getPresentationRequestCtor();
  if (!Ctor) return 'unsupported';
  try {
    const req = new Ctor([url]);
    const availability = await req.getAvailability();
    return availability.value ? 'available' : 'none';
  } catch {
    // Some browsers or sandboxed iframes restrict getAvailability even if start() or system cast works
    return 'none';
  }
}

export interface CastStartResult {
  ok: boolean;
  connection?: PresentationConnectionLike;
  reason?: 'unsupported' | 'cancelled' | 'no-devices' | 'blocked';
  message?: string;
}

export async function startSmartTvCast(url: string): Promise<CastStartResult> {
  const Ctor = getPresentationRequestCtor();
  if (!Ctor) {
    return {
      ok: false,
      reason: 'unsupported',
      message:
        'Direct browser casting is not available on this browser. Use Screen Mirroring (AirPlay / Smart View) or open the TV link on your Smart TV.',
    };
  }

  try {
    const request = new Ctor([url]);
    const connection = await request.start();
    return { ok: true, connection };
  } catch (err) {
    const name = err instanceof Error ? err.name : '';
    if (name === 'AbortError') {
      return {
        ok: false,
        reason: 'cancelled',
        message: 'Cast picker was closed before selecting a TV.',
      };
    }
    if (name === 'NotFoundError') {
      return {
        ok: false,
        reason: 'no-devices',
        message:
          'No Chromecast or Cast-enabled Smart TV was found on the same Wi-Fi network. You can still use TV Fullscreen Mode with Screen Mirroring or scan the QR code on your TV.',
      };
    }
    return {
      ok: false,
      reason: 'blocked',
      message:
        'Direct casting is restricted in this embedded view. Open the website directly in Chrome/Safari or use your device Screen Mirroring / Smart TV browser.',
    };
  }
}

export function isFullscreenActive(): boolean {
  if (typeof document === 'undefined') return false;
  return Boolean(
    document.fullscreenElement ||
      (document as unknown as { webkitFullscreenElement?: Element })
        .webkitFullscreenElement
  );
}

export async function enterFullscreen(): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  try {
    const el = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    if (el.requestFullscreen) {
      await el.requestFullscreen();
      return true;
    }
    if (el.webkitRequestFullscreen) {
      await el.webkitRequestFullscreen();
      return true;
    }
  } catch {
    // Fullscreen can be restricted in some embedded iframes; TV layout mode still works cleanly
  }
  return false;
}

export async function exitFullscreen(): Promise<void> {
  if (typeof document === 'undefined') return;
  try {
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    if (doc.fullscreenElement && doc.exitFullscreen) {
      await doc.exitFullscreen();
    } else if (doc.webkitExitFullscreen) {
      await doc.webkitExitFullscreen();
    }
  } catch {
    // Ignore exit errors
  }
}

export type DevicePlatform = 'ios' | 'android' | 'desktop';

export function detectPlatform(): DevicePlatform {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}
