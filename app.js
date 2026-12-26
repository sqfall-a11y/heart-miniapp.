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

  const SVG_NS = 'http://www.w3.org/2000/svg';
  // Coordinates use one fixed viewBox, so the shape scales proportionally
  // instead of being rearranged differently on iPhone and Android.
  const rows = [
    { y: 82, segments: [{ x: 65, w: 190, words: ['Nakupenda', 'Volim te'] }, { x: 345, w: 190, words: ['Mahal kita', 'T’estimo'] }] },
    { y: 126, segments: [{ x: 42, w: 224, words: ['Я тебя люблю', 'Amo-te'] }, { x: 334, w: 224, words: ['Jag älskar dig', 'Eu te amo'] }] },
    { y: 170, w: 530, words: ['Обичам те', 'S’ αγαπώ', '愛してます', 'أحبك'] },
    { y: 214, w: 570, words: ['Volim te', 'Miluji tě', 'Kocham cię', 'Ik hou van jou'] },
    { y: 258, w: 590, words: ['Je t’aime', 'Ti amo', 'Te amo', 'I love you', 'Ich liebe dich'] },
    { y: 302, w: 600, words: ['Nakupenda', 'Mahal kita', 'Volim te', 'Обичам те', 'T’estimo'] },
    { y: 346, w: 600, words: ['Jag älskar dig', 'Amo-te', '愛してます', 'Eu te amo', 'S’ αγαπώ'] },
    { y: 390, w: 600, words: ['Я тебя люблю', 'Seni seviyorum', 'Miluji tě', 'Kocham cię', 'Ik hou van jou'] },
    { y: 434, w: 600, words: ['Je t’aime', 'Ti amo', 'Te amo', 'I love you', 'Ich liebe dich', 'Jeg elsker dig'] },
    { y: 478, w: 570, words: ['Aš tave myliu', 'Ez te iubesc', 'люблю тебя', 'Я люблю тебя', '사랑해'] },
    { y: 522, w: 540, words: ['愛してる', 'אני אוהב אותך', 'أحبك', 'Volim te', 'Nakupenda'] },
    { y: 566, w: 500, words: ['Mahal kita', 'T’estimo', 'Jag älskar dig', 'Обичам те', 'Eu te amo'] },
    { y: 610, w: 450, words: ['Amo-te', '愛してます', 'S’ αγαπώ', 'Я тебя люблю'] },
    { y: 654, w: 390, words: ['Seni seviyorum', 'Miluji tě', 'Kocham cię', 'Ik hou van jou'] },
    { y: 698, w: 320, words: ['Je t’aime', 'Ti amo', 'Te amo', 'I love you'] },
    { y: 742, w: 250, words: ['Ich liebe dich', 'Jeg elsker dig', 'Aš tave myliu'] },
    { y: 786, w: 160, words: ['Ez te iubesc', 'Я люблю тебя'] },
    { y: 830, w: 70, words: ['사랑해'] }
  ];

  function svgNode(name, attrs) {
    const node = document.createElementNS(SVG_NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    return node;
  }

  function buildHeart() {
    heartCloud.replaceChildren();
    const svg = svgNode('svg', {
      viewBox: '0 0 600 900',
      role: 'img',
      'aria-label': 'Сердце из признаний на разных языках',
      preserveAspectRatio: 'xMidYMid meet'
    });

    // Canvas metrics prevent phrases from colliding. If a row is crowded,
    // its font is reduced as a whole while preserving equal visual rhythm.
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const baseSize = 22;
    context.font = `600 ${baseSize}px "Courier New", Courier, monospace`;
    let wordIndex = 0;

    rows.forEach((row) => {
      const segments = row.segments || [{ x: (600 - row.w) / 2, w: row.w, words: row.words }];
      segments.forEach((segment) => {
        const words = segment.words;
        const gap = 12;
        const widths = words.map((phrase) => context.measureText(phrase).width);
        const naturalWidth = widths.reduce((sum, width) => sum + width, 0) + gap * (words.length - 1);
        const scale = Math.min(1, segment.w / naturalWidth);
        const fontSize = baseSize * scale;
        const scaledWidths = widths.map((width) => width * scale);
        const totalWidth = scaledWidths.reduce((sum, width) => sum + width, 0) + gap * scale * (words.length - 1);
        let cursor = segment.x + (segment.w - totalWidth) / 2;

        words.forEach((phrase, index) => {
          const width = scaledWidths[index];
          const text = svgNode('text', {
            x: cursor + width / 2,
            y: row.y,
            'font-size': fontSize,
            class: `heart-word${wordIndex % 8 === 0 ? ' white' : ''}`,
            'aria-label': phrase
          });
          text.textContent = phrase;
          text.style.transitionDelay = `${Math.min(wordIndex * 24, 1250)}ms`;
          svg.appendChild(text);
          cursor += width + gap * scale;
          wordIndex += 1;
        });
      });
    });

    heartCloud.appendChild(svg);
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
        heartCloud.querySelectorAll('.heart-word').forEach((word) => word.classList.add('visible'));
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
