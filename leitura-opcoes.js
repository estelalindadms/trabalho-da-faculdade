(() => {
  'use strict';

  const controls = document.getElementById('leitura-visual');
  const size = document.getElementById('leitura-tamanho');
  const contrast = document.getElementById('leitura-contraste');
  const quickContrast = document.getElementById('leitura-contraste-rapido');
  const spacing = document.getElementById('leitura-espaco');
  const images = document.getElementById('leitura-fotos');
  const restore = document.getElementById('leitura-restaurar');
  const status = document.getElementById('leitura-ajustes-status');
  const visualShortcut = document.querySelector('a[href="#leitura-visual"]');
  const body = document.body;
  const key = 'recife-leitura-preferencias';
  const visualKey = 'recife-access-v1';
  const photos = window.RECIFE_DATA?.photos || [];
  const photoArticles = [...document.querySelectorAll('#conteudo-texto > section > ol > li > article')];
  const canShowPhotos = photos.length > 0 && photoArticles.length === photos.length;
  let figures = [];

  function apply() {
    body.dataset.leituraTamanho = size.value;
    body.classList.toggle('leitura-contraste', contrast.checked);
    quickContrast.setAttribute('aria-pressed', String(contrast.checked));
    body.classList.toggle('leitura-mais-espaco', spacing.checked);
    if (canShowPhotos && images.checked && !figures.length) {
      figures = photoArticles.map((article, index) => {
        const photo = photos[index];
        const image = document.createElement('img');
        image.className = 'leitura-foto';
        image.alt = '';
        image.loading = 'lazy';
        image.decoding = 'async';
        image.width = photo.width;
        image.height = photo.height;
        image.src = photo.src;
        article.querySelector('h3').after(image);
        return image;
      });
    }
    figures.forEach(image => { image.hidden = !images.checked; });
  }

  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}') || {};
    if (['normal', 'grande', 'maior'].includes(saved.size)) size.value = saved.size;
    const visual = JSON.parse(localStorage.getItem(visualKey) || '{}') || {};
    contrast.checked = typeof visual.contrast === 'boolean' ? visual.contrast : saved.contrast === true;
    spacing.checked = saved.spacing === true;
    images.checked = canShowPhotos && saved.images === true;
  } catch { /* Preferences are optional when storage is unavailable. */ }

  images.closest('label').hidden = !canShowPhotos;
  function updatePreferences() {
    apply();
    try {
      localStorage.setItem(key, JSON.stringify({
        size: size.value, contrast: contrast.checked, spacing: spacing.checked, images: images.checked
      }));
      const visual = JSON.parse(localStorage.getItem(visualKey) || '{}') || {};
      if (visual.contrast !== contrast.checked) {
        localStorage.setItem(visualKey, JSON.stringify({...visual, contrast: contrast.checked}));
      }
    } catch { /* Keep this page's preferences even if they cannot be saved. */ }
  }
  controls.addEventListener('change', () => {
    status.textContent = '';
    updatePreferences();
  });
  quickContrast.addEventListener('click', () => {
    contrast.checked = !contrast.checked;
    updatePreferences();
  });
  quickContrast.hidden = false;
  restore.addEventListener('click', () => {
    size.value = 'normal';
    contrast.checked = spacing.checked = images.checked = false;
    updatePreferences();
    status.textContent = 'Ajustes de leitura restaurados.';
  });
  function openGuide() {
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }
  function syncContrast() {
    try {
      const visual = JSON.parse(localStorage.getItem(visualKey) || '{}');
      if (typeof visual?.contrast === 'boolean' && visual.contrast !== contrast.checked) {
        contrast.checked = visual.contrast;
        apply();
      }
    } catch { /* Keep the current setting if storage is unavailable. */ }
  }
  window.addEventListener('pageshow', syncContrast);
  window.addEventListener('storage', event => { if (event.key === visualKey) syncContrast(); });
  window.addEventListener('hashchange', openGuide);
  openGuide();
  apply();
  controls.hidden = false;
  visualShortcut.hidden = false;
})();
