(() => {
  'use strict';

  const launch = document.getElementById('vhs-launch');
  const dialog = document.getElementById('vhs-dialog');
  const theater = document.getElementById('vhs-theater');
  const screen = document.getElementById('vhs-screen');
  const loading = document.getElementById('vhs-loading');
  const close = document.getElementById('vhs-close');
  const video = document.getElementById('short-film');
  const original = document.getElementById('film-original');
  const feedback = document.getElementById('vhs-feedback');
  const feedbackText = document.getElementById('vhs-feedback-text');
  const play = document.getElementById('vhs-play');
  const light = document.getElementById('vhs-light');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (typeof dialog.showModal !== 'function' || !video || !original) return;

  const pageSource = video.getAttribute('src');
  const originalSource = original.href;
  const originalLabel = video.getAttribute('aria-labelledby');
  const marker = document.createComment('Reprodutor do curta');
  video.before(marker);
  const scene = launch.querySelector('.vhs-art').cloneNode(true);
  loading.prepend(scene);
  let arrival;
  let controlsTimer;
  let slowTimer;
  let playTicket = 0;
  let fullscreenTicket = 0;
  let wasFullscreen = false;

  launch.hidden = false;
  document.getElementById('vhs-direct').open = false;

  const cinemaScreenVisible = () => dialog.open && !screen.hidden;
  const isOriginal = () => video.src === originalSource;

  function switchSource(source, time) {
    video.src = source;
    if (time > 0) video.currentTime = time;
  }

  function showFeedback(text, playLabel = '', offerLight = false) {
    feedback.hidden = false;
    if (feedbackText.textContent !== text) feedbackText.textContent = text;
    play.hidden = !playLabel;
    if (playLabel) play.textContent = playLabel;
    light.hidden = !offerLight;
  }

  function showWaiting() {
    clearTimeout(slowTimer);
    showFeedback(isOriginal() ? 'Carregando o filme original em 1080p…' : 'Carregando o filme em 540p…');
    if (isOriginal()) {
      slowTimer = setTimeout(() => {
        if (cinemaScreenVisible()) showFeedback('O filme em 1080p está demorando para carregar.', '', true);
      }, 9000);
    }
  }

  function showError() {
    clearTimeout(slowTimer);
    const quality = isOriginal() ? '1080p' : '540p';
    showFeedback('Erro ao carregar o filme em ' + quality + '.', 'Tentar novamente', isOriginal());
  }

  function startPlayback() {
    const ticket = ++playTicket;
    video.play().catch(error => {
      if (!cinemaScreenVisible() || ticket !== playTicket || error.name === 'AbortError') return;
      if (error.name === 'NotAllowedError') {
        clearTimeout(slowTimer);
        showFeedback('Selecione Reproduzir para iniciar o filme.', 'Reproduzir', isOriginal());
      } else {
        showError();
      }
    });
  }

  function revealControls() {
    if (!dialog.open || screen.hidden) return;
    theater.classList.add('vhs-controls-visible');
    clearTimeout(controlsTimer);
    controlsTimer = setTimeout(() => theater.classList.remove('vhs-controls-visible'), 2500);
  }

  function showVideo() {
    if (!dialog.open || !screen.hidden) return;
    clearTimeout(arrival);
    loading.hidden = true;
    screen.hidden = false;
    theater.classList.add('vhs-viewing');
    if (video.error) {
      showError();
      return;
    }
    showWaiting();
    startPlayback();
  }

  launch.addEventListener('click', () => {
    if (dialog.open || !screen.hidden || !loading.hidden) return;
    wasFullscreen = false;
    const ticket = ++fullscreenTicket;
    document.dispatchEvent(new Event('recife:pause-music'));
    const stopReading = document.getElementById('reading-stop');
    if (!stopReading.hidden) stopReading.click();
    const position = video.ended ? 0 : video.currentTime;
    video.pause();
    video.setAttribute('aria-labelledby', 'vhs-title');
    screen.append(video);
    dialog.showModal();
    document.body.classList.add('vhs-open');
    theater.focus({preventScroll:true});
    switchSource(originalSource, position);

    if (motion.matches || document.body.classList.contains('reduce-motion')) {
      showVideo();
    } else {
      loading.hidden = false;
      arrival = setTimeout(showVideo, 5200);
    }

    if (document.fullscreenEnabled && theater.requestFullscreen) {
      theater.requestFullscreen().then(() => {
        if ((!dialog.open || ticket !== fullscreenTicket) && document.fullscreenElement === theater) {
          document.exitFullscreen().catch(() => {});
        }
      }).catch(() => {
        // The dialog already fills the viewport if browser fullscreen is unavailable.
      });
    }
  });

  loading.addEventListener('animationend', event => {
    if (event.animationName === 'vhs-insert') showVideo();
  });
  video.addEventListener('playing', () => {
    if (!cinemaScreenVisible()) return;
    clearTimeout(slowTimer);
    if (feedback.contains(document.activeElement)) video.focus({preventScroll:true});
    feedback.hidden = true;
  });
  video.addEventListener('waiting', () => {
    if (cinemaScreenVisible() && !video.paused) showWaiting();
  });
  video.addEventListener('error', () => {
    if (cinemaScreenVisible() && video.error) showError();
  });
  play.addEventListener('click', () => {
    if (video.error) {
      const position = video.currentTime;
      video.load();
      video.currentTime = position;
    }
    video.focus({preventScroll:true});
    showWaiting();
    startPlayback();
  });
  light.addEventListener('click', () => {
    switchSource(pageSource, video.currentTime);
    video.focus({preventScroll:true});
    showWaiting();
    startPlayback();
  });
  theater.addEventListener('pointermove', revealControls, {passive:true});
  theater.addEventListener('pointerdown', revealControls, {passive:true});
  close.addEventListener('click', () => dialog.close());
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement === theater) {
      wasFullscreen = true;
    } else if (wasFullscreen && !document.fullscreenElement && dialog.open) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    const ticket = ++fullscreenTicket;
    clearTimeout(arrival);
    clearTimeout(controlsTimer);
    clearTimeout(slowTimer);
    ++playTicket;
    const position = video.currentTime;
    video.pause();
    marker.after(video);
    if (originalLabel) video.setAttribute('aria-labelledby', originalLabel);
    else video.removeAttribute('aria-labelledby');
    if (isOriginal()) switchSource(pageSource, position);
    feedback.hidden = true;
    loading.hidden = true;
    screen.hidden = true;
    theater.classList.remove('vhs-viewing', 'vhs-controls-visible');
    document.body.classList.remove('vhs-open');

    const restoreFocus = () => {
      if (ticket === fullscreenTicket) launch.focus({preventScroll:true});
    };
    if (document.fullscreenElement === theater) document.exitFullscreen().then(restoreFocus, restoreFocus);
    else restoreFocus();
  });
})();
