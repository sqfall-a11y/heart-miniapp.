(() => {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const statusValue = byId('statusValue');
  const revealButton = byId('revealButton');
  const terminal = byId('terminal');
  const heartStage = byId('heartStage');
  const heartCloud = byId('heartCloud');
  const againButton = byId('againButton');

  if (![statusValue, revealButton, terminal, heartStage, heartCloud, againButton].every(Boolean)) {
    console.error('Heart miniapp: required HTML element is missing.');
    return;
  }

  const phrases = [
    ['English', 'I love you'], ['French', 'Je t’aime'], ['Italian', 'Ti amo'],
    ['Spanish', 'Te amo'], ['German', 'Ich liebe dich'], ['Russian', 'Я тебя люблю'],
    ['Portuguese', 'Eu te amo'], ['Croatian', 'Volim te'], ['Japanese', '愛してる'],
    ['Korean', '사랑해'], ['Arabic', 'أحبك'], ['Hebrew', 'אני אוהב אותך'],
    ['Turkish', 'Seni seviyorum'], ['Filipino', 'Mahal kita'], ['Swahili', 'Nakupenda'],
    ['Swedish', 'Jag älskar dig'], ['Polish', 'Kocham cię'], ['Dutch', 'Ik hou van jou'],
    ['Bulgarian', 'Обичам те'], ['Czech', 'Miluji tě'], ['Lithuanian', 'Aš tave myliu'],
    ['Romanian', 'Te iubesc'], ['Greek', 'Σ’ αγαπώ'], ['Danish', 'Jeg elsker dig'],
    ['Hungarian', 'Szeretlek'], ['Finnish', 'Rakastan sinua'], ['Norwegian', 'Jeg elsker deg'],
    ['Icelandic', 'Ég elska þig'], ['Ukrainian', 'Я кохаю тебе'], ['Basque', 'Maite zaitut'],
    ['Estonian', 'Ma armastan sind'], ['Latvian', 'Es tevi mīlu'], ['Albanian', 'Të dua'],
    ['Armenian', 'Ես քեզ սիրում եմ'], ['Georgian', 'მიყვარხარ'], ['Azerbaijani', 'Mən səni sevirəm'],
    ['Vietnamese', 'Anh yêu em'], ['Indonesian', 'Aku cinta kamu'], ['Malay', 'Saya cinta padamu'],
    ['Thai', 'ฉันรักคุณ'], ['Hindi', 'मैं तुमसे प्यार करता हूँ'], ['Bengali', 'আমি তোমাকে ভালোবাসি'],
    ['Urdu', 'میں تم سے محبت کرتا ہوں'], ['Persian', 'دوستت دارم'], ['Maltese', 'Inħobbok'],
    ['Luxembourgish', 'Ech hunn dech gär'], ['Hawaiian', 'Aloha wau iā ʻoe']
  ];

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const svgNode = (name, attrs = {}) => {
    const node = document.createElementNS(SVG_NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    return node;
  };

  // A classic symmetrical heart outline, sampled from cubic Bezier curves.
  // Horizontal intersections naturally create two separate lobes near the notch.
  function heartPolygon() {
    const curves = [
      [[300,545],[255,500],[45,365],[45,215]],
      [[45,215],[45,105],[180,55],[300,175]],
      [[300,175],[420,55],[555,105],[555,215]],
      [[555,215],[555,365],[345,500],[300,545]]
    ];
    const points = [];
    for (const c of curves) {
      for (let i = 0; i < 160; i++) {
        const t = i / 160, u = 1 - t;
        const x = u*u*u*c[0][0] + 3*u*u*t*c[1][0] + 3*u*t*t*c[2][0] + t*t*t*c[3][0];
        const y = u*u*u*c[0][1] + 3*u*u*t*c[1][1] + 3*u*t*t*c[2][1] + t*t*t*c[3][1];
        points.push([x,y]);
      }
    }
    return points;
  }

  function spansAtY(polygon, y) {
    const xs = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i], b = polygon[(i + 1) % polygon.length];
      if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) {
        xs.push(a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
      }
    }
    xs.sort((a,b) => a-b);
    const spans = [];
    for (let i = 0; i + 1 < xs.length; i += 2) {
      if (xs[i+1] - xs[i] > 28) spans.push([xs[i], xs[i+1]]);
    }
    return spans;
  }

  function buildHeart() {
    heartCloud.replaceChildren();
    const svg = svgNode('svg', {
      viewBox: '0 0 600 600',
      role: 'img',
      'aria-label': 'Сердце из признаний на разных языках',
      preserveAspectRatio: 'xMidYMid meet'
    });
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const baseSize = 15;
    const gap = 9;
    const whiteEvery = 8;
    let phraseIndex = 0;
    const polygon = heartPolygon();

    function addSegment(y, left, right) {
      if (phraseIndex >= phrases.length) return;
      const available = right - left - 12;
      if (available < 48) return;
      const chosen = [];
      let natural = 0;
      while (phraseIndex + chosen.length < phrases.length) {
        const phrase = phrases[phraseIndex + chosen.length][1];
        ctx.font = `600 ${baseSize}px "Courier New", monospace`;
        const width = ctx.measureText(phrase).width;
        const next = natural + (chosen.length ? gap : 0) + width;
        if (next > available) break;
        chosen.push({ phrase, width, lang: phrases[phraseIndex + chosen.length][0] });
        natural = next;
      }
      if (!chosen.length) return;
      const scale = Math.min(1, available / natural);
      const fontSize = Math.max(10.5, baseSize * scale);
      ctx.font = `600 ${fontSize}px "Courier New", monospace`;
      const measured = chosen.map(item => ctx.measureText(item.phrase).width);
      const total = measured.reduce((a,b) => a+b, 0) + gap * (chosen.length - 1);
      let x = left + (right-left-total)/2;
      chosen.forEach((item, i) => {
        const width = measured[i];
        const node = svgNode('text', {
          x: x + width/2, y,
          'font-size': fontSize,
          'text-anchor': 'middle',
          'dominant-baseline': 'middle',
          class: `heart-word${phraseIndex % whiteEvery === 0 ? ' white' : ''}`,
          'aria-label': `${item.lang}: ${item.phrase}`
        });
        node.textContent = item.phrase;
        node.style.transitionDelay = `${Math.min(phraseIndex * 24, 1500)}ms`;
        svg.appendChild(node);
        x += width + gap;
        phraseIndex++;
      });
    }

    // Closely spaced horizontal slices follow the curved silhouette rather than
    // using fixed-width rows. This creates the rounded lobes, center notch and point.
    for (let y = 92; y <= 535 && phraseIndex < phrases.length; y += 22) {
      const spans = spansAtY(polygon, y);
      for (const [left, right] of spans) {
        addSegment(y, left, right);
        if (phraseIndex >= phrases.length) break;
      }
    }

    // If a particularly long translation did not fit a narrow slice, use the
    // remaining broad lower-middle slices with a smaller, still readable size.
    if (phraseIndex < phrases.length) {
      for (let y = 245; y <= 470 && phraseIndex < phrases.length; y += 18) {
        const [left, right] = spansAtY(polygon, y).sort((a,b) => (b[1]-b[0])-(a[1]-a[0]))[0] || [];
        if (left !== undefined) addSegment(y, left, right);
      }
    }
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
        heartCloud.querySelectorAll('.heart-word').forEach(word => word.classList.add('visible'));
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

  const telegram = window.Telegram && window.Telegram.WebApp;
  if (telegram) {
    telegram.ready();
    telegram.expand();
    try { telegram.setHeaderColor('#000000'); } catch (_) {}
    try { telegram.setBackgroundColor('#000000'); } catch (_) {}
  }
  window.setTimeout(() => {
    statusValue.textContent = 'READY';
    revealButton.disabled = false;
  }, 900);
})();
