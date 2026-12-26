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

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const phrases = [
  {
    "lang": "English",
    "phrase": "I love you"
  },
  {
    "lang": "French",
    "phrase": "Je t’aime"
  },
  {
    "lang": "Italian",
    "phrase": "Ti amo"
  },
  {
    "lang": "Spanish",
    "phrase": "Te amo"
  },
  {
    "lang": "German",
    "phrase": "Ich liebe dich"
  },
  {
    "lang": "Russian",
    "phrase": "Я тебя люблю"
  },
  {
    "lang": "Portuguese",
    "phrase": "Eu te amo"
  },
  {
    "lang": "Croatian",
    "phrase": "Volim te"
  },
  {
    "lang": "Japanese",
    "phrase": "愛してる"
  },
  {
    "lang": "Korean",
    "phrase": "사랑해"
  },
  {
    "lang": "Arabic",
    "phrase": "أحبك"
  },
  {
    "lang": "Hebrew",
    "phrase": "אני אוהב אותך"
  },
  {
    "lang": "Turkish",
    "phrase": "Seni seviyorum"
  },
  {
    "lang": "Filipino",
    "phrase": "Mahal kita"
  },
  {
    "lang": "Swahili",
    "phrase": "Nakupenda"
  },
  {
    "lang": "Swedish",
    "phrase": "Jag älskar dig"
  },
  {
    "lang": "Polish",
    "phrase": "Kocham cię"
  },
  {
    "lang": "Dutch",
    "phrase": "Ik hou van jou"
  },
  {
    "lang": "Bulgarian",
    "phrase": "Обичам те"
  },
  {
    "lang": "Czech",
    "phrase": "Miluji tě"
  },
  {
    "lang": "Lithuanian",
    "phrase": "Aš tave myliu"
  },
  {
    "lang": "Romanian",
    "phrase": "Te iubesc"
  },
  {
    "lang": "Greek",
    "phrase": "Σ’ αγαπώ"
  },
  {
    "lang": "Danish",
    "phrase": "Jeg elsker dig"
  },
  {
    "lang": "Hungarian",
    "phrase": "Szeretlek"
  },
  {
    "lang": "Finnish",
    "phrase": "Rakastan sinua"
  },
  {
    "lang": "Norwegian",
    "phrase": "Jeg elsker deg"
  },
  {
    "lang": "Icelandic",
    "phrase": "Ég elska þig"
  },
  {
    "lang": "Ukrainian",
    "phrase": "Я кохаю тебе"
  },
  {
    "lang": "Basque",
    "phrase": "Maite zaitut"
  },
  {
    "lang": "Estonian",
    "phrase": "Ma armastan sind"
  },
  {
    "lang": "Latvian",
    "phrase": "Es tevi mīlu"
  },
  {
    "lang": "Albanian",
    "phrase": "Të dua"
  },
  {
    "lang": "Armenian",
    "phrase": "Ես քեզ սիրում եմ"
  },
  {
    "lang": "Georgian",
    "phrase": "მიყვარხარ"
  },
  {
    "lang": "Azerbaijani",
    "phrase": "Mən səni sevirəm"
  },
  {
    "lang": "Vietnamese",
    "phrase": "Anh yêu em"
  },
  {
    "lang": "Indonesian",
    "phrase": "Aku cinta kamu"
  },
  {
    "lang": "Malay",
    "phrase": "Saya cinta padamu"
  },
  {
    "lang": "Thai",
    "phrase": "ฉันรักคุณ"
  },
  {
    "lang": "Hindi",
    "phrase": "मैं तुमसे प्यार करता हूँ"
  },
  {
    "lang": "Bengali",
    "phrase": "আমি তোমাকে ভালোবাসি"
  },
  {
    "lang": "Urdu",
    "phrase": "میں تم سے محبت کرتا ہوں"
  },
  {
    "lang": "Persian",
    "phrase": "دوستت دارم"
  },
  {
    "lang": "Maltese",
    "phrase": "Inħobbok"
  },
  {
    "lang": "Luxembourgish",
    "phrase": "Ech hunn dech gär"
  },
  {
    "lang": "Hawaiian",
    "phrase": "Aloha wau iā ʻoe"
  }
];

  function svgNode(name, attrs = {}) {
    const node = document.createElementNS(SVG_NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    return node;
  }

  // Build a real Valentine-heart outline from a sampled parametric curve.
  // Horizontal scan lines are clipped to that outline, creating the two lobes,
  // center notch, rounded sides and pointed bottom (not a triangle of fixed rows).
  function heartPolygon() {
    const points = [];
    const count = 900;
    for (let i = 0; i < count; i += 1) {
      const t = (i / count) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      points.push({
        x: 300 + x * 15.0,
        y: 95 + (11.9233 - y) * 15.8
      });
    }
    return points;
  }

  function scanlineIntervals(points, y) {
    const crossings = [];
    for (let i = 0; i < points.length; i += 1) {
      const a = points[i];
      const b = points[(i + 1) % points.length];
      if ((a.y <= y && b.y > y) || (b.y <= y && a.y > y)) {
        crossings.push(a.x + ((y - a.y) * (b.x - a.x)) / (b.y - a.y));
      }
    }
    crossings.sort((a, b) => a - b);
    const intervals = [];
    for (let i = 0; i + 1 < crossings.length; i += 2) {
      if (crossings[i + 1] - crossings[i] > 24) {
        intervals.push([crossings[i], crossings[i + 1]]);
      }
    }
    return intervals;
  }

  function fitTextGroup(svg, y, left, right, entries, context, state) {
    if (!entries.length) return 0;
    const available = right - left;
    const gap = 7;
    const minimumFont = 10;
    let fontSize = 14;
    context.font = `600 ${fontSize}px "Courier New", monospace`;

    // Take as many consecutive phrases as safely fit in this heart segment.
    let chosen = [];
    let widths = [];
    for (let i = 0; i < entries.length; i += 1) {
      const candidate = [...chosen, entries[i]];
      const candidateWidths = candidate.map((item) => context.measureText(item.phrase).width);
      const natural = candidateWidths.reduce((sum, width) => sum + width, 0)
        + gap * (candidate.length - 1);
      const scaledFont = fontSize * Math.min(1, available / natural);
      if (scaledFont < minimumFont) break;
      chosen = candidate;
      widths = candidateWidths;
    }
    if (!chosen.length) return 0;

    const naturalWidth = widths.reduce((sum, width) => sum + width, 0)
      + gap * (chosen.length - 1);
    const scale = Math.min(1, available / naturalWidth);
    fontSize *= scale;
    context.font = `600 ${fontSize}px "Courier New", monospace`;
    widths = chosen.map((item) => context.measureText(item.phrase).width);
    const total = widths.reduce((sum, width) => sum + width, 0)
      + gap * (chosen.length - 1);
    let cursor = left + (available - total) / 2;

    chosen.forEach((entry, index) => {
      const width = widths[index];
      const text = svgNode('text', {
        x: cursor + width / 2,
        y,
        'font-size': fontSize,
        class: `heart-word${state.index % 9 === 0 ? ' white' : ''}`,
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        'aria-label': `${entry.lang}: ${entry.phrase}`
      });
      text.textContent = entry.phrase;
      text.style.transitionDelay = `${Math.min(state.index * 24, 1400)}ms`;
      svg.appendChild(text);
      cursor += width + gap;
      state.index += 1;
    });
    return chosen.length;
  }

  function buildHeart() {
    heartCloud.replaceChildren();
    const svg = svgNode('svg', {
      viewBox: '0 0 600 600',
      role: 'img',
      'aria-label': 'Классическое сердце из признаний на разных языках',
      preserveAspectRatio: 'xMidYMid meet'
    });
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const outline = heartPolygon();
    const segments = [];

    for (let y = 122; y <= 500; y += 27) {
      scanlineIntervals(outline, y).forEach(([left, right]) => {
        if (right - left >= 70) segments.push({ y, left: left + 2, right: right - 2 });
      });
    }

    // Allocate all phrases across the full silhouette, including its lower point.
    // Narrow segments receive the shortest phrases; wide middle rows hold more.
    context.font = '600 14px "Courier New", monospace';
    const remaining = [...phrases].sort((a, b) =>
      context.measureText(b.phrase).width - context.measureText(a.phrase).width
    );
    const quotaPlan = [3, 4, 4, 4, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1];
    let cursor = 0;
    segments
      .sort((a, b) => (b.right - b.left) - (a.right - a.left))
      .forEach((segment, index) => {
        const group = remaining.slice(cursor, cursor + quotaPlan[index]);
        cursor += group.length;
        fitTextGroup(svg, segment.y, segment.left, segment.right, group, context, { index: cursor - group.length });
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
