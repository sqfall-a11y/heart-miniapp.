(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const statusValue = $('statusValue');
  const revealButton = $('revealButton');
  const terminal = $('terminal');
  const heartStage = $('heartStage');
  const heartCloud = $('heartCloud');
  const againButton = $('againButton');

  const rows = [
    { top: 5, width: 68, words: ['Nakupenda','Mahal kita'] },
    { top: 9, width: 82, words: ['Volim te','Обичам те','T’estimo'] },
    { top: 13, width: 92, words: ['אני אוהב אותך','أحبك','Jag älskar dig'] },
    { top: 17, width: 96, words: ['Amo-te','愛してます','Eu te amo','S’ αγαπώ'] },
    { top: 21, width: 98, words: ['Я тебя люблю','Miluji tě','Kocham cię','Ik hou van jou'] },
    { top: 25, width: 100, words: ['Я тебя люблю','Seni seviyorum','愛してる','사랑해'] },
    { top: 29, width: 100, words: ['Je t’aime','Ti amo','Te amo','I love you','Ich liebe dich'] },
    { top: 33, width: 100, words: ['Mahal kita','Te iubesc','люблю тебя','Jeg elsker dig'] },
    { top: 37, width: 100, words: ['Jag älskar dig','Volim te','Обичам те','T’estimo'] },
    { top: 41, width: 100, words: ['Eu te amo','אני אוהב אותך','أحبك','S’ αγαπώ'] },
    { top: 45, width: 100, words: ['Kocham cię','Ik hou van jou','Amo-te','愛してます'] },
    { top: 49, width: 100, words: ['Je t’aime','Ti amo','Te amo','Я тебя люблю','Miluji tě'] },
    { top: 53, width: 96, words: ['Aš tave myliu','Ez te iubesc','I love you','Ich liebe dich'] },
    { top: 57, width: 92, words: ['Nakupenda','Mahal kita','Te iubesc','люблю тебя'] },
    { top: 61, width: 86, words: ['Jag älskar dig','Volim te','Обичам те','T’estimo'] },
    { top: 65, width: 78, words: ['愛してます','Eu te amo','אני אוהב אותך'] },
    { top: 69, width: 70, words: ['Amo-te','S’ αγαπώ','أحبك'] },
    { top: 73, width: 62, words: ['Miluji tě','Kocham cię','Ik hou van jou'] },
    { top: 77, width: 54, words: ['愛してる','사랑해','Я люблю тебя'] },
    { top: 81, width: 46, words: ['Te amo','Seni seviyorum'] },
    { top: 85, width: 36, words: ['Je t’aime','Ti amo'] },
    { top: 89, width: 27, words: ['I love you','Ich liebe dich'] }
  ];

  function buildHeart() {
    heartCloud.replaceChildren();
    let wordIndex = 0;
    rows.forEach((row) => {
      const line = document.createElement('div');
      line.className = 'heart-line';
      line.style.top = `${row.top}%`;
      line.style.width = `${row.width}%`;
      line.style.left = '50%';
      line.style.transform = 'translateX(-50%)';
      line.style.position = 'absolute';
      line.style.display = 'flex';
      line.style.alignItems = 'center';
      line.style.justifyContent = 'space-between';
      line.style.gap = '2px';
      line.style.whiteSpace = 'nowrap';
      row.words.forEach((phrase) => {
        const word = document.createElement('span');
        word.className = 'word' + (wordIndex % 8 === 0 ? ' white' : '');
        word.textContent = phrase;
        word.style.transitionDelay = `${Math.min(wordIndex * 35, 1300)}ms`;
        line.appendChild(word);
        wordIndex++;
      });
      heartCloud.appendChild(line);
    });
    // The top two lobes are separated to form the central notch.
    const topLine = heartCloud.querySelector('.heart-line');
    if (topLine) {
      topLine.style.width = '68%';
      topLine.style.justifyContent = 'space-between';
    }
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
