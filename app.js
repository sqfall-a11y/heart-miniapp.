(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const statusValue = $('statusValue');
  const revealButton = $('revealButton');
  const terminal = $('terminal');
  const heartStage = $('heartStage');
  const heartCloud = $('heartCloud');
  const againButton = $('againButton');

  // Row widths reproduce the two upper lobes, broad shoulders and pointed base.
  const rows = [
    { w: 42, words: ['Nakupenda', 'Mahal kita'] },
    { w: 60, words: ['Volim te', 'Обичам те', 'T’estimo', 'Jag älskar dig'] },
    { w: 76, words: ['אני אוהב אותך', 'أحبك', 'Amo-te', '愛してます', 'Eu te amo', 'S’ αγαπώ'] },
    { w: 88, words: ['Я тебя люблю', 'Seni seviyorum', 'Miluji tě', 'Kocham cię', 'Ik hou van jou', 'Je t’aime'] },
    { w: 96, words: ['Ti amo', 'Te amo', 'I love you', 'Ich liebe dich', 'Jeg elsker dig', 'Aš tave myliu', 'Ez te iubesc'] },
    { w: 100, words: ['Nakupenda', 'Mahal kita', 'Volim te', 'Обичам те', 'T’estimo', 'Jag älskar dig', 'Amo-te', '愛してます'] },
    { w: 100, words: ['Eu te amo', 'S’ αγαπώ', 'Я тебя люблю', 'Seni seviyorum', 'Miluji tě', 'Kocham cię', 'Ik hou van jou', 'Je t’aime'] },
    { w: 100, words: ['Ti amo', 'Te amo', 'I love you', 'Ich liebe dich', 'Jeg elsker dig', 'Aš tave myliu', 'Ez te iubesc', 'люблю тебя'] },
    { w: 96, words: ['Я люблю тебя', '사랑해', '愛してる', 'אני אוהב אותך', 'أحبك', 'Volim te', 'Nakupenda'] },
    { w: 88, words: ['Mahal kita', 'T’estimo', 'Jag älskar dig', 'Eu te amo', 'Amo-te', '愛してます'] },
    { w: 78, words: ['S’ αγαπώ', 'Я тебя люблю', 'Seni seviyorum', 'Miluji tě', 'Kocham cię', 'Ik hou van jou'] },
    { w: 66, words: ['Je t’aime', 'Ti amo', 'Te amo', 'I love you', 'Ich liebe dich'] },
    { w: 54, words: ['Jeg elsker dig', 'Aš tave myliu', 'Ez te iubesc', 'люблю тебя'] },
    { w: 42, words: ['Я люблю тебя', '사랑해', '愛してる'] },
    { w: 30, words: ['Te amo', 'Seni seviyorum'] },
    { w: 19, words: ['I love you'] }
  ];

  function buildHeart() {
    heartCloud.replaceChildren();
    let index = 0;
    rows.forEach((row, rowIndex) => {
      const line = document.createElement('div');
      line.className = 'heart-line';
      line.style.width = `${row.w}%`;
      line.style.setProperty('--count', row.words.length);
      // A central gap on the first row makes the cleft between the heart lobes.
      if (rowIndex === 0) line.style.width = '42%';
      row.words.forEach((phrase) => {
        const word = document.createElement('span');
        word.className = 'word' + (index % 9 === 0 ? ' white' : '');
        word.textContent = phrase;
        word.style.transitionDelay = `${Math.min(index * 24, 1200)}ms`;
        line.appendChild(word);
        index++;
      });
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
  }, 1700);
})();
