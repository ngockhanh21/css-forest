const MAX_GAIN = 0.65;
const BIRD_PEAK_GAIN = 0.15;
const ATTACK_SECONDS = 0.02;
const FADE_SECONDS = 0.35;

export function createForestAmbience() {
  let audioContext;
  let masterGain;
  let birdBus;
  let windFilter;
  let windGain;
  let windSource;
  let windBuffer;
  let schedulerTimer = null;
  let stopTimer = null;
  const responseTimers = new Set();
  let playing = false;
  let volume = 0.22;

  function initializeAudioGraph() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      throw new Error("Trình duyệt này không hỗ trợ Web Audio API.");
    }

    audioContext = new AudioContextConstructor();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioContext.destination);

    birdBus = audioContext.createGain();
    birdBus.gain.value = 1;
    birdBus.connect(masterGain);

    windFilter = audioContext.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.value = 800;
    windFilter.Q.value = 0.7;

    windGain = audioContext.createGain();
    windGain.gain.value = BIRD_PEAK_GAIN * 0.08;
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    windBuffer = createPinkNoiseBuffer(audioContext);
  }

  function startWind() {
    if (windSource) {
      return;
    }

    const source = audioContext.createBufferSource();
    source.buffer = windBuffer;
    source.loop = true;
    source.connect(windFilter);
    source.onended = () => {
      source.disconnect();
      if (windSource === source) {
        windSource = null;
      }
    };
    windSource = source;
    source.start();
  }

  function scheduleBirdCall(startAt = audioContext.currentTime) {
    const panner = typeof audioContext.createStereoPanner === "function"
      ? audioContext.createStereoPanner()
      : audioContext.createGain();
    if ("pan" in panner) {
      panner.pan.value = randomBetween(-0.7, 0.7);
    }
    panner.connect(birdBus);

    const callType = Math.floor(Math.random() * 3);
    let notes;
    if (callType === 0) {
      notes = [{ startAt, frequency: 2000, style: "chirp", duration: 0.28 }];
    } else if (callType === 1) {
      notes = [{
        startAt,
        frequency: randomBetween(2400, 3500),
        style: "warble",
        duration: randomBetween(0.38, 0.55)
      }];
    } else {
      const noteCount = Math.random() < 0.5 ? 2 : 3;
      const firstFrequency = randomBetween(2500, 4000);
      notes = Array.from({ length: noteCount }, (_, index) => ({
        startAt: startAt + index * 0.14,
        frequency: firstFrequency * Math.pow(0.88, index),
        style: "call",
        duration: 0.24
      }));
    }

    let remainingNotes = notes.length;
    for (const note of notes) {
      scheduleBirdNote(note, panner, () => {
        remainingNotes -= 1;
        if (remainingNotes === 0) {
          panner.disconnect();
        }
      });
    }
  }

  function scheduleBirdNote(note, output, onEnded) {
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    const startAt = note.startAt;
    const endAt = startAt + note.duration;
    const peak = randomBetween(BIRD_PEAK_GAIN * 0.55, BIRD_PEAK_GAIN);
    const decay = randomBetween(0.1, 0.25);
    const decayAt = Math.min(startAt + decay, endAt - 0.025);

    oscillator.type = Math.random() < 0.8 ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(note.frequency, startAt);
    if (note.style === "chirp") {
      oscillator.frequency.exponentialRampToValueAtTime(3600, startAt + 0.12);
    }

    envelope.gain.setValueAtTime(0.0001, startAt);
    envelope.gain.linearRampToValueAtTime(peak, startAt + ATTACK_SECONDS);
    envelope.gain.exponentialRampToValueAtTime(peak * 0.35, decayAt);
    envelope.gain.exponentialRampToValueAtTime(0.0001, endAt);
    oscillator.connect(envelope);
    envelope.connect(output);

    let lfo;
    let lfoDepth;
    if (note.style === "warble") {
      lfo = audioContext.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = randomBetween(28, 38);
      lfoDepth = audioContext.createGain();
      lfoDepth.gain.value = randomBetween(85, 170);
      lfo.connect(lfoDepth);
      lfoDepth.connect(oscillator.frequency);
      lfo.onended = () => {
        lfo.disconnect();
        lfoDepth.disconnect();
      };
      lfo.start(startAt);
      lfo.stop(endAt);
    }

    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
      onEnded();
    };
    oscillator.start(startAt);
    oscillator.stop(endAt);
  }

  function scheduleNextCall() {
    if (!playing) {
      return;
    }

    schedulerTimer = window.setTimeout(() => {
      schedulerTimer = null;
      if (!playing) {
        return;
      }

      scheduleBirdCall();
      if (Math.random() < 0.24) {
        let responseTimer;
        responseTimer = window.setTimeout(() => {
          responseTimers.delete(responseTimer);
          if (playing) {
            scheduleBirdCall();
          }
        }, randomBetween(260, 620));
        responseTimers.add(responseTimer);
      }
      scheduleNextCall();
    }, randomBetween(1200, 4000));
  }

  async function start() {
    if (!audioContext) {
      initializeAudioGraph();
    }

    await audioContext.resume();
    if (playing) {
      return;
    }
    if (stopTimer !== null) {
      window.clearTimeout(stopTimer);
      stopTimer = null;
    }

    startWind();
    playing = true;
    scheduleBirdCall(audioContext.currentTime + 0.04);

    const now = audioContext.currentTime;
    holdGainAtCurrentTime(masterGain.gain, now);
    masterGain.gain.linearRampToValueAtTime(volume * MAX_GAIN, now + FADE_SECONDS);
    scheduleNextCall();
  }

  function stop() {
    if (!playing || !audioContext) {
      return;
    }

    playing = false;
    if (schedulerTimer !== null) {
      window.clearTimeout(schedulerTimer);
      schedulerTimer = null;
    }
    for (const timer of responseTimers) {
      window.clearTimeout(timer);
    }
    responseTimers.clear();

    const now = audioContext.currentTime;
    holdGainAtCurrentTime(masterGain.gain, now);
    masterGain.gain.linearRampToValueAtTime(0, now + FADE_SECONDS);
    const activeWind = windSource;
    if (activeWind) {
      stopTimer = window.setTimeout(() => {
        stopTimer = null;
        if (!playing && windSource === activeWind) {
          windSource = null;
          activeWind.stop();
        }
      }, FADE_SECONDS * 1000 + 30);
    }
  }

  function setVolume(nextVolume) {
    volume = Math.min(1, Math.max(0, nextVolume));
    if (playing && audioContext) {
      const now = audioContext.currentTime;
      holdGainAtCurrentTime(masterGain.gain, now);
      masterGain.gain.setTargetAtTime(volume * MAX_GAIN, now, 0.04);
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

function holdGainAtCurrentTime(gain, time) {
  if (typeof gain.cancelAndHoldAtTime === "function") {
    gain.cancelAndHoldAtTime(time);
    return;
  }

  gain.cancelScheduledValues(time);
  gain.setValueAtTime(gain.value, time);
}

function randomBetween(minimum, maximum) {
  return minimum + Math.random() * (maximum - minimum);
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
