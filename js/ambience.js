const MAX_GAIN = 0.65;
const FILTER_FREQUENCY = 950;
const FADE_SECONDS = 0.35;

export function createForestAmbience() {
  let audioContext;
  let filter;
  let gain;
  let noiseBuffer;
  let source;
  let stopTimer;
  let playing = false;
  let volume = 0.22;

  function initializeAudioGraph() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      throw new Error("Trình duyệt này không hỗ trợ Web Audio API.");
    }

    audioContext = new AudioContextConstructor();
    filter = audioContext.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = FILTER_FREQUENCY;
    filter.Q.value = 0.7;

    gain = audioContext.createGain();
    gain.gain.value = 0;
    filter.connect(gain);
    gain.connect(audioContext.destination);
    noiseBuffer = createPinkNoiseBuffer(audioContext);
  }

  async function start() {
    if (!audioContext) {
      initializeAudioGraph();
    }

    await audioContext.resume();
    window.clearTimeout(stopTimer);
    if (!source) {
      const nextSource = audioContext.createBufferSource();
      nextSource.buffer = noiseBuffer;
      nextSource.loop = true;
      nextSource.connect(filter);
      nextSource.onended = () => {
        nextSource.disconnect();
        if (source === nextSource) {
          source = null;
        }
      };
      source = nextSource;
      nextSource.start();
    }

    playing = true;
    const now = audioContext.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(volume * MAX_GAIN, now + FADE_SECONDS);
  }

  function stop() {
    if (!playing || !audioContext || !source) {
      return;
    }

    playing = false;
    const activeSource = source;
    const now = audioContext.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + FADE_SECONDS);
    stopTimer = window.setTimeout(() => {
      if (!playing && source === activeSource) {
        source = null;
        activeSource.stop();
      }
    }, FADE_SECONDS * 1000 + 30);
  }

  function setVolume(nextVolume) {
    volume = Math.min(1, Math.max(0, nextVolume));
    if (playing && audioContext) {
      const now = audioContext.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(volume * MAX_GAIN, now, 0.04);
    }
  }

  return {
    start,
    stop,
    setVolume,
    get isPlaying() {
      return playing;
    }
  };
}

function createPinkNoiseBuffer(audioContext) {
  const durationSeconds = 4;
  const frameCount = Math.floor(audioContext.sampleRate * durationSeconds);
  const buffer = audioContext.createBuffer(1, frameCount, audioContext.sampleRate);
  const samples = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let index = 0; index < frameCount; index += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    samples[index] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.25;
    b6 = white * 0.115926;
  }

  return buffer;
}
