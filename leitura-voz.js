(() => {
  'use strict';

  const panel = document.getElementById('leitura-voz');
  const unavailable = document.getElementById('leitura-voz-indisponivel');
  const main = document.getElementById('conteudo-texto');
  const synth = window.speechSynthesis;
  if (!panel || !main) return;
  if (!synth || typeof SpeechSynthesisUtterance !== 'function') {
    unavailable.hidden = false;
    return;
  }

  const start = document.getElementById('leitura-iniciar');
  const help = document.getElementById('leitura-ajuda-voz');
  const pause = document.getElementById('leitura-pausa');
  const stop = document.getElementById('leitura-parar');
  const nextChapter = document.getElementById('leitura-proximo');
  const playback = document.getElementById('leitura-reproducao');
  const speed = document.getElementById('leitura-velocidade');
  const voiceSelect = document.getElementById('leitura-voz-escolha');
  const voiceSample = document.getElementById('leitura-teste-voz');
  const voiceHint = document.getElementById('leitura-voz-dica');
  const chapter = document.getElementById('leitura-capitulo');
  const continuous = document.getElementById('leitura-continuar');
  const status = document.getElementById('leitura-voz-status');
  const sections = Array.from(main.querySelectorAll(':scope > section[id]'));
  const players = Array.from(document.querySelectorAll('.text-music audio'));
  const spokenBlocks = 'h2, h3, h4, h5, h6, p, li, blockquote, summary';
  const skipped = 'nav, button, audio, [hidden], [aria-hidden="true"], .eyebrow';
  const dates = new Intl.DateTimeFormat('pt-BR', {dateStyle: 'long', timeZone: 'UTC'});
  const maxChunk = 210;
  let session;
  let utterance;
  let watchdog;

  function textForVoice(element) {
    const copy = element.cloneNode(true);
    copy.querySelectorAll(skipped).forEach(node => node.remove());
    copy.querySelectorAll('br').forEach(br => br.replaceWith(' '));
    const text = copy.textContent
      .replace(/https?:\/\/\S+/gi, '')
      .replace(/[↗↘↓↑]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\s*·\s*/g, '. ')
      .replace(/\b(\d{2})\/(\d{2})\/(\d{4})\b/g, (_, day, month, year) => dates.format(new Date(Date.UTC(year, month - 1, day))));
    if (element.classList.contains('text-photo-credit')) return 'Créditos da fotografia. ' + text;
    if (element.matches('h3') && /^\d{2}\. /.test(text)) return 'Foto ' + text;
    return text;
  }

  function chunks(text) {
    const result = [];
    while (text.length > maxChunk) {
      const excerpt = text.slice(0, maxChunk);
      const punctuation = [...excerpt.matchAll(/[.!?;:]\s/g)].pop();
      const sentenceEnd = punctuation ? punctuation.index + 1 : 0;
      const boundary = sentenceEnd > maxChunk / 2 ? sentenceEnd : excerpt.lastIndexOf(' ');
      const end = boundary > 0 ? boundary : maxChunk;
      result.push(text.slice(0, end));
      text = text.slice(end).trimStart();
    }
    if (text) result.push(text);
    return result;
  }

  function blocksFor(section) {
    return [...section.querySelectorAll(spokenBlocks)].filter(element =>
      !element.closest(skipped) && !element.querySelector(spokenBlocks)
    ).flatMap(element => chunks(textForVoice(element)));
  }

  const voicePreferenceKey = 'recife-leitura-voz';
  const isBrazilian = voice => /^pt[-_]br$/i.test(voice.lang);
  const voiceKey = voice => voice.voiceURI || voice.lang + ':' + voice.name;
  const qualityName = /natural|neural|premium|enhanced|high quality|alta qualidade|aprimorada/i;
  let voicePreference = '';
  try { voicePreference = localStorage.getItem(voicePreferenceKey) || ''; } catch {}

  function portugueseVoices() {
    const score = voice => (isBrazilian(voice) ? 4 : 0) + (qualityName.test(voice.name) ? 2 : 0) + (voice.default ? 1 : 0);
    return synth.getVoices().filter(voice => /^pt(?:$|[-_])/i.test(voice.lang))
      .sort((left, right) => score(right) - score(left));
  }

  function updateVoiceChoices() {
    const voices = portugueseVoices();
    voiceSelect.replaceChildren(new Option('Automática', ''));
    voices.forEach(voice => {
      const locale = isBrazilian(voice) ? 'Brasil' : /^pt[-_]pt$/i.test(voice.lang) ? 'Portugal' : voice.lang;
      voiceSelect.add(new Option(voice.name + ' · ' + locale, voiceKey(voice)));
    });
    voiceSelect.value = voices.some(voice => voiceKey(voice) === voicePreference) ? voicePreference : '';
    voiceSelect.disabled = !voices.length;
    voiceHint.textContent = voices.length
      ? 'Use a amostra para comparar as vozes disponíveis neste aparelho.'
      : 'O navegador ainda não informou vozes em português. A narração tentará usar a voz padrão.';
  }

  function voiceForPortuguese() {
    const voices = portugueseVoices();
    return voices.find(voice => voiceKey(voice) === voiceSelect.value) || voices[0];
  }

  function finish(message, restoreFocus = true) {
    const trigger = session?.trigger;
    const restore = restoreFocus && playback.contains(document.activeElement);
    session = null;
    utterance = null;
    clearTimeout(watchdog);
    synth.cancel();
    playback.hidden = true;
    pause.textContent = 'Pausar leitura';
    status.textContent = message;
    if (restore) (trigger?.isConnected ? trigger : start).focus();
  }

  function playbackFailed() {
    finish('Não foi possível continuar a leitura em voz. Tente iniciar de novo ou siga pelo texto na página.');
  }

  function watchProgress() {
    clearTimeout(watchdog);
    watchdog = setTimeout(playbackFailed, 35000);
  }

  function speakNext() {
    if (!session || session.paused || utterance) return;
    const group = session.groups[session.group];
    if (!group) {
      finish('Leitura concluída.');
      return;
    }
    const text = group.blocks[session.block];
    if (!text) {
      session.group++;
      session.block = 0;
      speakNext();
      return;
    }
    if (session.block === 0) {
      status.textContent = 'Lendo ' + group.title.replace(/[.!?]$/, '') + '.';
      if (group.sectionIndex !== undefined) chapter.value = sections[group.sectionIndex].id;
      const canAdvance = group.sectionIndex !== undefined && group.sectionIndex + 1 < sections.length;
      if (!canAdvance && document.activeElement === nextChapter) pause.focus();
      nextChapter.hidden = !canAdvance;
    }
    const next = new SpeechSynthesisUtterance(text);
    utterance = next;
    next.lang = session.voice?.lang || 'pt-BR';
    if (session.voice) next.voice = session.voice;
    next.rate = Number(speed.value) || 1;
    next.onend = () => {
      if (utterance !== next) return;
      clearTimeout(watchdog);
      utterance = null;
      session.block++;
      speakNext();
    };
    next.onerror = () => {
      if (utterance !== next) return;
      if (session.paused) {
        utterance = null;
        return;
      }
      playbackFailed();
    };
    watchProgress();
    synth.speak(next);
  }

  function pauseMusic() {
    players.forEach(player => player.pause());
  }

  function begin(groups, trigger) {
    if (session) finish('', false);
    pauseMusic();
    synth.resume();
    session = {groups, group: 0, block: 0, trigger, paused: false, voice: voiceForPortuguese()};
    playback.hidden = false;
    speakNext();
  }

  function startChapter(id, trigger) {
    const first = Math.max(0, sections.findIndex(section => section.id === id));
    const selected = continuous.checked ? sections.slice(first) : [sections[first]];
    chapter.value = sections[first].id;
    begin(selected.map(section => ({
      sectionIndex: sections.indexOf(section),
      title: textForVoice(section.querySelector('h2')),
      blocks: blocksFor(section)
    })), trigger);
  }

  function pauseReading(message = 'Leitura pausada.') {
    if (!session || session.paused) return;
    session.paused = true;
    synth.pause();
    clearTimeout(watchdog);
    pause.textContent = 'Retomar leitura';
    status.textContent = message;
  }

  voiceSelect.addEventListener('change', () => {
    voicePreference = voiceSelect.value;
    try { localStorage.setItem(voicePreferenceKey, voicePreference); } catch {}
    if (session) {
      session.voice = voiceForPortuguese();
      status.textContent = 'A voz selecionada entra no próximo trecho.';
    }
  });
  synth.addEventListener('voiceschanged', updateVoiceChoices);
  updateVoiceChoices();
  voiceSample.addEventListener('click', () => begin([{
    title: 'a amostra da voz',
    blocks: ['Uma faixa de sol corta o beco e faz saltar o reboco das fachadas. O ensaio começa por essa fresta: para ver o Centro, é preciso entrar nele a pé.']
  }], voiceSample));
  start.addEventListener('click', () => startChapter(chapter.value, start));
  help.addEventListener('click', () => begin([{
    title: 'as instruções',
    blocks: [
      'Escolha um capítulo e ative Ouvir o percurso. Se a opção de continuar estiver marcada, a voz segue para os capítulos seguintes.',
      'Use Pausar ou Retomar para acompanhar no seu tempo. Use Próximo capítulo para avançar. Ative Parar leitura ou pressione Escape para encerrar.',
      'Você pode mudar a velocidade da voz. Se usa TalkBack ou VoiceOver, encontre as instruções no link Ajuda para leitor de tela.'
    ]
  }], help));
  pause.addEventListener('click', () => {
    if (!session) return;
    if (!session.paused) {
      pauseReading();
      return;
    }
    pauseMusic();
    session.paused = false;
    synth.resume();
    pause.textContent = 'Pausar leitura';
    status.textContent = 'Leitura retomada.';
    if (utterance) watchProgress();
    else speakNext();
  });
  nextChapter.addEventListener('click', () => {
    const current = session?.groups[session.group]?.sectionIndex;
    const next = current === undefined ? null : sections[current + 1];
    if (!next) return;
    const restore = document.activeElement === nextChapter;
    startChapter(next.id, session.trigger);
    if (restore && !playback.hidden) (nextChapter.hidden ? pause : nextChapter).focus();
  });
  stop.addEventListener('click', () => finish('Leitura encerrada.'));
  players.forEach(player => player.addEventListener('play', () => pauseReading('Leitura pausada para ouvir a música.')));
  document.addEventListener('keydown', event => {
    if (!session || event.defaultPrevented || event.key !== 'Escape' ||
      event.target.closest?.('input, select, textarea, audio, video, [contenteditable], dialog[open]')) return;
    event.preventDefault();
    finish('Leitura encerrada.');
  });
  window.addEventListener('pagehide', () => {
    if (session) finish('', false);
  });

  sections.forEach(section => {
    const heading = section.querySelector('h2');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'leitura-ouvir-trecho';
    button.textContent = 'Ouvir a partir daqui';
    button.setAttribute('aria-label', 'Ouvir a partir de ' + textForVoice(heading));
    button.addEventListener('click', () => startChapter(section.id, button));
    heading.after(button);
  });
  panel.hidden = false;
})();
