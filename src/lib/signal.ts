/**
 * Shared, mutable state read by the WebGL scene every frame. Kept outside React
 * so DOM events (scroll, hover, microphone) can drive the scene without renders.
 */
export const scene = {
  /** Key of the current page: "prologue", a chapter slug, or "summary". */
  page: "prologue",
  /** 0..1, how far the reader has scrolled past the first screen of the page. */
  depth: 0,
  /** Target for the fly-through transition between chapters (0 = idle, 1 = leaving). */
  warp: 0,
  /** 0..1, smoothed loudness the ring reacts to. */
  level: 0,
  /** 8 band energies (0..1) for the particle halo. */
  bands: new Float32Array(8),
  /** Extra energy injected by UI interactions (hover, clicks). */
  boost: 0,
  mic: false,
  pointer: { x: 0, y: 0 },
};

let analyser: AnalyserNode | null = null;
let stream: MediaStream | null = null;
let ctx: AudioContext | null = null;
let data: Uint8Array<ArrayBuffer> | null = null;

export function pulse(amount = 0.6) {
  scene.boost = Math.min(1.5, scene.boost + amount);
}

export type MicState = "idle" | "starting" | "live" | "denied" | "unsupported";

let micState: MicState = "idle";
const listeners = new Set<() => void>();

function setMicState(s: MicState) {
  micState = s;
  listeners.forEach((l) => l());
}

export const micStore = {
  subscribe(cb: () => void) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  get: () => micState,
  server: (): MicState => "idle",
};

export async function startMic() {
  if (!navigator.mediaDevices?.getUserMedia) return setMicState("unsupported");
  setMicState("starting");
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  } catch {
    return setMicState("denied");
  }
  ctx = new AudioContext();
  const src = ctx.createMediaStreamSource(stream);
  analyser = ctx.createAnalyser();
  analyser.fftSize = 512;
  analyser.smoothingTimeConstant = 0.75;
  src.connect(analyser);
  data = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
  scene.mic = true;
  setMicState("live");
}

export function stopMic() {
  stream?.getTracks().forEach((t) => t.stop());
  ctx?.close();
  stream = null;
  ctx = null;
  analyser = null;
  data = null;
  scene.mic = false;
  setMicState("idle");
}

function noise(x: number) {
  return (Math.sin(x * 1.7) + Math.sin(x * 3.1 + 1.3) * 0.6 + Math.sin(x * 5.3 + 2.1) * 0.3) / 1.9;
}

/** Advance the signal one frame. Uses the microphone when live, otherwise a speech-like synthetic envelope. */
export function updateSignal(t: number) {
  scene.boost *= 0.95;
  let level: number;
  if (analyser && data) {
    analyser.getByteFrequencyData(data);
    const n = data.length;
    let sum = 0;
    for (let b = 0; b < 8; b++) {
      const from = Math.floor(Math.pow(b / 8, 1.8) * n * 0.6);
      const to = Math.max(from + 1, Math.floor(Math.pow((b + 1) / 8, 1.8) * n * 0.6));
      let e = 0;
      for (let i = from; i < to; i++) e += data[i];
      const v = e / (to - from) / 255;
      scene.bands[b] += (v - scene.bands[b]) * 0.3;
      sum += v;
    }
    level = Math.min(1, (sum / 8) * 2.4);
  } else {
    const syll = Math.max(0, noise(t * 2.3) * 0.5 + 0.5 - 0.35) / 0.65;
    level = 0.12 + syll * 0.28;
    for (let b = 0; b < 8; b++) {
      const v = Math.max(0, noise(t * (1.4 + b * 0.37) + b * 4.1) * 0.5 + 0.5) * (0.25 + syll * 0.5) * (1 - b * 0.06);
      scene.bands[b] += (v - scene.bands[b]) * 0.08;
    }
  }
  level = Math.min(1.4, level + scene.boost * 0.5);
  scene.level += (level - scene.level) * 0.12;
}
