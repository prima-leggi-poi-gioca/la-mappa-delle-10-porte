(function () {
  let audioContext = null;
  let enabled = true;

  function ensureAudioContext() {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return null;
    if (!audioContext) audioContext = new AudioContextCtor();
    if (audioContext.state === "suspended") audioContext.resume();
    return audioContext;
  }

  function tone(frequency, duration, options) {
    if (!enabled) return;
    const context = ensureAudioContext();
    if (!context) return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime + (options.delay || 0);

    oscillator.type = options.type || "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    if (options.endFrequency && options.endFrequency !== frequency) {
      oscillator.frequency.linearRampToValueAtTime(options.endFrequency, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(options.volume || 0.045, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  const patterns = {
    match: [
      { frequency: 560, duration: 0.06 },
      { frequency: 740, duration: 0.1, delay: 0.06 }
    ],
    place: [
      { frequency: 460, duration: 0.06 },
      { frequency: 620, duration: 0.08, delay: 0.05 }
    ],
    victory: [
      { frequency: 523, duration: 0.12 },
      { frequency: 659, duration: 0.12, delay: 0.12 },
      { frequency: 784, duration: 0.16, delay: 0.24 },
      { frequency: 1047, duration: 0.22, delay: 0.4 }
    ]
  };

  window.GameSounds = {
    play(name) {
      const notes = patterns[name] || patterns.match;
      notes.forEach(note => tone(note.frequency, note.duration, note));
    },
    setEnabled(value) {
      enabled = Boolean(value);
    },
    getEnabled() {
      return enabled;
    }
  };
})();
