/* =========================================================
   0. Automatic Phone / Mobile Viewport Detection
   ========================================================= */
function syncResponsiveMode() {
  const isPhoneViewport = window.matchMedia('(max-width: 768px)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  document.documentElement.classList.toggle('is-mobile-view', isPhoneViewport);
  document.documentElement.classList.toggle('is-touch-device', isTouchDevice);
}

syncResponsiveMode();
window.addEventListener('resize', syncResponsiveMode, { passive: true });
window.addEventListener('orientationchange', syncResponsiveMode, { passive: true });

/* =========================================================
   1. Footer Year & Mobile Navigation Toggle
   ========================================================= */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('is-open') &&
      !navLinks.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* =========================================================
   2. Startup Boot Screen, Stadium Audio & Voiceover
   ========================================================= */
const bootSplash = document.getElementById('bootSplash');
const splashGateWrap = document.getElementById('splashGateWrap');
const splashGate = document.getElementById('splashGate');
const enableAudioBtn = document.getElementById('enableAudioBtn');
const muteAudioBtn = document.getElementById('muteAudioBtn');
const enterWorldBtn = document.getElementById('enterWorldBtn');
const gateChannelTag = document.getElementById('gateChannelTag');
const gateStatusFoot = document.getElementById('gateStatusFoot');
const splashFill = document.getElementById('splashFill');
const splashStatus = document.getElementById('splashStatus');
const splashPercent = document.getElementById('splashPercent');
const splashSkipBtn = document.getElementById('splashSkipBtn');

let selectedAudioMode = true;
let bootSequenceStarted = false;
let bootDismissed = false;
let bootRafId = null;
let speechTimerA = null;
let speechTimerB = null;
let speechMonitorTimer = null;
let speechFallbackTimer = null;
let speechSessionLocked = false;
let loaderCompleted = false;
let voiceCompleted = false;
let voiceFinishedAt = null;
let sharedAudioCtx = null;

function tryCompleteBoot() {
  if (bootDismissed) return;
  if (loaderCompleted && voiceCompleted) {
    setTimeout(dismissSplash, 300);
  }
}

function markVoiceComplete() {
  if (voiceCompleted) return;
  voiceCompleted = true;
  voiceFinishedAt = performance.now();
  clearInterval(speechMonitorTimer);
  clearTimeout(speechFallbackTimer);
  tryCompleteBoot();
}

function getSharedAudioContext() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioContextClass();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch (err) {
    return null;
  }
}

function pickBroadcastVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const preferredNames = [
    'google uk english male',
    'daniel',
    'ryan',
    'george',
    'arthur',
    'oliver',
    'microsoft george',
    'microsoft ryan',
    'microsoft david',
    'alex'
  ];

  for (const target of preferredNames) {
    const match = voices.find((v) => v.name.toLowerCase().includes(target));
    if (match) return match;
  }

  const ukMale = voices.find(
    (v) =>
      v.lang.toLowerCase().startsWith('en-gb') &&
      !/female|kate|serena|martha|stephanie|libby|maisie/i.test(v.name)
  );
  if (ukMale) return ukMale;

  const enVoice = voices.find(
    (v) =>
      v.lang.toLowerCase().startsWith('en') &&
      !/female|zira|hazel|susan|aria|jenny|samantha|victoria/i.test(v.name)
  );
  return enVoice || voices.find((v) => v.lang.toLowerCase().startsWith('en')) || voices[0];
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

function playStadiumIntroAudio() {
  const ctx = getSharedAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const chordFreqs = [110, 164.81, 220];
    chordFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq * 0.96, now + 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.55);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(240, now + 0.04);
      filter.frequency.exponentialRampToValueAtTime(1450, now + 0.65);
      filter.frequency.exponentialRampToValueAtTime(380, now + 1.55);

      gain.gain.setValueAtTime(0.0001, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.48);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + 0.04);
      osc.stop(now + 1.7);
    });

    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(116, now + 0.46);
    subOsc.frequency.exponentialRampToValueAtTime(38, now + 1.05);

    subGain.gain.setValueAtTime(0.0001, now + 0.46);
    subGain.gain.exponentialRampToValueAtTime(0.24, now + 0.5);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);

    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now + 0.46);
    subOsc.stop(now + 1.3);
  } catch (err) {
    // Gracefully ignore audio errors
  }
}

function playSubHarmonicVoiceBed() {
  const ctx = getSharedAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(65.41, now);
    osc.frequency.exponentialRampToValueAtTime(55.0, now + 1.65);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(210, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.75);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.8);
  } catch (err) {
    // Gracefully ignore audio errors
  }
}

function speakVideoSignatureLine() {
  if (speechSessionLocked || bootDismissed || !('speechSynthesis' in window)) {
    markVoiceComplete();
    return;
  }
  speechSessionLocked = true;

  try {
    window.speechSynthesis.cancel();
    const voice = pickBroadcastVoice();
    let partTwoSpoken = false;

    const partOne = new SpeechSynthesisUtterance("It's");
    partOne.rate = 0.88;
    partOne.pitch = 0.72;
    partOne.volume = 1.0;
    if (voice) partOne.voice = voice;

    const partTwo = new SpeechSynthesisUtterance('in the code.');
    partTwo.rate = 0.92;
    partTwo.pitch = 0.68;
    partTwo.volume = 1.0;
    if (voice) partTwo.voice = voice;

    partTwo.onstart = () => {
      clearInterval(speechMonitorTimer);
      const partTwoStart = performance.now();
      speechMonitorTimer = setInterval(() => {
        if (bootDismissed) {
          clearInterval(speechMonitorTimer);
          return;
        }
        const elapsedSincePartTwo = performance.now() - partTwoStart;
        if (elapsedSincePartTwo > 450 && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
          markVoiceComplete();
        }
      }, 80);

      clearTimeout(speechFallbackTimer);
      speechFallbackTimer = setTimeout(markVoiceComplete, 2800);
    };

    partTwo.onend = markVoiceComplete;
    partTwo.onerror = markVoiceComplete;

    window.__bootUtteranceA = partOne;
    window.__bootUtteranceB = partTwo;

    const triggerPartTwo = () => {
      if (bootDismissed || partTwoSpoken) return;
      partTwoSpoken = true;
      clearTimeout(speechTimerB);
      speechTimerB = setTimeout(() => {
        if (!bootDismissed) {
          window.speechSynthesis.speak(partTwo);
          clearTimeout(speechFallbackTimer);
          speechFallbackTimer = setTimeout(markVoiceComplete, 3000);
        }
      }, 230);
    };

    partOne.onend = triggerPartTwo;
    partOne.onerror = triggerPartTwo;

    playSubHarmonicVoiceBed();
    window.speechSynthesis.speak(partOne);

    speechTimerB = setTimeout(triggerPartTwo, 920);
  } catch (err) {
    markVoiceComplete();
  }
}

function selectAudioMode(withSound) {
  selectedAudioMode = Boolean(withSound);

  if (enableAudioBtn) {
    enableAudioBtn.classList.toggle('is-selected', selectedAudioMode);
    enableAudioBtn.setAttribute('aria-pressed', String(selectedAudioMode));
  }
  if (muteAudioBtn) {
    muteAudioBtn.classList.toggle('is-selected', !selectedAudioMode);
    muteAudioBtn.setAttribute('aria-pressed', String(!selectedAudioMode));
  }
  if (splashGate) {
    splashGate.setAttribute('data-preview', selectedAudioMode ? 'sound' : 'mute');
  }
  if (gateChannelTag) {
    gateChannelTag.textContent = selectedAudioMode
      ? 'CHANNEL: FULL ACOUSTICS'
      : 'CHANNEL: SILENT STEALTH';
  }
  if (gateStatusFoot) {
    gateStatusFoot.textContent = selectedAudioMode
      ? 'ARMED // STADIUM HIT + VOICEOVER'
      : 'ARMED // ZERO AUDIO OUTPUT';
  }
}

function dismissSplash() {
  if (!bootSplash || bootDismissed) return;
  bootDismissed = true;

  if (bootRafId) {
    cancelAnimationFrame(bootRafId);
    bootRafId = null;
  }
  clearTimeout(speechTimerA);
  clearTimeout(speechTimerB);
  clearInterval(speechMonitorTimer);
  clearTimeout(speechFallbackTimer);

  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (err) {
      // Ignore
    }
  }

  bootSplash.classList.add('is-exiting');
  document.body.classList.remove('splash-lock');

  setTimeout(() => {
    bootSplash.classList.add('is-hidden');
    window.dispatchEvent(new Event('resize'));
  }, 640);
}

function startBootSequence(withAudio) {
  if (bootSequenceStarted) return;
  bootSequenceStarted = true;
  loaderCompleted = false;
  voiceCompleted = !withAudio;
  voiceFinishedAt = withAudio ? null : performance.now();

  if (withAudio) {
    getSharedAudioContext();
    playStadiumIntroAudio();
    speechFallbackTimer = setTimeout(markVoiceComplete, 6500);
  }

  if (splashGate) {
    splashGate.classList.add('is-launching');
  }

  setTimeout(() => {
    if (splashGateWrap) splashGateWrap.classList.add('is-hidden');
    if (bootSplash) {
      bootSplash.classList.remove('is-gated');
      bootSplash.classList.add('is-playing');
    }

    if (withAudio) {
      speechTimerA = setTimeout(speakVideoSignatureLine, 920);
    }

    const stages = [
      'INITIALIZING SECURITY KERNEL',
      'LOADING NETWORK PROTOCOLS',
      'VERIFYING DEFENSIVE MODULES',
      'ACCESS GRANTED · WELCOME'
    ];

    const startTime = performance.now();
    const silentDuration = 4400;
    const speechTargetDuration = 4200;
    const finishGlideDuration = 340;
    let currentPct = 0;

    function animateBootLoader(now) {
      if (bootDismissed) return;
      const elapsed = now - startTime;

      if (!withAudio) {
        const t = Math.min(1, elapsed / silentDuration);
        const eased = 1 - Math.pow(1 - t, 1.35);
        currentPct = Math.round(eased * 100);
      } else if (!voiceCompleted) {
        if (elapsed <= speechTargetDuration) {
          currentPct = Math.min(94, Math.floor((elapsed / speechTargetDuration) * 94));
        } else {
          const overtime = (elapsed - speechTargetDuration) / 1000;
          currentPct = Math.min(97, Math.floor(94 + 3 * (1 - Math.exp(-overtime))));
        }
      } else {
        const sinceVoiceEnd = Math.max(0, now - (voiceFinishedAt || now));
        const glideT = Math.min(1, sinceVoiceEnd / finishGlideDuration);
        const startGlidePct = Math.min(97, currentPct);
        currentPct = Math.round(startGlidePct + (100 - startGlidePct) * glideT);
      }

      if (splashFill) splashFill.style.width = `${currentPct}%`;
      if (splashPercent) splashPercent.textContent = `${currentPct}%`;

      if (splashStatus) {
        if (currentPct >= 100 && voiceCompleted) {
          splashStatus.textContent = stages[3];
        } else if (withAudio && !voiceCompleted && currentPct >= 88) {
          splashStatus.textContent = 'SYNCING VOICE SIGNATURE';
        } else {
          const stageIndex = Math.min(
            stages.length - 2,
            Math.floor((currentPct / 95) * (stages.length - 1))
          );
          splashStatus.textContent = stages[Math.max(0, stageIndex)];
        }
      }

      if (currentPct >= 100 && voiceCompleted) {
        bootRafId = null;
        loaderCompleted = true;
        tryCompleteBoot();
        return;
      }

      bootRafId = requestAnimationFrame(animateBootLoader);
    }

    bootRafId = requestAnimationFrame(animateBootLoader);
  }, 240);
}

if (enableAudioBtn) enableAudioBtn.addEventListener('click', () => selectAudioMode(true));
if (muteAudioBtn) muteAudioBtn.addEventListener('click', () => selectAudioMode(false));
if (enterWorldBtn) {
  enterWorldBtn.addEventListener('click', () => startBootSequence(selectedAudioMode));
}
if (splashSkipBtn) splashSkipBtn.addEventListener('click', dismissSplash);

document.addEventListener('keydown', (e) => {
  if (bootDismissed) return;
  if (!bootSequenceStarted) {
    if (e.key === 'v' || e.key === 'V') selectAudioMode(true);
    else if (e.key === 'm' || e.key === 'M') selectAudioMode(false);
    else if (e.key === 'Enter') {
      e.preventDefault();
      startBootSequence(selectedAudioMode);
    }
  } else if (e.key === 'Escape') {
    dismissSplash();
  }
});

/* =========================================================
   3. Cursor-Tracking Spotlight Glow on Boxes & Buttons
   ========================================================= */
document.querySelectorAll('.glow-box, .glow-btn').forEach((el) => {
  el.addEventListener(
    'pointermove',
    (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );
});

/* =========================================================
   4. Hero 2-Axis 3D Orbital Floating Tags (Original System)
   ========================================================= */
const heroVisual = document.getElementById('heroVisual');
const planetOne = document.getElementById('planetOne');
const planetTwo = document.getElementById('planetTwo');

if (heroVisual && planetOne && planetTwo) {
  let angleA = 0.4;
  let angleB = 3.55;
  let orbitBoost = 1;
  let lastFrame = performance.now();

  heroVisual.addEventListener('pointerenter', () => {
    orbitBoost = 1.65;
    heroVisual.classList.add('is-orbit-active');
  });

  heroVisual.addEventListener('pointerleave', () => {
    orbitBoost = 1;
    heroVisual.classList.remove('is-orbit-active');
  });

  function animateOrbits(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    angleA += dt * 0.68 * orbitBoost;
    angleB -= dt * 0.56 * orbitBoost;

    const isMobile = window.innerWidth <= 720;
    const rxA = isMobile ? 146 : 196;
    const ryA = isMobile ? 64 : 84;
    const tiltA = -0.45;

    const uxA = Math.cos(angleA) * rxA;
    const uyA = Math.sin(angleA) * ryA;
    const oxA = uxA * Math.cos(tiltA) - uyA * Math.sin(tiltA);
    const oyA = uxA * Math.sin(tiltA) + uyA * Math.cos(tiltA);
    const depthA = Math.sin(angleA);

    planetOne.style.setProperty('--ox', `${oxA.toFixed(1)}px`);
    planetOne.style.setProperty('--oy', `${oyA.toFixed(1)}px`);
    planetOne.style.setProperty('--oscale', `${(0.92 + (depthA + 1) * 0.08).toFixed(3)}`);
    planetOne.style.setProperty('--oop', `${(0.68 + (depthA + 1) * 0.16).toFixed(2)}`);
    planetOne.style.zIndex = depthA > 0 ? '5' : '1';

    const rxB = isMobile ? 160 : 216;
    const ryB = isMobile ? 70 : 92;
    const tiltB = 0.45;

    const uxB = Math.cos(angleB) * rxB;
    const uyB = Math.sin(angleB) * ryB;
    const oxB = uxB * Math.cos(tiltB) - uyB * Math.sin(tiltB);
    const oyB = uxB * Math.sin(tiltB) + uyB * Math.cos(tiltB);
    const depthB = Math.sin(angleB);

    planetTwo.style.setProperty('--ox', `${oxB.toFixed(1)}px`);
    planetTwo.style.setProperty('--oy', `${oyB.toFixed(1)}px`);
    planetTwo.style.setProperty('--oscale', `${(0.92 + (depthB + 1) * 0.08).toFixed(3)}`);
    planetTwo.style.setProperty('--oop', `${(0.68 + (depthB + 1) * 0.16).toFixed(2)}`);
    planetTwo.style.zIndex = depthB > 0 ? '5' : '1';

    requestAnimationFrame(animateOrbits);
  }

  requestAnimationFrame(animateOrbits);
}

/* =========================================================
   5. Scroll Reveal Animations
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* =========================================================
   6. Journey Zig-Zag Optical Lightning Canvas Engine
   ========================================================= */
(() => {
  const stage = document.getElementById('zigzag-stage');
  const canvas = document.getElementById('lightning-canvas');
  if (!stage || !canvas) return;

  const ctx = canvas.getContext('2d');
  const anchors = Array.from(stage.querySelectorAll('.anchor-node'));
  const cards = Array.from(stage.querySelectorAll('.milestone-card'));
  const modeBtns = Array.from(document.querySelectorAll('.lightning-controls .mode-btn'));

  let mode = 'simultaneous'; // 'simultaneous' | 'cascade'
  let points = [];
  let ripples = [];
  let width = 0;
  let height = 0;
  let startTime = performance.now();
  let hoveredIndex = null;
  let lastImpactCycle = [-1, -1, -1];

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.dataset.mode;
      startTime = performance.now();
    });
  });

  function measureAnchors() {
    const stageRect = stage.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    width = stageRect.width;
    height = stageRect.height;

    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    points = anchors.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2
      };
    });
  }

  function sampleCurvePoint(p0, p1, t) {
    return {
      x: p0.x + (p1.x - p0.x) * t,
      y: p0.y + (p1.y - p0.y) * t
    };
  }

  function drawBaseConduit(p0, p1, highlighted = false) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.strokeStyle = highlighted ? 'rgba(34, 211, 238, 0.34)' : 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = highlighted ? 2 : 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function spawnNodeRipple(x, y, color) {
    ripples.push({ x, y, radius: 6, maxRadius: 22, life: 1, color });
  }

  function drawOpticalPulse(p0, p1, progress, segIndex, supercharged = false) {
    const tailLength = supercharged ? 0.85 : 0.38;
    const tEnd = supercharged ? Math.min(1, 0.35 + progress * 0.65) : Math.min(1, progress);
    const tStart = supercharged ? 0.0 : Math.max(0, tEnd - tailLength);

    if (tEnd <= 0.01) return;

    const steps = 32;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = tStart + (tEnd - tStart) * (i / steps);
      pts.push(sampleCurvePoint(p0, p1, t));
    }

    const startPt = pts[0];
    const endPt = pts[pts.length - 1];
    const grad = ctx.createLinearGradient(startPt.x, startPt.y, endPt.x, endPt.y);
    grad.addColorStop(0, supercharged ? 'rgba(34, 211, 238, 0.12)' : 'rgba(34, 211, 238, 0)');
    grad.addColorStop(0.55, 'rgba(34, 211, 238, 0.72)');
    grad.addColorStop(0.88, 'rgba(168, 85, 247, 0.92)');
    grad.addColorStop(1, '#E0F2FE');

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Soft atmospheric bloom trail
    ctx.beginPath();
    pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.strokeStyle = grad;
    ctx.lineWidth = supercharged ? 6.5 : 4.5;
    ctx.shadowColor = segIndex % 2 === 0 ? 'rgba(34, 211, 238, 0.75)' : 'rgba(168, 85, 247, 0.75)';
    ctx.shadowBlur = supercharged ? 18 : 12;
    ctx.stroke();

    // Precision laser-core filament
    ctx.beginPath();
    pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.strokeStyle = grad;
    ctx.lineWidth = supercharged ? 2.2 : 1.6;
    ctx.shadowBlur = 4;
    ctx.stroke();

    ctx.restore();
  }

  cards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      hoveredIndex = idx;
      if (points[idx]) {
        spawnNodeRipple(points[idx].x, points[idx].y, idx % 2 === 0 ? '#22d3ee' : '#a855f7');
      }
    });

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });

    card.addEventListener('mouseleave', () => {
      if (hoveredIndex === idx) hoveredIndex = null;
    });
  });

  function render(now) {
    const elapsed = (now - startTime) / 1000;
    ctx.clearRect(0, 0, width, height);

    if (points.length >= 2) {
      const segCount = points.length - 1;
      for (let i = 0; i < segCount; i++) {
        const isHoverConnected = hoveredIndex !== null && (i === hoveredIndex || i + 1 === hoveredIndex);
        drawBaseConduit(points[i], points[i + 1], isHoverConnected);
      }

      anchors.forEach((a) => a.classList.remove('pulse'));
      cards.forEach((c, idx) => {
        c.classList.remove('is-energized');
        if (hoveredIndex !== null && idx !== hoveredIndex) {
          c.classList.add('is-dimmed');
        } else {
          c.classList.remove('is-dimmed');
        }
      });

      if (mode === 'simultaneous') {
        const cycleDuration = 0.85;
        const rawCycle = elapsed / cycleDuration;
        const cycleIndex = Math.floor(rawCycle);
        const t = rawCycle - cycleIndex;

        for (let i = 0; i < segCount; i++) {
          const isHoverConnected = hoveredIndex !== null && (i === hoveredIndex || i + 1 === hoveredIndex);
          drawOpticalPulse(points[i], points[i + 1], t, i, isHoverConnected);

          if (t < 0.2) {
            anchors[i].classList.add('pulse');
            cards[i].classList.add('is-energized');
          }
          if (t > 0.85) {
            anchors[i + 1].classList.add('pulse');
            cards[i + 1].classList.add('is-energized');
            if (lastImpactCycle[i] !== cycleIndex) {
              lastImpactCycle[i] = cycleIndex;
              spawnNodeRipple(points[i + 1].x, points[i + 1].y, i % 2 === 0 ? '#a855f7' : '#22d3ee');
            }
          }
        }
      } else {
        const totalDuration = 1.45;
        const rawCycle = elapsed / totalDuration;
        const cycleIndex = Math.floor(rawCycle);
        const globalT = rawCycle - cycleIndex;
        const segSpan = 1 / segCount;

        for (let i = 0; i < segCount; i++) {
          const isHoverConnected = hoveredIndex !== null && (i === hoveredIndex || i + 1 === hoveredIndex);
          const localStart = i * segSpan;
          const localEnd = (i + 1) * segSpan;

          if (isHoverConnected) {
            drawOpticalPulse(points[i], points[i + 1], (elapsed * 1.4) % 1, i, true);
          } else if (globalT >= localStart && globalT <= localEnd) {
            const t = (globalT - localStart) / segSpan;
            drawOpticalPulse(points[i], points[i + 1], t, i, false);
            anchors[i].classList.add('pulse');
            cards[i].classList.add('is-energized');
            if (t > 0.82) {
              anchors[i + 1].classList.add('pulse');
              cards[i + 1].classList.add('is-energized');
              if (lastImpactCycle[i] !== cycleIndex) {
                lastImpactCycle[i] = cycleIndex;
                spawnNodeRipple(points[i + 1].x, points[i + 1].y, '#22d3ee');
              }
            }
          }
        }
      }

      if (hoveredIndex !== null && points[hoveredIndex]) {
        anchors[hoveredIndex].classList.add('pulse');
        cards[hoveredIndex].classList.add('is-energized');
      }
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += (r.maxRadius - r.radius) * 0.14;
      r.life -= 0.045;
      if (r.life <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = r.life * 0.65;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  window.addEventListener('resize', measureAnchors, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(measureAnchors);
    ro.observe(stage);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureAnchors);
  }

  measureAnchors();
  requestAnimationFrame(render);
})();

/* =========================================================
   7. Project Inspection Modal
   ========================================================= */
const PROJECTS = {
  chrysalis: {
    category: 'Web & Apps · Focus & Productivity',
    title: 'Chrysalis — Focus Timer App',
    description:
      'A minimal, distraction-free focus timer web application designed to organize deep study sessions, break intervals, and daily productivity.',
    highlights: [
      'Clean focus countdown interface structured around deep-work and break cycles.',
      'Lightweight, distraction-free layout tailored for uninterrupted study and coding sessions.',
      'Responsive frontend designed for seamless use across desktop and mobile screens.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Focus Timer', 'Responsive UI'],
    liveUrl: 'https://chrysalis-pm6g.vercel.app/',
    repoUrl: 'https://github.com/sakshamahj2007-ux',
    liveNote: ''
  },
  levelpage: {
    category: 'Web & Apps · Accessibility AI',
    title: 'LevelPage (AccessAble AI)',
    description:
      'A multi-sensory assistive web document reader designed to transform dense PDFs and scanned classroom notes into accessible, neuro-inclusive reading formats.',
    highlights: [
      'Extracts text from native PDFs via PyMuPDF and scanned documents via Tesseract OCR (English & Hindi).',
      'Supports OpenDyslexic typography, Bionic Reading bold fixation, syllable spacing, and high-contrast overlays.',
      'Integrated Web Speech Text-to-Speech narration with adjustable speed and sentence highlighting.'
    ],
    stack: ['Python', 'Flask', 'PyMuPDF', 'Tesseract OCR', 'JavaScript', 'Web Speech API'],
    liveUrl: 'https://build-just-push-arb.onrender.com/',
    repoUrl: 'https://github.com/sakshamahj2007-ux',
    liveNote: 'Note: Hosted on Render free tier — cold starts may take ~20 seconds on first visit.'
  },
  fashionista: {
    category: 'Web & Apps · E-Commerce UI',
    title: 'FASHIONISTA — Store UI',
    description:
      'A responsive fashion storefront engineered with semantic HTML5 and modern CSS Grid/Flexbox layouts for seamless browsing across desktop and mobile devices.',
    highlights: [
      'Structured product showcase cards with hover elevation, badges, and pricing hierarchy.',
      'Responsive category grid and seasonal lookbook sections built without heavy UI frameworks.',
      'Accessible navigation structure and newsletter subscription workflow.'
    ],
    stack: ['HTML5', 'CSS3', 'Flexbox & Grid', 'Responsive UI'],
    liveUrl: 'https://saksham-e-commerce.vercel.app',
    repoUrl: 'https://github.com/sakshamahj2007-ux',
    liveNote: ''
  },
  vanisetu: {
    category: 'Web & Apps · Real-Time Multilingual Studio',
    title: 'VaniSetu — Live Translation Studio',
    description:
      'A real-time multilingual communication studio featuring live speech translation, camera/image OCR capture, bidirectional call mode, and face-to-face split-screen conversation.',
    highlights: [
      'Supports 496 languages with instant voice recognition and synthesized speech playback.',
      'Includes 180° flippable face-to-face split-screen mode for across-the-table conversations.',
      'In-browser optical character recognition using Tesseract.js for translating signs and documents.'
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Tesseract.js', 'Web Speech API'],
    liveUrl: 'https://vanisetu-neon.vercel.app/',
    repoUrl: 'https://github.com/sakshamahj2007-ux',
    liveNote: ''
  },
  chamcham: {
    category: 'Web & Apps · Interactive Celebration Experience',
    title: 'ChamCham — 19th Birthday Interactive',
    description:
      'A zero-dependency, mobile-first interactive birthday celebration web app built with CSS 3D transforms, real-time HTML5 Canvas particle physics, and synthesized Web Audio chimes.',
    highlights: [
      'Interactive CSS 3D birthday cake with a glowing golden "19" topper, flickering candles, knife-slicing animation, and inner layer reveal.',
      'High-DPI 2D HTML5 Canvas fireworks engine paired with multi-color DOM confetti showers and Web Audio API triangle-wave chimes.',
      'Mobile-optimized UX featuring a touch-swipe photo lightbox modal, responsive video gallery, and a floating thumb-friendly action dock.'
    ],
    stack: ['HTML5', 'CSS3 3D', 'JavaScript', 'HTML5 Canvas', 'Web Audio API'],
    liveUrl: 'https://chamcham-sigma.vercel.app/',
    repoUrl: 'https://github.com/sakshamahj2007-ux',
    liveNote: ''
  }
};

const projectModal = document.getElementById('projectModal');
const modalCloseTop = document.getElementById('modalCloseTop');
const modalCloseBottom = document.getElementById('modalCloseBottom');

function openProjectModal(key) {
  const data = PROJECTS[key];
  if (!data || !projectModal) return;

  const catEl = document.getElementById('modalCat');
  const titleEl = document.getElementById('modalTitle');
  const descEl = document.getElementById('modalDesc');
  const highlightsEl = document.getElementById('modalHighlights');
  const stackEl = document.getElementById('modalStack');
  const liveLinkEl = document.getElementById('modalLiveLink');
  const repoLinkEl = document.getElementById('modalRepoLink');
  const liveNoteEl = document.getElementById('modalLiveNote');

  if (catEl) catEl.textContent = data.category;
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.description;

  if (highlightsEl) {
    highlightsEl.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      highlightsEl.appendChild(li);
    });
  }

  if (stackEl) {
    stackEl.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      stackEl.appendChild(span);
    });
  }

  if (liveLinkEl) liveLinkEl.href = data.liveUrl;
  if (repoLinkEl) repoLinkEl.href = data.repoUrl;

  if (liveNoteEl) {
    if (data.liveNote) {
      liveNoteEl.textContent = data.liveNote;
      liveNoteEl.hidden = false;
    } else {
      liveNoteEl.textContent = '';
      liveNoteEl.hidden = true;
    }
  }

  const modalBox = projectModal.querySelector('.modal-box');
  if (modalBox) modalBox.scrollTop = 0;

  projectModal.style.display = 'grid';
  projectModal.classList.add('is-open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove('is-open');
  projectModal.style.display = 'none';
  projectModal.setAttribute('aria-hidden', 'true');
  if ((!bootSplash || bootDismissed) && (!quickJumpModal || !quickJumpModal.classList.contains('is-open'))) {
    document.body.style.overflow = '';
  }
}

const projectsSection = document.getElementById('projects');
if (projectsSection) {
  projectsSection.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card[data-project]');
    if (card) openProjectModal(card.getAttribute('data-project'));
  });
}

document.querySelectorAll('.project-card[data-project]').forEach((card) => {
  const key = card.getAttribute('data-project');
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(key);
    }
  });
});

if (modalCloseTop) modalCloseTop.addEventListener('click', closeProjectModal);
if (modalCloseBottom) modalCloseBottom.addEventListener('click', closeProjectModal);
if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });
}

/* =========================================================
   8. Quick Jump Command Modal & Clipboard Copy
   ========================================================= */
const quickJumpBtn = document.getElementById('quickJumpBtn');
const quickJumpModal = document.getElementById('quickJumpModal');
const jumpCloseBtn = document.getElementById('jumpCloseBtn');
const jumpInput = document.getElementById('jumpInput');
const jumpList = document.getElementById('jumpList');
const copyEmailBtn = document.getElementById('copyEmailBtn');

function showCopiedFeedback() {
  if (!copyEmailBtn) return;
  const originalText = copyEmailBtn.textContent;
  copyEmailBtn.textContent = 'Copied: saksham.ahj2007@gmail.com ✓';
  setTimeout(() => {
    copyEmailBtn.textContent = originalText;
  }, 2400);
}

function copyEmailToClipboard() {
  const email = 'saksham.ahj2007@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(email)
      .then(showCopiedFeedback)
      .catch(() => fallbackCopy(email));
    return;
  }
  fallbackCopy(email);
}

function fallbackCopy(text) {
  try {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    tempInput.remove();
  } catch (err) {
    // Ignore fallback error
  }
  showCopiedFeedback();
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', copyEmailToClipboard);
}

function openQuickJump() {
  if (!quickJumpModal) return;
  quickJumpModal.style.display = 'grid';
  quickJumpModal.classList.add('is-open');
  quickJumpModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (jumpInput) {
    jumpInput.value = '';
    filterJumpItems('');
    setTimeout(() => jumpInput.focus(), 40);
  }
}

function closeQuickJump() {
  if (!quickJumpModal) return;
  quickJumpModal.classList.remove('is-open');
  quickJumpModal.style.display = 'none';
  quickJumpModal.setAttribute('aria-hidden', 'true');
  if ((!bootSplash || bootDismissed) && (!projectModal || !projectModal.classList.contains('is-open'))) {
    document.body.style.overflow = '';
  }
}

function filterJumpItems(query) {
  if (!jumpList) return;
  const q = query.trim().toLowerCase();
  jumpList.querySelectorAll('li').forEach((li) => {
    const text = li.textContent.toLowerCase();
    li.style.display = text.includes(q) ? '' : 'none';
  });
}

if (quickJumpBtn) quickJumpBtn.addEventListener('click', openQuickJump);
if (jumpCloseBtn) jumpCloseBtn.addEventListener('click', closeQuickJump);
if (quickJumpModal) {
  quickJumpModal.addEventListener('click', (e) => {
    if (e.target === quickJumpModal) closeQuickJump();
  });
}

if (jumpInput) {
  jumpInput.addEventListener('input', (e) => filterJumpItems(e.target.value));
}

if (jumpList) {
  jumpList.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const target = btn.getAttribute('data-target');
    closeQuickJump();

    if (action === 'scroll' && target) {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'project' && target) {
      openProjectModal(target);
    } else if (action === 'copy-email') {
      copyEmailToClipboard();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (quickJumpModal && quickJumpModal.classList.contains('is-open')) {
      closeQuickJump();
    } else {
      closeProjectModal();
      openQuickJump();
    }
  } else if (e.key === 'Escape') {
    if (projectModal && projectModal.classList.contains('is-open')) {
      closeProjectModal();
    }
    if (quickJumpModal && quickJumpModal.classList.contains('is-open')) {
      closeQuickJump();
    }
  }
});
