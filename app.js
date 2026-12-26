(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const statusValue = $('statusValue');
  const revealButton = $('revealButton');
  const terminal = $('terminal');
  const heartStage = $('heartStage');
  const heartCloud = $('heartCloud');
  const againButton = $('againButton');
  if (!statusValue || !revealButton || !terminal || !heartStage || !heartCloud || !againButton) {
    console.error('Heart miniapp: required HTML element is missing.');
    return;
  }

  // Top rows use two separate lobes; subsequent rows widen then taper to a point.
  const rows = [
    { segments: [{ w: 39, words: ['Nakupenda', 'Volim te'] }, { w: 39, words: ['Mahal kita', 'T’estimo'] }] },
    { segments: [{ w: 45, words: ['Я тебя люблю', 'Amo-te', '愛してます'] }, { w: 45, words: ['Jag älskar dig', 'Eu te amo', 'أحبك'] }] },
    { w: 70, words: ['Volim te', 'Обичам те', 'T’estimo', 'Jag älskar dig', 'Nakupenda'] },
    { w: 84, words: ['אני אוהב אותך', 'Amo-te', '愛してます', 'Eu te amo', 'S’ αγαπώ', 'Я тебя люблю'] },
    { w: 94, words: ['Seni seviyorum', 'Miluji tě', 'Kocham cię', 'Ik hou van jou', 'Je t’aime', 'Ti amo'] },
    { w: 100, words: ['Te amo', 'I love you', 'Ich liebe dich', 'Jeg elsker dig', 'Aš tave myliu', 'Ez te iubesc'] },
    { w: 100, words: ['Nakupenda', 'Mahal kita', 'Volim te', 'Обичам те', 'T’estimo', 'Jag älskar dig'] },
    { w: 100, words: ['Amo-te', '愛してます', 'Eu te amo', 'S’ αγαπώ', 'Я тебя люблю', 'Seni seviyorum'] },
    { w: 100, words: ['Miluji tě', 'Kocham cię', 'Ik hou van jou', 'Je t’aime', 'Ti amo', 'Te amo'] },
    { w: 100, words: ['I love you', 'Ich liebe dich', 'Jeg elsker dig', 'Aš tave myliu', 'Ez te iubesc', 'люблю тебя'] },
    { w: 96, words: ['Я люблю тебя', '사랑해', '愛してる', 'אני אוהב אותך', 'أحبك', 'Volim te'] },
    { w: 90, words: ['Nakupenda', 'Mahal kita', 'T’estimo', 'Jag älskar dig', 'Обичам те'] },
    { w: 82, words: ['Amo-te', '愛してます', 'Eu te amo', 'S’ αγαπώ', 'Я тебя люблю'] },
    { w: 72, words: ['Seni seviyorum', 'Miluji tě', 'Kocham cię', 'Ik hou van jou'] },
    { w: 62, words: ['Je t’aime', 'Ti amo', 'Te amo', 'I love you'] },
    { w: 51, words: ['Ich liebe dich', 'Jeg elsker dig', 'Aš tave myliu'] },
    { w: 40, words: ['Ez te iubesc', 'люблю тебя', 'Я люблю тебя'] },
    { w: 29, words: ['사랑해', '愛してる'] },
    { w: 18, words: ['I love you'] }
  ];

  function makeWord(phrase, index) {
    const word = document.createElement('span');
    word.className = 'word' + (index % 9 === 0 ? ' white' : '');
    word.textContent = phrase;
    word.style.transitionDelay = `${Math.min(index * 28, 1400)}ms`;
    return word;
  }

  function buildHeart() {
    heartCloud.replaceChildren();
    let index = 0;
    rows.forEach((row) => {
      const line = document.createElement('div');
      line.className = 'heart-line';
      if (row.segments) {
        row.segments.forEach((segmentData) => {
          const segment = document.createElement('div');
          segment.className = 'heart-segment';
          segment.style.flex = `0 0 ${segmentData.w}%`;
          segmentData.words.forEach((phrase) => segment.appendChild(makeWord(phrase, index++)));
          line.appendChild(segment);
        });
        line.style.width = '100%';
      } else {
        line.style.width = `${row.w}%`;
        row.words.forEach((phrase) => line.appendChild(makeWord(phrase, index++)));
      }
      heartCloud.appendChild(line);
    });
  }

  function reveal() {
    revealButton.disabled = true;
    terminal.style.transition = 'opacity .45s ease';
    terminal.style.opacity = '0';
    window.setTimeout(() => {
      terminal.hidden = true;
      heartStage.hidden = false;
      againButton.hidden = false;
      buildHeart();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        heartCloud.querySelectorAll('.word').forEach((word) => word.classList.add('visible'));
      }));
    }, 480);
  }

  function restart() {
    againButton.hidden = true;
    heartStage.hidden = true;
    terminal.hidden = false;
    terminal.style.opacity = '1';
    revealButton.disabled = false;
    statusValue.textContent = 'READY';
  }

  revealButton.addEventListener('click', reveal);
  againButton.addEventListener('click', restart);
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor('#000000'); } catch (_) {}
    try { tg.setBackgroundColor('#000000'); } catch (_) {}
  }
  window.setTimeout(() => {
    statusValue.textContent = 'READY';
    revealButton.disabled = false;
  }, 900);
})();
