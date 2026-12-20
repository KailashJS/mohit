/* Sound effects generated with the Web Audio API.
   You can change the notes, duration and volume below. No sound files needed. */
(function () {
  const KEY = "mohit-portfolio-sound";
  let enabled = true;
  try { enabled = localStorage.getItem(KEY) !== "off"; } catch (_) {}
  let context;
  const listeners = new Set();

  function announce() { listeners.forEach(fn => fn(enabled)); }
  function setEnabled(value) {
    enabled = Boolean(value);
    try { localStorage.setItem(KEY, enabled ? "on" : "off"); } catch (_) {}
    announce();
  }
  window.addEventListener("storage", e => {
    if (e.key === KEY) { enabled = e.newValue !== "off"; announce(); }
  });
  function play(kind) {
    if (!enabled) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!context) context = new Audio();
      const render = () => {
        if (!enabled) return;
        const melodies = {
          click: [[560, .045, 0, "sine", .045]],
          start: [[392, .13, 0, "triangle", .065], [523, .13, .10, "triangle", .065], [659, .20, .20, "triangle", .075]],
          jump: [[370, .13, 0, "triangle", .055, 750]],
          double: [[600, .12, 0, "triangle", .055, 1000]],
          seed: [[784, .09, 0, "sine", .075], [1047, .16, .075, "sine", .07]],
          pause: [[440, .075, 0, "sine", .05]],
          over: [[494, .13, 0, "triangle", .07], [392, .15, .11, "triangle", .065], [262, .28, .23, "triangle", .06]]
        };
        const now = context.currentTime + .012;
        for (const [frequency, duration, delay, wave, volume, endFrequency] of (melodies[kind] || melodies.click)) {
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          const t = now + delay;
          oscillator.type = wave;
          oscillator.frequency.setValueAtTime(frequency, t);
          if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, t + duration);
          gain.gain.setValueAtTime(.0001, t);
          gain.gain.exponentialRampToValueAtTime(volume, t + .012);
          gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(t);
          oscillator.stop(t + duration + .01);
        }
      };
      if (context.state === "suspended") context.resume().then(render).catch(() => {});
      else render();
    } catch (_) { /* Audio is optional; playback must never break the website. */ }
  }
  function bindToggle(button) {
    function update() {
      button.textContent = enabled ? "🔊 Sound on" : "🔇 Sound off";
      button.setAttribute("aria-pressed", String(enabled));
    }
    listeners.add(update);
    update();
    button.addEventListener("click", () => {
      setEnabled(!enabled);
      if (enabled) play("click");
    });
  }
  window.MohitSound = { play, setEnabled, bindToggle, isEnabled: () => enabled };
})();
