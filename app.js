(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const statusValue = $('statusValue');
  const revealButton = $('revealButton');
  const terminal = $('terminal');
  const heartStage = $('heartStage');
  const heartCloud = $('heartCloud');
  const againButton = $('againButton');

  // Повторяющиеся признания, как в ролике: короткие фразы на разных языках.
  const phrases = [
    'I love you', 'Ich liebe dich', 'Je t’aime', 'Ti amo', 'Te amo',
    'Я тебя люблю', 'Seni seviyorum', '愛してる', '사랑해', 'Я люблю тебя',
    'Miluji tě', 'Kocham cię', 'Ik hou van jou', 'Amo-te', '愛してます',
    'Ես քեզ սիրում եմ', 'אני אוהב אותך', 'أنا أحبك', 'Σ’ αγαπώ', 'Jag älskar dig',
    'Volim te', 'Обичам те', 'T’estimo', 'Nakupenda', 'Mahal kita',
    'Te iubesc', ' люблю тебя ', 'Jeg elsker dig', 'Aš tave myliu', 'Ez te iubesc'
  ];

  function heartPoints(count) {
    // Точки внутри классической параметрической формы сердца.
    const candidates = [];
    const size = 190;
    for (let y = -1.12; y <= 1.12; y += 0.045) {
      for (let x = -1.12; x <= 1.12; x += 0.045) {
        const xx = x * size / 2;
        const yy = -y * size / 2;
        const equation = Math.pow(xx * xx + yy * yy - size * size / 4, 3) - xx * xx * yy * yy * yy;
        if (equation <= 0) candidates.push({ x, y });
      }
    }
    // Сетка прореживается равномерно, чтобы слова не накладывались слишком сильно.
    const step = Math.max(1, Math.floor(candidates.length / count));
    const selected = candidates.filter((_, i) => i % step === 0).slice(0, count);
    return selected;
  }

  function buildHeart() {
    heartCloud.replaceChildren();
    const cloudWidth = heartCloud.clientWidth;
    const cloudHeight = heartCloud.clientHeight;
    const points = heartPoints(145);
    points.forEach((point, index) => {
      const word = document.createElement('span');
      word.className = 'word' + (index % 11 === 0 ? ' white' : '');
      word.textContent = phrases[index % phrases.length];
      // Координаты в процентах сохраняют форму на любом размере экрана.
      word.style.left = `${50 + point.x * 43}%`;
      word.style.top = `${48 - point.y * 43}%`;
      word.style.transitionDelay = `${Math.min(index * 9, 1100)}ms`;
      word.dataset.index = String(index);
      heartCloud.appendChild(word);
    });
    // Доступ к размерам нужен для пересчёта при смене ориентации.
    heartCloud.dataset.width = String(cloudWidth);
    heartCloud.dataset.height = String(cloudHeight);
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
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          heartCloud.querySelectorAll('.word').forEach((word) => word.classList.add('visible'));
        });
      });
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

  // Telegram Web App: раскрываем приложение на весь экран, если оно открыто в Telegram.
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor('#000000'); } catch (_) { /* не поддерживается старой версией клиента */ }
    try { tg.setBackgroundColor('#000000'); } catch (_) { /* не поддерживается старой версией клиента */ }
  }

  // Имитация короткой загрузки из исходного видео.
  window.setTimeout(() => {
    statusValue.textContent = 'READY';
    revealButton.disabled = false;
  }, 1700);
})();
