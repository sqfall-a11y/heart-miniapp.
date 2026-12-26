(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const statusValue = $('statusValue');
  const revealButton = $('revealButton');
  const terminal = $('terminal');
  const heartStage = $('heartStage');
  const heartCloud = $('heartCloud');
  const againButton = $('againButton');

  const phrases = [
    'Nakupenda','Mahal kita','Volim te','Обичам те','T’estimo','Jag älskar dig',
    'אני אוהב אותך','أحبك','Amo-te','愛してます','Eu te amo','S’ αγαπώ',
    'Я тебя люблю','Seni seviyorum','Miluji tě','Kocham cię','Ik hou van jou',
    'Je t’aime','Ti amo','Te amo','I love you','Ich liebe dich','Jeg elsker dig',
    'Aš tave myliu','Ez te iubesc','люблю тебя','Я люблю тебя','사랑해','愛してる',
    'אני אוהב אותך','أحبك','Volim te','Nakupenda','Mahal kita','T’estimo'
  ];

  // Each row is a horizontal line of words. The changing row widths create
  // the two rounded lobes, central notch, wide shoulders and pointed base.
  const rows = [
    { y: 7, spans: [[29, 46], [54, 71]] },
    { y: 12, spans: [[20, 47], [53, 80]] },
    { y: 17, spans: [[13, 87]] },
    { y: 22, spans: [[9, 91]] },
    { y: 27, spans: [[7, 93]] },
    { y: 32, spans: [[6, 94]] },
    { y: 37, spans: [[5, 95]] },
    { y: 42, spans: [[5, 95]] },
    { y: 47, spans: [[6, 94]] },
    { y: 52, spans: [[8, 92]] },
    { y: 57, spans: [[11, 89]] },
    { y: 62, spans: [[15, 85]] },
    { y: 67, spans: [[20, 80]] },
    { y: 72, spans: [[25, 75]] },
    { y: 77, spans: [[31, 69]] },
    { y: 82, spans: [[37, 63]] },
    { y: 87, spans: [[43, 57]] },
    { y: 92, spans: [[47, 53]] }
  ];

  function buildHeart() {
    heartCloud.replaceChildren();
    let phraseIndex = 0;
    let wordIndex = 0;

    rows.forEach((row, rowIndex) => {
      row.spans.forEach(([left, right]) => {
        // Keep phrase spacing regular, like the reference frame.
        const usableWidth = right - left;
        const count = Math.max(1, Math.floor(usableWidth / 10.2));
        for (let i = 0; i < count; i++) {
          const word = document.createElement('span');
          word.className = 'word' + (wordIndex % 9 === 0 ? ' white' : '');
          word.textContent = phrases[phraseIndex++ % phrases.length];
          const x = left + (i + 0.5) * usableWidth / count;
          word.style.left = `${x}%`;
          word.style.top = `${row.y}%`;
          word.style.transitionDelay = `${Math.min(wordIndex * 12, 1500)}ms`;
          heartCloud.appendChild(word);
          wordIndex++;
        }
      });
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
