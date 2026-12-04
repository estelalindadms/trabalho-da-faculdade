(() => {
  'use strict';
  const root = document.documentElement;
  const body = document.body;
  const accessDialog = document.getElementById('access-dialog');
  const accessOpen = document.getElementById('access-open');
  const quickContrast = document.getElementById('access-contrast-quick');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionHelp = document.getElementById('access-motion').closest('label').querySelector('small');
  const defaultMotionHelp = motionHelp?.textContent;
  const status = document.getElementById('access-status');
  const storageKey = 'recife-access-v1';
  const defaults = {size:1,contrast:false,texture:false,motion:false,colors:false,font:false};
  let prefs = {...defaults};
  try { const saved = JSON.parse(localStorage.getItem(storageKey) || 'null'); if (saved && typeof saved === 'object') prefs = {...defaults,...saved}; } catch {}
  if (![1,1.15,1.3].includes(Number(prefs.size))) prefs.size = 1;

  const alive = document.querySelector('.movement[data-alive="true"]');
  let aliveRevealed = false;
  let aliveButton = null;
  let aliveContinue = null;
  let aliveHelp = null;
  let aliveStatus = null;
  if (alive) {
    alive.id = 'recife-vivo';
    alive.tabIndex = -1;
    alive.classList.add('movement-alive');
    const bridge = document.createElement('div');
    bridge.className = 'alive-bridge';
    bridge.innerHTML = '<img class="alive-bridge-art" src="assets/linha-matriz.svg" alt="" aria-hidden="true"><div class="alive-bridge-content"><div><p class="eyebrow">DA FERIDA AO PULSO</p><h2>O Recife resiste<br><em>em quem fica.</em></h2></div><div class="alive-bridge-copy"><p>O Recife continua nas mãos que trabalham, nas conversas de calçada e nos livros, discos e filmes que passam de uma pessoa a outra. A arte ocupa paredes e prateleiras; o encontro transforma a rua em lugar de convivência. Entre o concreto e a água, esses gestos mantêm a cidade em movimento.</p><p>Há vida junto às feridas que este percurso mostrou. Reconhecê-la também é defender o direito de morar, trabalhar, criar e permanecer no centro. As cores acompanham quem sustenta esse cotidiano: gente que merece condições para viver a cidade, além de resistir às suas dificuldades.</p></div></div>';
    const controls = document.createElement('div');
    controls.className = 'alive-controls';
    controls.innerHTML = '<button id="alive-reveal" class="alive-button" type="button" aria-pressed="false" aria-controls="recife-vivo" aria-describedby="alive-help"><span>Devolver a cor</span><span aria-hidden="true">↗</span></button><button id="alive-continue" class="alive-button" type="button" hidden>Entrar no Recife Vivo <span aria-hidden="true">↓</span></button><p id="alive-help" class="alive-help"></p><p id="alive-status" class="alive-status" role="status"></p>';
    bridge.querySelector('.alive-bridge-copy').append(controls);
    alive.prepend(bridge);
    aliveButton = controls.querySelector('#alive-reveal');
    aliveContinue = controls.querySelector('#alive-continue');
    aliveHelp = controls.querySelector('#alive-help');
    aliveStatus = controls.querySelector('#alive-status');
    aliveButton.addEventListener('click', () => {
      if (prefs.colors) return;
      aliveRevealed = !aliveRevealed;
      renderAlive(true);
    });
  }
  function renderAlive(announce = false) {
    if (!alive || !aliveButton) return;
    const originalColors = !!prefs.colors;
    const revealed = aliveRevealed || originalColors;
    alive.classList.toggle('alive-revealed', revealed);
    aliveButton.hidden = originalColors;
    aliveButton.disabled = originalColors;
    aliveContinue.hidden = !revealed;
    aliveButton.setAttribute('aria-pressed', String(revealed));
    aliveHelp.textContent = originalColors
      ? 'A preferência “Cores originais” mantém o tratamento de cada fotografia, em cor ou preto e branco. Use o botão para seguir para as fotografias.'
      : revealed
        ? 'As fotografias exibem seu tratamento original. O Trianon permanece em preto e branco. Ative “Devolver a cor” novamente para voltar à apresentação em preto e branco.'
        : 'Ative o botão para revelar o tratamento original das fotografias. A fachada do Trianon e a imagem histórica permanecem em preto e branco.';
    if (announce) {
      aliveStatus.textContent = revealed
        ? 'Recife Vivo ganhou cor. A fachada do Trianon e a imagem histórica permanecem em preto e branco, junto à vida dos sebos.'
        : 'Recife Vivo voltou à apresentação em preto e branco.';
    }
  }
  function applyPreferences({announce = false, save = false} = {}) {
    root.style.setProperty('--reading-scale', String(prefs.size));
    const classes = {contrast:'high-contrast',texture:'clean-view',motion:'reduce-motion',colors:'show-original-colors',font:'simple-type'};
    const effectiveMotion = prefs.motion === true || motionPreference.matches;
    Object.entries(classes).forEach(([key,name]) => {
      const active = key === 'motion' ? effectiveMotion : prefs[key] === true;
      body.classList.toggle(name, active);
      const field = document.getElementById('access-' + key);
      if (field) field.checked = active;
    });
    document.getElementById('access-motion').disabled = motionPreference.matches;
    if (motionHelp) motionHelp.textContent = motionPreference.matches ? 'Redução de movimento ativa nas preferências do dispositivo.' : defaultMotionHelp;
    root.style.scrollBehavior = effectiveMotion ? 'auto' : '';
    quickContrast?.setAttribute('aria-pressed', String(prefs.contrast === true));
    document.querySelectorAll('[data-text-size]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.textSize) === Number(prefs.size))));
    if (save) {
      try { localStorage.setItem(storageKey, JSON.stringify(prefs)); } catch {}
    }
    renderAlive();
    if (announce) status.textContent = 'Preferências aplicadas.';
  }
  function syncContrast() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      prefs.contrast = saved?.contrast === true;
    } catch { return; }
    applyPreferences();
  }
  applyPreferences();
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) syncContrast();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) syncContrast();
  });
  if (quickContrast) {
    quickContrast.hidden = false;
    quickContrast.addEventListener('click', () => {
      prefs.contrast = !prefs.contrast;
      applyPreferences({save:true});
    });
  }
  motionPreference.addEventListener('change', () => applyPreferences());
  const accessTitle = document.getElementById('access-title');
  accessTitle.tabIndex = -1;
  accessOpen.addEventListener('click', () => {
    accessDialog.showModal();
    body.classList.add('dialog-open');
    accessDialog.scrollTop = 0;
    accessTitle.focus({preventScroll:true});
  });
  document.getElementById('access-close').addEventListener('click', () => accessDialog.close());
  accessDialog.addEventListener('close', () => {
    body.classList.remove('dialog-open');
    accessOpen.focus({preventScroll:true});
  });
  accessDialog.addEventListener('click', event => {
    if (event.target !== accessDialog) return;
    const {left, top, right, bottom} = accessDialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) accessDialog.close();
  });
  document.querySelectorAll('[data-text-size]').forEach(button => button.addEventListener('click', () => { prefs.size = Number(button.dataset.textSize); applyPreferences({announce:true,save:true}); }));
  ['contrast','texture','motion','colors','font'].forEach(key => document.getElementById('access-' + key).addEventListener('change', event => { prefs[key] = event.target.checked; applyPreferences({announce:true,save:true}); }));
  document.getElementById('access-reset').addEventListener('click', () => { prefs = {...defaults}; applyPreferences({save:true}); status.textContent = 'Preferências restauradas.'; });

  function decorateExternalLinks(container) {
    container.querySelectorAll('a[target="_blank"]').forEach(link => {
      if (link.hasAttribute('aria-label') || link.querySelector('.newtab-label')) return;
      const note = document.createElement('span');
      note.className = 'sr-only newtab-label';
      note.textContent = ' (abre em nova aba)';
      link.append(note);
    });
  }
  ['ensaio','curta'].forEach(id => { document.getElementById(id).tabIndex = -1; });

  const film = window.RECIFE_DATA?.shortFilm;
  const video = document.getElementById('short-film');
  if (film?.src && video) {
    if (video.getAttribute('src') !== film.src) video.src = film.src;
    if (film.poster && video.getAttribute('poster') !== film.poster) video.poster = film.poster;
    if (film.captionsSrc) {
      const track = document.createElement('track');
      track.kind = 'captions'; track.label = 'Português'; track.srclang = 'pt-BR'; track.src = film.captionsSrc; track.default = true;
      video.append(track);
    }
    const target = document.getElementById('film-transcript');
    if (film.transcript) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Ler a transcrição do curta';
      const text = document.createElement('p');
      text.textContent = film.transcript;
      details.append(summary,text); target.append(details); target.hidden = false;
    }
    if (film.audioDescriptionSrc) {
      const link = document.createElement('a');
      link.href = film.audioDescriptionSrc;
      link.className = 'download-link';
      link.textContent = 'Assistir à versão com audiodescrição';
      target.append(link); target.hidden = false;
    }
    if (film.signLanguageSrc) {
      const link = document.createElement('a');
      link.href = film.signLanguageSrc;
      link.className = 'download-link';
      link.textContent = 'Assistir à versão com interpretação em Libras';
      target.append(link); target.hidden = false;
    }
    const available = [];
    if (film.captionsSrc) available.push('legendas em português');
    if (film.transcript) available.push('transcrição');
    if (film.audioDescriptionSrc) available.push('versão com audiodescrição');
    if (film.signLanguageSrc) available.push('interpretação em Libras');
    if (available.length) document.querySelector('.film-access-note').textContent += ' Também há ' + available.join(', ') + '.';
  }
  video?.addEventListener('play', () => {
    document.dispatchEvent(new Event('recife:pause-music'));
    if (!document.getElementById('reading-stop').hidden) document.getElementById('reading-stop').click();
  });
  decorateExternalLinks(document);
})();
