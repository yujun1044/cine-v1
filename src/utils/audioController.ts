import { AudioMode } from '../types';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return w.AudioContext || w.webkitAudioContext || null;
}

/**
 * Safely plays synthesized spatial acoustic preview strictly inside a user interaction handler.
 * Never throws or emits unhandled NotAllowedError rejections when autoplay is restricted.
 */
export async function playAcousticPreviewTone(mode: AudioMode): Promise<boolean> {
  const AudioCtx = getAudioContextConstructor();
  if (!AudioCtx) return false;

  try {
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new AudioCtx();
    }

    if (sharedAudioCtx.state === 'suspended') {
      await sharedAudioCtx.resume();
    }

    if (sharedAudioCtx.state !== 'running') {
      return false;
    }

    const ctx = sharedAudioCtx;

    if (mode === 'atmos') {
      const freqs = [220, 330, 440, 660];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        if (pan) {
          pan.pan.setValueAtTime(idx % 2 === 0 ? -0.8 : 0.8, ctx.currentTime);
        }

        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12 / freqs.length, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);

        if (pan) {
          osc.connect(pan);
          pan.connect(gain);
        } else {
          osc.connect(gain);
        }
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.05);
        osc.stop(ctx.currentTime + 1.0);
      });
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * Safe wrapper for HTMLMediaElement.play() to prevent uncaught NotAllowedError promises.
 */
export async function safePlayMediaElement(
  element: HTMLMediaElement | null | undefined
): Promise<boolean> {
  if (!element) return false;
  try {
    const playPromise = element.play();
    if (playPromise && typeof playPromise.then === 'function') {
      await playPromise;
    }
    return true;
  } catch {
    return false;
  }
}
