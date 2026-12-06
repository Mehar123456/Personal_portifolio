/* ===================================================
   CINEMATIC AUTOMOTIVE IGNITION EXPERIENCE JS
   Scene 1: Standby (Into.png) -> Scene 2: Ignition ->
   Scene 3: Automotive AI -> Scene 4: Pearl-White Transition ->
   Scene 5: Main Portfolio
   =================================================== */

(function () {
  const SESSION_KEY = 'srimehar_ignition_intro_seen';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const overlay = document.getElementById('ignition-overlay');
  if (!overlay) return;

  const startBtn = document.getElementById('ignition-start-btn');
  const skipBtn = document.getElementById('ignition-skip-btn');
  const soundBtn = document.getElementById('ignition-sound-btn');
  const replayBtn = document.getElementById('replay-ignition-btn');

  const standbyPanel = document.getElementById('standby-panel');
  const dashboardPanel = document.getElementById('dashboard-init-panel');
  const seqMessage = document.getElementById('ignition-seq-message');
  const domainCards = document.querySelectorAll('.ai-domain-card');
  const scanSweep = document.getElementById('ignition-scan-sweep');
  const pearlStage = document.getElementById('pearl-transition-stage');
  const pearlWrap = document.getElementById('pearl-vehicle-wrap');
  const progressFill = document.getElementById('ignition-progress-fill');
  const brandStatus = document.getElementById('ignition-brand-status');

  let soundEnabled = false; // Disabled by default
  let timeline = null;
  let audioCtx = null;

  function playLuxuryChime() {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const freqs = [220, 329.63, 440, 554.37]; // Warm A-major9 EV startup chord
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.08 + 0.18);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + 2.25);
      });
    } catch (_) {
      // Ignore Web Audio errors
    }
  }

  function resetExperience() {
    if (timeline) {
      timeline.kill();
      timeline = null;
    }
    overlay.classList.remove('is-hidden', 'ignited', 'transitioning-out');
    if (standbyPanel) standbyPanel.classList.remove('is-hidden');
    if (dashboardPanel) dashboardPanel.classList.remove('active');
    if (pearlStage) pearlStage.classList.remove('active');
    if (startBtn) startBtn.classList.remove('activating');
    if (seqMessage) seqMessage.textContent = '';
    if (progressFill) progressFill.style.width = '0%';
    if (brandStatus) brandStatus.textContent = 'SRIMEHAR AUTOMOTIVE EXPERIENCE // STANDBY';
    domainCards.forEach(c => c.classList.remove('online'));
  }

  function completeExperience() {
    if (timeline) {
      timeline.kill();
      timeline = null;
    }
    sessionStorage.setItem(SESSION_KEY, '1');
    overlay.classList.add('is-hidden');
  }

  function startIgnitionSequence() {
    if (timeline) return;

    if (startBtn) startBtn.classList.add('activating');
    playLuxuryChime();

    // Fallback if GSAP is unavailable
    if (typeof gsap === 'undefined') {
      completeExperience();
      return;
    }

    const tl = gsap.timeline({
      onComplete: completeExperience
    });
    timeline = tl;

    // Progress bar across Scene 2 -> Scene 4
    tl.to(progressFill, { width: '100%', duration: 7.4, ease: 'none' }, 0);

    // SCENE 2: IGNITION ANIMATION
    tl.call(() => {
      overlay.classList.add('ignited');
      if (standbyPanel) standbyPanel.classList.add('is-hidden');
      if (dashboardPanel) dashboardPanel.classList.add('active');
      if (brandStatus) brandStatus.textContent = 'IGNITION ACTIVE // INITIALIZING';
      if (seqMessage) seqMessage.textContent = 'IGNITION ACTIVATED';
    }, null, 0.25);

    if (scanSweep) {
      tl.fromTo(
        scanSweep,
        { opacity: 0, top: '30%' },
        { opacity: 0.9, top: '72%', duration: 1.4, ease: 'power2.inOut' },
        0.35
      ).to(scanSweep, { opacity: 0, duration: 0.3 }, 1.75);
    }

    tl.call(() => {
      if (seqMessage) seqMessage.textContent = 'INITIALIZING VEHICLE SYSTEMS';
    }, null, 1.15);

    tl.call(() => {
      if (seqMessage) seqMessage.textContent = 'CONNECTING AUTOMOTIVE AI';
    }, null, 2.05);

    tl.call(() => {
      if (seqMessage) seqMessage.textContent = 'SYSTEM DIAGNOSTICS COMPLETE';
    }, null, 2.95);

    // SCENE 3: AUTOMOTIVE AI INITIALIZATION
    domainCards.forEach((card, i) => {
      tl.call(() => card.classList.add('online'), null, 2.3 + i * 0.25);
    });

    // SCENE 4: CINEMATIC TRANSITION (Cockpit dims -> Pearl-White Concept Vehicle enters)
    tl.call(() => {
      overlay.classList.add('transitioning-out');
      if (dashboardPanel) dashboardPanel.classList.remove('active');
      if (brandStatus) brandStatus.textContent = 'ENTERING PORTFOLIO // MOBILITY AI';
      if (pearlStage) pearlStage.classList.add('active');
    }, null, 4.7);

    if (pearlStage && pearlWrap) {
      tl.fromTo(pearlStage, { opacity: 0 }, { opacity: 1, duration: 0.65, ease: 'power2.out' }, 4.7);
      tl.fromTo(
        pearlWrap,
        { x: -60, scale: 0.9, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out' },
        4.9
      );
      tl.to(pearlWrap, { x: 40, opacity: 0.9, duration: 0.8, ease: 'power2.in' }, 6.6);
    }
  }

  // Event Listeners
  if (startBtn) {
    startBtn.addEventListener('click', startIgnitionSequence);
    startBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startIgnitionSequence();
      }
    });
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', completeExperience);
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      soundBtn.classList.toggle('sound-on', soundEnabled);
      soundBtn.innerHTML = soundEnabled
        ? '<i class="fas fa-volume-up"></i> Sound: On'
        : '<i class="fas fa-volume-mute"></i> Sound: Off';
      if (soundEnabled) playLuxuryChime();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetExperience();
    });
  }

  // Initial load check (sessionStorage + reduced motion)
  const alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';
  if (alreadySeen || prefersReducedMotion) {
    overlay.classList.add('is-hidden');
  }
})();
