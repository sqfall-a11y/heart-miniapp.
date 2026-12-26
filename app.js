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
  // One phrase per language. No language or translation is repeated.
  // Rows are positioned inside a classic, stylized Valentine-heart silhouette.
  const rows = [
    { y: 112, segments: [
      { x: 105, w: 165, words: [
        { lang: 'English', phrase: 'I love you' },
        { lang: 'French', phrase: 'Je t’aime' }
      ]},
      { x: 330, w: 165, words: [
        { lang: 'Italian', phrase: 'Ti amo' },
        { lang: 'Spanish', phrase: 'Te amo' }
      ]}
    ]},
    { y: 151, segments: [
      { x: 65, w: 205, words: [
        { lang: 'German', phrase: 'Ich liebe dich' },
        { lang: 'Russian', phrase: 'Я тебя люблю' }
      ]},
      { x: 330, w: 205, words: [
        { lang: 'Portuguese', phrase: 'Eu te amo' },
        { lang: 'Croatian', phrase: 'Volim te' }
      ]}
    ]},
    { y: 190, w: 468, words: [
      { lang: 'Japanese', phrase: '愛してる' },
      { lang: 'Korean', phrase: '사랑해' },
      { lang: 'Arabic', phrase: 'أحبك' },
      { lang: 'Hebrew', phrase: 'אני אוהב אותך' },
      { lang: 'Turkish', phrase: 'Seni seviyorum' }
    ]},
    { y: 229, w: 510, words: [
      { lang: 'Filipino', phrase: 'Mahal kita' },
      { lang: 'Swahili', phrase: 'Nakupenda' },
      { lang: 'Swedish', phrase: 'Jag älskar dig' },
      { lang: 'Polish', phrase: 'Kocham cię' },
      { lang: 'Dutch', phrase: 'Ik hou van jou' }
    ]},
    { y: 268, w: 530, words: [
      { lang: 'Bulgarian', phrase: 'Обичам те' },
      { lang: 'Czech', phrase: 'Miluji tě' },
      { lang: 'Lithuanian', phrase: 'Aš tave myliu' },
      { lang: 'Romanian', phrase: 'Te iubesc' },
      { lang: 'Greek', phrase: 'Σ’ αγαπώ' }
    ]},
    { y: 307, w: 530, words: [
      { lang: 'Danish', phrase: 'Jeg elsker dig' },
      { lang: 'Hungarian', phrase: 'Szeretlek' },
      { lang: 'Finnish', phrase: 'Rakastan sinua' },
      { lang: 'Norwegian', phrase: 'Jeg elsker deg' },
      { lang: 'Icelandic', phrase: 'Ég elska þig' }
    ]},
    { y: 346, w: 510, words: [
      { lang: 'Ukrainian', phrase: 'Я кохаю тебе' },
      { lang: 'Basque', phrase: 'Maite zaitut' },
      { lang: 'Estonian', phrase: 'Ma armastan sind' },
      { lang: 'Latvian', phrase: 'Es tevi mīlu' },
      { lang: 'Albanian', phrase: 'Të dua' }
    ]},
    { y: 385, w: 474, words: [
      { lang: 'Armenian', phrase: 'Ես քեզ սիրում եմ' },
      { lang: 'Georgian', phrase: 'მიყვარხარ' },
      { lang: 'Azerbaijani', phrase: 'Mən səni sevirəm' },
      { lang: 'Vietnamese', phrase: 'Anh yêu em' }
    ]},
    { y: 424, w: 420, words: [
      { lang: 'Indonesian', phrase: 'Aku cinta kamu' },
      { lang: 'Malay', phrase: 'Saya cinta padamu' },
      { lang: 'Thai', phrase: 'ฉันรักคุณ' },
      { lang: 'Hindi', phrase: 'मैं तुमसे प्यार करता हूँ' }
    ]},
    { y: 463, w: 350, words: [
      { lang: 'Bengali', phrase: 'আমি তোমাকে ভালোবাসি' },
      { lang: 'Urdu', phrase: 'میں تم سے محبت کرتا ہوں' },
      { lang: 'Persian', phrase: 'دوستت دارم' }
    ]},
    { y: 502, w: 260, words: [
      { lang: 'Maltese', phrase: 'Inħobbok' },
      { lang: 'Luxembourgish', phrase: 'Ech hunn dech gär' }
    ]},
    { y: 541, w: 150, words: [
      { lang: 'Hawaiian', phrase: 'Aloha wau iā ʻoe' }
    ]}
  ];

  // Guard against accidental duplicate languages or identical translations.
  const seenLanguages = new Set();
  const seenPhrases = new Set();
  rows.forEach((row) => {
    const groups = row.segments || [row];
    groups.forEach((group) => {
      group.words = group.words.filter(({ lang, phrase }) => {
        const languageKey = lang.toLocaleLowerCase();
        const phraseKey = phrase.normalize('NFC').toLocaleLowerCase();
        if (seenLanguages.has(languageKey) || seenPhrases.has(phraseKey)) return false;
        seenLanguages.add(languageKey);
        seenPhrases.add(phraseKey);
        return true;
      });
    });
  });

  function svgNode(name, attrs = {}) {
    const node = document.createElementNS(SVG_NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    return node;
  }

  function addTextRow(svg, y, x, width, entries, context, state) {
    if (!entries.length) return;
    const phrases = entries.map((entry) => entry.phrase);
    const baseFont = 17;
    const gap = 11;
    context.font = `600 ${baseFont}px "Courier New", monospace`;
    const baseWidths = phrases.map((phrase) => context.measureText(phrase).width);
    const naturalWidth = baseWidths.reduce((sum, item) => sum + item, 0) + gap * (phrases.length - 1);
    const scale = Math.min(1, width / naturalWidth);
    const fontSize = Math.max(10, baseFont * scale);
    context.font = `600 ${fontSize}px "Courier New", monospace`;
    const widths = phrases.map((phrase) => context.measureText(phrase).width);
    const totalTextWidth = widths.reduce((sum, item) => sum + item, 0);
    const actualGap = phrases.length > 1
      ? Math.max(3, Math.min(12, (width - totalTextWidth) / (phrases.length - 1)))
      : 0;
    const total = totalTextWidth + actualGap * (phrases.length - 1);
    let cursor = x + (width - total) / 2;

    phrases.forEach((phrase, localIndex) => {
      const phraseWidth = widths[localIndex];
      const text = svgNode('text', {
        x: cursor + phraseWidth / 2,
        y,
        'font-size': fontSize,
        class: `heart-word${state.index % 8 === 0 ? ' white' : ''}`,
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        'aria-label': `${entries[localIndex].lang}: ${phrase}`
      });
      text.textContent = phrase;
      text.style.transitionDelay = `${Math.min(state.index * 22, 1250)}ms`;
      svg.appendChild(text);
      cursor += phraseWidth + actualGap;
      state.index += 1;
    });
  }

  function buildHeart() {
    heartCloud.replaceChildren();
    const svg = svgNode('svg', {
      viewBox: '0 0 600 600',
      role: 'img',
      'aria-label': 'Классическое сердце из признаний на разных языках',
      preserveAspectRatio: 'xMidYMid meet'
    });

    // A soft, symmetric Valentine-heart silhouette defines the text area.
    // The top row is split into two lobes, leaving the characteristic notch.
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const state = { index: 0 };

    rows.forEach((row) => {
      if (row.segments) {
        row.segments.forEach((segment) => addTextRow(svg, row.y, segment.x, segment.w, segment.words, context, state));
      } else {
        const x = (600 - row.w) / 2;
        addTextRow(svg, row.y, x, row.w, row.words, context, state);
      }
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
