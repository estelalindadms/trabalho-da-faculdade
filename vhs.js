(() => {
  'use strict';

  const launch = document.getElementById('vhs-launch');
  const dialog = document.getElementById('vhs-dialog');
  const theater = document.getElementById('vhs-theater');
  const screen = document.getElementById('vhs-screen');
  const loading = document.getElementById('vhs-loading');
  const close = document.getElementById('vhs-close');
  const video = document.getElementById('short-film');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (typeof dialog.showModal !== 'function' || !video) return;

  const originalLabel = video.getAttribute('aria-labelledby');
  const marker = document.createComment('Reprodutor do curta');
  video.before(marker);
  const scene = launch.querySelector('.vhs-art').cloneNode(true);
  loading.prepend(scene);
  let arrival;
  let controlsTimer;
  let fullscreenTicket = 0;
  let wasFullscreen = false;

  launch.hidden = false;
  document.getElementById('vhs-direct').open = false;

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
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => {
      // The video remains available through its native Play control.
    });
  }

  launch.addEventListener('click', () => {
    if (dialog.open || !screen.hidden || !loading.hidden) return;
    wasFullscreen = false;
    const ticket = ++fullscreenTicket;
    document.dispatchEvent(new Event('recife:pause-music'));
    const stopReading = document.getElementById('reading-stop');
    if (!stopReading.hidden) stopReading.click();
    video.pause();
    video.setAttribute('aria-labelledby', 'vhs-title');
    screen.append(video);
    dialog.showModal();
    document.body.classList.add('vhs-open');
    theater.focus({preventScroll:true});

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
    video.pause();
    marker.after(video);
    if (originalLabel) video.setAttribute('aria-labelledby', originalLabel);
    else video.removeAttribute('aria-labelledby');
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
