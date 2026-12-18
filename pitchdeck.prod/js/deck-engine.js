/**
 * PetroShield / AxeGuard — Production Deck Engine
 * Keyboard navigation, 15:00 synchronized presenter timer, safe lazy iframe loader + fallback.
 */
(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 0;

  const hudSlideEl = document.getElementById('hud-slide');
  const hudActEl = document.getElementById('hud-act');
  const hudTimerEl = document.getElementById('hud-timer');
  const hudFillEl = document.getElementById('hud-progress-fill');

  // ── 15:00 Presenter Timer ──
  const TOTAL_SECONDS = 15 * 60;
  let elapsedSeconds = 0;
  let timerRunning = false;
  let timerInterval = null;

  function formatMMSS(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateTimerDisplay() {
    if (!hudTimerEl) return;
    hudTimerEl.textContent = `${formatMMSS(elapsedSeconds)} / 15:00`;
    hudTimerEl.style.color = elapsedSeconds > TOTAL_SECONDS ? '#EF4444' : '#00E599';
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        elapsedSeconds++;
        updateTimerDisplay();
      }, 1000);
    }
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    elapsedSeconds = 0;
    updateTimerDisplay();
  }

  // ── Safe Iframe Management (Unload inactive slides to protect RAM on stage) ──
  function unloadIframesIn(slide) {
    const iframes = slide.querySelectorAll('iframe[data-src]');
    iframes.forEach((iframe) => {
      if (iframe.getAttribute('src')) {
        iframe.removeAttribute('src');
      }
    });
  }

  function loadIframeStage(stageEl) {
    const iframe = stageEl.querySelector('iframe[data-src]');
    const fallback = stageEl.querySelector('.iframe-fallback');
    if (!iframe) return;
    const url = iframe.getAttribute('data-src');
    if (url && iframe.getAttribute('src') !== url) {
      iframe.setAttribute('src', url);
    }
    if (fallback) fallback.classList.add('hidden');
  }

  function showFallbackStage(stageEl) {
    const fallback = stageEl.querySelector('.iframe-fallback');
    if (fallback) fallback.classList.remove('hidden');
  }

  // Bind stage buttons
  document.querySelectorAll('.iframe-stage').forEach((stageEl) => {
    const loadBtn = stageEl.querySelector('[data-action="load-iframe"]');
    const fbBtn = stageEl.querySelector('[data-action="toggle-fallback"]');
    if (loadBtn) {
      loadBtn.addEventListener('click', () => loadIframeStage(stageEl));
    }
    if (fbBtn) {
      fbBtn.addEventListener('click', () => {
        const fb = stageEl.querySelector('.iframe-fallback');
        if (fb && fb.classList.contains('hidden')) {
          showFallbackStage(stageEl);
        } else {
          loadIframeStage(stageEl);
        }
      });
    }
  });

  // Bind local video file pickers (for Vídeo 1 & Vídeo 2 stage flexibility)
  document.querySelectorAll('[data-video-picker]').forEach((input) => {
    input.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const targetId = input.getAttribute('data-video-picker');
      const videoEl = document.getElementById(targetId);
      if (videoEl) {
        videoEl.src = URL.createObjectURL(file);
        videoEl.play().catch(() => {});
      }
    });
  });

  // ── Slide Navigation ──
  function goTo(index) {
    const next = Math.max(0, Math.min(total - 1, index));
    if (slides[current]) {
      slides[current].classList.remove('active');
      unloadIframesIn(slides[current]);
      slides[current].querySelectorAll('video').forEach((v) => v.pause());
    }

    current = next;
    const activeSlide = slides[current];
    activeSlide.classList.add('active');

    // Auto-pause circuit background on heavy video/iframe slides
    const isHeavy = activeSlide.hasAttribute('data-heavy');
    if (window.CircuitBG) {
      if (isHeavy) window.CircuitBG.pause();
      else window.CircuitBG.resume();
    }

    // Update HUD
    const actLabel = activeSlide.getAttribute('data-act') || '';
    const timeSlot = activeSlide.getAttribute('data-time') || '';
    if (hudSlideEl) hudSlideEl.textContent = `SLIDE ${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (hudActEl) hudActEl.textContent = `${actLabel} · ${timeSlot}`;
    if (hudFillEl) hudFillEl.style.width = `${((current + 1) / total) * 100}%`;

    window.location.hash = `#slide-${current + 1}`;
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      goTo(0);
    } else if (e.key === 'End') {
      goTo(total - 1);
    } else if (e.key.toLowerCase() === 'b') {
      if (window.CircuitBG) window.CircuitBG.toggle();
    } else if (e.key.toLowerCase() === 't') {
      toggleTimer();
    } else if (e.key.toLowerCase() === 'r') {
      resetTimer();
    } else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  });

  if (hudTimerEl) {
    hudTimerEl.addEventListener('click', toggleTimer);
    hudTimerEl.title = 'Clique ou pressione T para iniciar/pausar (R para zerar)';
  }

  // Initial slide from hash
  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  const initialIdx = hashMatch ? parseInt(hashMatch[1], 10) - 1 : 0;
  updateTimerDisplay();
  goTo(initialIdx);

  window.DeckEngine = { goTo, toggleTimer, resetTimer };
})();
