(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const statusValue = $('statusValue');
  const revealButton = $('revealButton');
  const terminal = $('terminal');
  const heartStage = $('heartStage');
  const heartCloud = $('heartCloud');
  const againButton = $('againButton');
  if (![statusValue, revealButton, terminal, heartStage, heartCloud, againButton].every(Boolean)) return;

  // One short declaration per language; the list is deliberately varied in script and length.
  const phrases = [
    ['English','I love you'],['French','Je t’aime'],['Italian','Ti amo'],['Spanish','Te amo'],
    ['German','Ich liebe dich'],['Russian','Я тебя люблю'],['Portuguese','Eu te amo'],['Croatian','Volim te'],
    ['Japanese','愛してる'],['Korean','사랑해'],['Arabic','أحبك'],['Hebrew','אני אוהב אותך'],
    ['Turkish','Seni seviyorum'],['Filipino','Mahal kita'],['Swahili','Nakupenda'],['Swedish','Jag älskar dig'],
    ['Polish','Kocham cię'],['Dutch','Ik hou van jou'],['Bulgarian','Обичам те'],['Czech','Miluji tě'],
    ['Lithuanian','Aš tave myliu'],['Romanian','Te iubesc'],['Greek','Σ’ αγαπώ'],['Danish','Jeg elsker dig'],
    ['Hungarian','Szeretlek'],['Finnish','Rakastan sinua'],['Norwegian','Jeg elsker deg'],['Icelandic','Ég elska þig'],
    ['Ukrainian','Я кохаю тебе'],['Basque','Maite zaitut'],['Estonian','Ma armastan sind'],['Latvian','Es tevi mīlu'],
    ['Albanian','Të dua'],['Armenian','Ես քեզ սիրում եմ'],['Georgian','მიყვარხარ'],['Azerbaijani','Mən səni sevirəm'],
    ['Vietnamese','Anh yêu em'],['Indonesian','Aku cinta kamu'],['Malay','Saya cinta padamu'],['Thai','ฉันรักคุณ'],
    ['Hindi','मैं तुमसे प्यार करता हूँ'],['Bengali','আমি তোমাকে ভালোবাসি'],['Urdu','میں تم سے محبت کرتا ہوں'],
    ['Persian','دوستت دارم'],['Maltese','Inħobbok'],['Luxembourgish','Ech hunn dech gär'],['Hawaiian','Aloha wau iā ʻoe'],
    ['Catalan','T’estimo'],['Galician','Quérote'],['Slovak','Ľúbim ťa'],['Slovenian','Ljubim te'],
    ['Welsh','Rwy’n dy garu di'],['Irish','Tá grá agam duit'],['Afrikaans','Ek is lief vir jou'],
    ['Esperanto','Mi amas vin'],['Macedonian','Те сакам'],['Yoruba','Mo nífẹ̀ẹ́ rẹ'],['Amharic','እወድሃለሁ']
  ];

  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs = {}) => {
    const el = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
    return el;
  };

  // Deep, rounded classic heart: a wider cleft and fuller lobes than the previous build.
  function makeHeartPolygon() {
    const curves = [
      [[300,555],[260,515],[55,390],[55,225]],
      [[55,225],[55,125],[130,55],[220,65]],
      [[220,65],[265,70],[292,98],[300,145]],
      [[300,145],[308,98],[335,70],[380,65]],
      [[380,65],[470,55],[545,125],[545,225]],
      [[545,225],[545,390],[340,515],[300,555]]
    ];
    const pts = [];
    for (const c of curves) {
      for (let i = 0; i < 100; i++) {
        const t = i / 100, u = 1 - t;
        const x = u*u*u*c[0][0] + 3*u*u*t*c[1][0] + 3*u*t*t*c[2][0] + t*t*t*c[3][0];
        const y = u*u*u*c[0][1] + 3*u*u*t*c[1][1] + 3*u*t*t*c[2][1] + t*t*t*c[3][1];
        pts.push([x,y]);
      }
    }
    return pts;
  }

  function horizontalSpans(poly, y) {
    const xs = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) {
        xs.push(a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
      }
    }
    xs.sort((a,b) => a-b);
    const spans = [];
    for (let i = 0; i + 1 < xs.length; i += 2) {
      if (xs[i+1] - xs[i] > 34) spans.push([xs[i], xs[i+1]]);
    }
    return spans;
  }

  function buildHeart() {
    heartCloud.replaceChildren();
    const svg = svgEl('svg', {
      viewBox: '0 0 600 600', role: 'img',
      'aria-label': 'Сердце из признаний на разных языках',
      preserveAspectRatio: 'xMidYMid meet'
    });
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const poly = makeHeartPolygon();
    let index = 0;
    const baseFont = 15;
    const gap = 8;

    function addWordsToSpan(y, left, right) {
      if (index >= phrases.length) return;
      const innerWidth = right - left - 12;
      if (innerWidth < 58) return;
      const chosen = [];
      let used = 0;
      // Pack each row naturally; shrink only when one long phrase needs it.
      while (index + chosen.length < phrases.length) {
        const [language, phrase] = phrases[index + chosen.length];
        let size = baseFont;
        ctx.font = `700 ${size}px "Courier New", monospace`;
        let width = ctx.measureText(phrase).width;
        const room = innerWidth - used;
        if (width > room && chosen.length === 0) {
          size = Math.max(10, baseFont * room / width);
          ctx.font = `700 ${size}px "Courier New", monospace`;
          width = ctx.measureText(phrase).width;
        }
        if (width > room) break;
        chosen.push({ language, phrase, size, width });
        used += width + (chosen.length > 1 ? gap : 0);
      }
      if (!chosen.length) return;
      let x = left + (right - left - used) / 2;
      chosen.forEach((item, i) => {
        const node = svgEl('text', {
          x: x + item.width / 2, y,
          'font-size': item.size,
          'font-family': 'Courier New, monospace',
          'font-weight': 700,
          'text-anchor': 'middle',
          'dominant-baseline': 'middle',
          'aria-label': `${item.language}: ${item.phrase}`,
          class: `heart-word${(index + i) % 7 === 0 ? ' white' : ''}`
        });
        node.textContent = item.phrase;
        node.style.transitionDelay = `${Math.min((index + i) * 22, 1700)}ms`;
        svg.appendChild(node);
        x += item.width + gap;
      });
      index += chosen.length;
    }

    // Dense horizontal slices follow both lobes, the cleft, and the tapered point.
    for (let y = 76; y <= 548 && index < phrases.length; y += 21) {
      for (const [left, right] of horizontalSpans(poly, y)) {
        addWordsToSpan(y, left, right);
        if (index >= phrases.length) break;
      }
    }

    // If a very long translation was deferred by a narrow upper lobe, place it
    // in the next available wide slice rather than dropping it.
    if (index < phrases.length) {
      for (let y = 190; y <= 500 && index < phrases.length; y += 17) {
        const spans = horizontalSpans(poly, y).sort((a,b) => (b[1]-b[0]) - (a[1]-a[0]));
        if (spans[0]) addWordsToSpan(y, spans[0][0], spans[0][1]);
      }
    }
    heartCloud.appendChild(svg);
  }

  function reveal() {
    revealButton.disabled = true;
    terminal.style.transition = 'opacity .4s ease';
    terminal.style.opacity = '0';
    window.setTimeout(() => {
      terminal.hidden = true;
      heartStage.hidden = false;
      againButton.hidden = false;
      buildHeart();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        heartCloud.querySelectorAll('.heart-word').forEach(el => el.classList.add('visible'));
      }));
    }, 420);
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
    tg.ready(); tg.expand();
    try { tg.setHeaderColor('#000000'); } catch (_) {}
    try { tg.setBackgroundColor('#000000'); } catch (_) {}
  }
  window.setTimeout(() => {
    statusValue.textContent = 'READY';
    revealButton.disabled = false;
    // Preview mode is used only for local visual checks: append ?preview=1.
    if (new URLSearchParams(location.search).has('preview')) reveal();
  }, 650);
})();
