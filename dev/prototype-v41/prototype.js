/* global window, document, performance, requestAnimationFrame, cancelAnimationFrame, console, HTMLElement, IntersectionObserver, ResizeObserver */

/* ==========================================================================
   UNFORM — V4.1 prototype behaviour
   Development-only. Native document scroll. No external requests.
   ========================================================================== */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (x) => 1 - (1 - clamp(x, 0, 1)) ** 3;
const smoothstep = (a, b, value) => {
  const t = clamp((value - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const round = (value, places = 2) => Number(value.toFixed(places));
const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

document.documentElement.classList.add('js');

const siteHeader = $('.site-header');
const navHeight = () => siteHeader?.offsetHeight || 58;

/* ==========================================================================
   Navigation disclosure
   ========================================================================== */

const menuToggle = $('[data-menu-toggle]');
const mobileNav = $('[data-mobile-nav]');

function setMenu(open) {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'CLOSE' : 'MENU';
  mobileNav.hidden = !open;
}

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

$$('a', mobileNav).forEach((link) =>
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    setMenu(false);
    if (!href) return;

    const target = document.querySelector(href);
    const heading = target?.querySelector('h1, h2');

    if (heading) {
      heading.setAttribute('tabindex', '-1');
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }
  }),
);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

const wideQuery = window.matchMedia('(min-width: 701px)');
wideQuery.addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

/* ==========================================================================
   Marquee
   ========================================================================== */

const marquee = $('[data-marquee]');
const marqueeTrack = $('[data-marquee-track]', marquee);
const marqueeGroup = $('.marquee__group', marqueeTrack);
let marqueeTravel = 0;

function updateMarquee() {
  if (reduceQuery.matches || !marqueeTravel) return;

  const { top, height } = marquee.getBoundingClientRect();
  const viewportHeight = document.documentElement.clientHeight;
  const visibleTravel = Math.max(1, viewportHeight - navHeight() + height);
  const progress = clamp((viewportHeight - top) / visibleTravel, 0, 1);
  marqueeTrack.style.setProperty('--marquee-x', -marqueeTravel * progress + 'px');
}

const marqueeObserver = new ResizeObserver(() => {
  if (reduceQuery.matches) return;

  marqueeTravel = marqueeGroup.getBoundingClientRect().width;
  if (!marqueeTravel) return;

  // Keep the strip covered as it moves through one complete repetition.
  const copies = Math.ceil(marquee.clientWidth / marqueeTravel) + 1;
  if (marqueeTrack.childElementCount !== copies) {
    const repeats = Array.from({ length: copies - 1 }, () => {
      const repeat = marqueeGroup.cloneNode(true);
      repeat.setAttribute('aria-hidden', 'true');
      return repeat;
    });
    marqueeTrack.replaceChildren(marqueeGroup, ...repeats);
  }

  updateMarquee();
});
marqueeObserver.observe(marquee);
marqueeObserver.observe(marqueeGroup);

/* ==========================================================================
   Hero — approved composition, opening and scroll mapping
   ========================================================================== */

const HERO_FRAMES = Array.from({ length: 19 }, (_, index) => ({
  width: 535 - 14 * index,
  height: 324 - 8 * index,
  angle: -19 + 7.2 * index,
  accent: index % 6 === 0,
}));

const hero = $('.hero');
const heroGroup = $('#hero-field-group');
const heroTitle = $('.hero__title');
const heroGlyphs = $$('.hero__glyph');
const heroCopy = $('.hero__copy');

const heroFrameNodes = [];

if (heroGroup) {
  const existingFrames = $$('.hero__frame', heroGroup);

  if (existingFrames.length === HERO_FRAMES.length) {
    heroFrameNodes.push(...existingFrames);
  } else {
    HERO_FRAMES.forEach((frame) => {
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('class', frame.accent ? 'hero__frame hero__frame--accent' : 'hero__frame');
      rect.setAttribute('x', String(-frame.width / 2));
      rect.setAttribute('y', String(-frame.height / 2));
      rect.setAttribute('width', String(frame.width));
      rect.setAttribute('height', String(frame.height));
      rect.setAttribute('transform', `rotate(${frame.angle})`);
      rect.setAttribute('opacity', String(frame.accent ? 1 : 0.86));
      heroGroup.appendChild(rect);
      heroFrameNodes.push(rect);
    });
  }
}

let heroOpening = 1;
let heroScroll = 0;
let heroOpeningRaf = 0;
let heroOpeningStarted = false;
const heroAnimations = [];

function drawHero() {
  if (!heroGroup || !heroTitle) return;

  const p = reduceQuery.matches ? 0 : heroScroll;

  heroGroup.setAttribute(
    'transform',
    `translate(${round(475 - p * 66)} ${round(300 - p * 40)}) scale(${round(1 + p * 0.27, 4)})`,
  );

  heroFrameNodes.forEach((node, index) => {
    const frame = HERO_FRAMES[index];
    const value = easeOut((heroOpening * 1300 - index * 14) / 920);
    const remaining = 1 - value;
    const x = (index - 9) * p * 3 + remaining * 55;
    const y = (index - 9) * p * 1.4 - remaining * 24;
    const rotation = frame.angle + p * (27 + index * 2.1) + remaining * 45;
    const scale = 0.52 + 0.48 * value;
    const opacity = (frame.accent ? 1 : 0.86) * value;

    node.setAttribute(
      'transform',
      `translate(${round(x)} ${round(y)}) rotate(${round(rotation)}) scale(${round(scale, 3)})`,
    );
    node.setAttribute('opacity', String(round(opacity, 3)));
  });

  heroTitle.style.transform = `translateY(${round(-42 * p)}px)`;
}

function clearHeroInline() {
  heroGlyphs.forEach((glyph) => {
    glyph.style.transform = '';
  });
  if (heroCopy) {
    heroCopy.style.opacity = '';
    heroCopy.style.transform = '';
  }
}

function settleHero() {
  heroOpening = 1;
  clearHeroInline();
  drawHero();
}

function startHeroEntrance() {
  if (reduceQuery.matches || heroOpeningStarted) return;
  heroOpeningStarted = true;

  try {
    heroGlyphs.forEach((glyph, index) => {
      const animation = glyph.animate(
        [{ transform: 'translateY(112%)' }, { transform: 'translateY(0)' }],
        {
          duration: 700,
          delay: 130 + index * 62,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
          fill: 'both',
        },
      );
      heroAnimations.push(animation);
    });

    if (heroCopy) {
      heroAnimations.push(
        heroCopy.animate(
          [
            { opacity: 0, transform: 'translateY(16px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 460,
            delay: 850,
            easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
            fill: 'both',
          },
        ),
      );
    }

    heroOpening = 0;
    const started = performance.now();

    const tick = (now) => {
      heroOpening = Math.min(1, (now - started) / 1300);
      drawHero();
      if (heroOpening < 1) heroOpeningRaf = requestAnimationFrame(tick);
    };

    heroOpeningRaf = requestAnimationFrame(tick);
  } catch (error) {
    settleHero();
    console.error('[prototype] Hero entrance failed; static hero restored.', error);
  }
}

function prepareHeroEntrance() {
  if (reduceQuery.matches) {
    settleHero();
    return;
  }

  heroOpening = 0;

  heroGlyphs.forEach((glyph) => {
    glyph.style.transform = 'translateY(112%)';
  });

  if (heroCopy) {
    heroCopy.style.opacity = '0';
    heroCopy.style.transform = 'translateY(16px)';
  }

  drawHero();

  let settled = false;
  const begin = () => {
    if (settled) return;
    settled = true;
    window.clearTimeout(timer);
    startHeroEntrance();
  };

  const timer = window.setTimeout(begin, 700);

  if (document.fonts && typeof document.fonts.load === 'function') {
    Promise.all([
      document.fonts.load('400 1em "Archivo Black"'),
      document.fonts.load('900 1em "Archivo"'),
    ]).then(begin, begin);
  } else {
    begin();
  }
}

function updateHeroScroll() {
  if (!hero) return;
  heroScroll = reduceQuery.matches
    ? 0
    : clamp(window.scrollY / Math.max(1, hero.offsetHeight * 0.85), 0, 1);
  drawHero();
}

/* ==========================================================================
   IN MOTION — shared geometry system
   ========================================================================== */

const ART_WIDTH = 1000;
const FRAME_COUNT = 24;

// Pose dimensions and progress intervals come from the V4 full-bleed reference.
function buildGeoStates(progress, height) {
  const mobile = ART_WIDTH / height < 0.85;
  const centerX = ART_WIDTH * (mobile ? 0.63 : 0.77);
  const centerY = height * (mobile ? 0.36 : 0.45);
  const expanding = progress < 0.23;
  const fragmenting = progress < 0.61;
  const amount = expanding
    ? smoothstep(0, 0.23, progress)
    : fragmenting
      ? smoothstep(0.23, 0.61, progress)
      : smoothstep(0.61, 0.91, progress);

  return Array.from({ length: FRAME_COUNT }, (_, index) => {
    const width = mobile ? 340 - index * 7 : 520 - index * 11;
    const frameHeight = mobile ? 510 - index * 12 : 325 - index * 6;
    const form = [centerX, centerY, width, frameHeight, -20 + index * 6.8];
    const expansion = [centerX, centerY, width * 1.15, frameHeight * 1.15, -20 + index * 9];
    const fragment = [
      ART_WIDTH * 0.56 + (index - 11.5) * 40,
      centerY + Math.sin(index * 0.94) * height * 0.17,
      42 + index * 3,
      Math.min(height * 0.76, 260 + index * 4),
      20 + index * 13,
    ];
    const module = [
      ART_WIDTH * 0.38 + (index % 6) * ART_WIDTH * 0.105,
      height * 0.14 + Math.floor(index / 6) * height * 0.16,
      ART_WIDTH * 0.085,
      Math.min(ART_WIDTH * 0.085, height * 0.12),
      0,
    ];

    const from = expanding ? form : fragmenting ? expansion : fragment;
    const to = expanding ? expansion : fragmenting ? fragment : module;
    const [x, y, w, h, rotation] = from.map((value, key) => lerp(value, to[key], amount));
    return { w, h, transform: `translate(${x} ${y}) rotate(${rotation})` };
  });
}

function createPlate(kind) {
  const plate = document.createElement('div');
  plate.className = `plate plate--${kind}`;

  const chapter = {
    blue: ['02 / IN MOTION', 'CHAPTER 01 / FORM — NOTHING STANDS STILL'],
    orange: ['02 / IN MOTION', 'CHAPTER 02 / SHIFT — BREAK THE FRAME'],
    white: ['02 / IN MOTION', 'CHAPTER 03 / UNFORM — BEYOND FORM'],
  }[kind];

  plate.innerHTML = `
    <svg class="plate__art" aria-hidden="true" focusable="false">
      <g class="plate__pointer">
        <g class="plate__geo"></g>
      </g>
    </svg>
    <div class="plate__type">
      <div class="type-in"><span class="type-mask"><span class="type-line">IN</span></span></div>
      <div class="type-motion"><span class="type-mask"><span class="type-line">MOTION<span class="type-period">.</span></span></span></div>
    </div>
    <span class="plate__label">THE ANATOMY OF CHANGE</span>
    <div class="plate__chapter">
      <span>${chapter[0]}</span>
      <span class="plate__chapter-name">${chapter[1]}</span>
    </div>
  `;

  const geoGroup = $('.plate__geo', plate);

  for (let index = 0; index < FRAME_COUNT; index += 1) {
    const shape = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    shape.setAttribute('class', index % 6 === 0 ? 'geo geo--accent' : 'geo');
    geoGroup.appendChild(shape);
  }

  return plate;
}

function buildStage(root) {
  if (!root) return;

  root.replaceChildren();
  ['blue', 'orange', 'white'].forEach((kind) => root.appendChild(createPlate(kind)));

  root.__plates = $$('.plate', root).map((element) => ({
    element,
    art: $('.plate__art', element),
    nodes: $$('.geo', element),
    type: $('.plate__type', element),
  }));
}

function renderStage(root, progress) {
  if (!root || !root.__plates) return;

  const { width, height } = root.getBoundingClientRect();
  if (!width || !height) return;

  const p = clamp(progress, 0, 1);
  const artHeight = ART_WIDTH * height / width;
  const wipeOne = -30 + smoothstep(0.3, 0.44, p) * 152;
  const wipeTwo = 130 - smoothstep(0.62, 0.76, p) * 152;
  const states = buildGeoStates(p, artHeight);
  const widthScale = clamp((root.clientWidth || window.innerWidth) / 1440, 0.36, 1.15);

  const shift = smoothstep(0.3, 0.62, p) * (1 - smoothstep(0.68, 0.92, p));
  const settle = smoothstep(0.66, 0.9, p);
  const release = smoothstep(0.94, 1, p);

  const typeVars = {
    '--type-opacity': '1',
    '--in-x': `${round(58 * shift * widthScale)}px`,
    '--in-y': `${round(-22 * shift + 8 * settle - 18 * release)}px`,
    '--in-r': `${round(-1.4 * shift)}deg`,
    '--in-s': String(round(1 + 0.025 * shift, 3)),
    '--mo-x': `${round(118 * shift * widthScale)}px`,
    '--mo-y': `${round(28 * shift - 12 * release)}px`,
    '--mo-r': `${round(-1.9 * shift)}deg`,
    '--mo-s': String(round(1 + 0.02 * shift, 3)),
    '--in-line-y': '0%',
    '--mo-line-y': '0%',
  };

  const viewBox = `0 0 ${ART_WIDTH} ${artHeight}`;
  root.__plates.forEach(({ element, art, nodes, type }) => {
    art.setAttribute('viewBox', viewBox);
    nodes.forEach((node, index) => {
      const { w, h, transform } = states[index];
      node.setAttribute('x', String(-w / 2));
      node.setAttribute('y', String(-h / 2));
      node.setAttribute('width', String(w));
      node.setAttribute('height', String(h));
      node.setAttribute('transform', transform);
    });

    if (element.classList.contains('plate--orange')) {
      element.style.setProperty('--wipe', `${round(wipeOne)}%`);
    }

    if (element.classList.contains('plate--white')) {
      element.style.setProperty('--wipe', `${round(wipeTwo)}%`);
    }

    if (type) {
      Object.entries(typeVars).forEach(([name, value]) => type.style.setProperty(name, value));
    }
  });
}

function enablePointer(root) {
  if (!root || root.__pointerBound) return;
  root.__pointerBound = true;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let pointerRaf = 0;

  const loop = () => {
    currentX = lerp(currentX, targetX, 0.09);
    currentY = lerp(currentY, targetY, 0.09);
    if (Math.abs(currentX - targetX) <= 0.001) currentX = targetX;
    if (Math.abs(currentY - targetY) <= 0.001) currentY = targetY;

    $$('.plate__pointer', root).forEach((layer) => {
      layer.setAttribute(
        'transform',
        `translate(${round(currentX * 24)} ${round(currentY * 16)}) rotate(${round(currentX * 1.2)})`,
      );
    });

    if (currentX !== targetX || currentY !== targetY) {
      pointerRaf = requestAnimationFrame(loop);
    } else {
      pointerRaf = 0;
    }
  };

  const start = () => {
    if (!pointerRaf) pointerRaf = requestAnimationFrame(loop);
  };

  root.addEventListener('pointermove', (event) => {
    if (reduceQuery.matches || !hoverQuery.matches) return;
    const rect = root.getBoundingClientRect();
    targetX = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    targetY = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    start();
  });

  root.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    start();
  });
}

/* Homepage canvas -------------------------------------------------------- */

const motionSection = $('[data-motion]');
const motionScroller = $('[data-motion-scroller]');
const motionSticky = $('.motion__sticky');
const motionStage = $('[data-stage]');
const motionStatic = $('[data-motion-static]');
const chapterAnnouncer = $('[data-chapter-announcer]');

let motionTravel = 1;
let currentChapter = 1;
let staticBuilt = false;
const staticStages = [];

if (motionStage) {
  buildStage(motionStage);
  renderStage(motionStage, 0);
  enablePointer(motionStage);
}

function measureMotion() {
  if (!motionScroller || !motionSticky) return;
  motionTravel = Math.max(1, motionScroller.offsetHeight - motionSticky.offsetHeight);
}

function updateMotion() {
  if (!motionSection || !motionStage || reduceQuery.matches) return;

  const top = motionSection.getBoundingClientRect().top;
  const p = clamp((navHeight() - top) / motionTravel, 0, 1);

  renderStage(motionStage, p);
  motionSection.style.setProperty('--p', String(round(p, 4)));

  const surface = p < 0.35 ? 'blue' : p < 0.69 ? 'orange' : 'white';
  if (motionSection.dataset.surface !== surface) {
    motionSection.dataset.surface = surface;
  }

  const chapter = p < 0.34 ? 1 : p < 0.7 ? 2 : 3;

  if (chapter !== currentChapter) {
    currentChapter = chapter;
    motionSection.dataset.chapter = String(chapter);

    if (chapterAnnouncer) {
      const names = [
        'Chapter one of three. Nothing Stands Still. Form.',
        'Chapter two of three. Break the Frame. Shift.',
        'Chapter three of three. Beyond Form. Unform.',
      ];
      chapterAnnouncer.textContent = names[chapter - 1];
    }
  }
}

function buildStaticMotion() {
  if (staticBuilt || !motionStatic) return;

  const chapters = [
    {
      kind: 'blue',
      p: 0,
      meta: 'CHAPTER 01 / FORM',
      title: 'NOTHING STANDS STILL',
      body: 'Ordered geometry establishes a rhythm. The frame holds, for now.',
    },
    {
      kind: 'orange',
      p: 0.61,
      meta: 'CHAPTER 02 / SHIFT',
      title: 'BREAK THE FRAME',
      body: 'The system fractures, changes proportion and refuses the grid.',
    },
    {
      kind: 'white',
      p: 1,
      meta: 'CHAPTER 03 / UNFORM',
      title: 'BEYOND FORM',
      body: 'The fragments rebuild as a new modular structure, ready for the work.',
    },
  ];

  motionStatic.replaceChildren();

  chapters.forEach((chapter) => {
    const article = document.createElement('article');
    article.className = `static-chapter static-chapter--${chapter.kind}`;

    const art = document.createElement('div');
    art.className = 'static-chapter__art';
    art.setAttribute('aria-hidden', 'true');
    const plate = createPlate(chapter.kind);
    art.appendChild(plate);

    const copy = document.createElement('div');
    copy.className = 'static-chapter__copy';
    copy.innerHTML = `
      <p class="micro">${chapter.meta} / STATIC VIEW</p>
      <h3 class="static-chapter__title">${chapter.title}</h3>
      <p>${chapter.body}</p>
    `;

    article.append(art, copy);
    motionStatic.appendChild(article);

    art.__plates = [
      {
        element: plate,
        art: $('.plate__art', plate),
        nodes: $$('.geo', plate),
        type: $('.plate__type', plate),
      },
    ];

    staticStages.push({ art, progress: chapter.p });
  });

  staticBuilt = true;
}

function syncMotionMode() {
  if (!motionSection || !motionScroller || !motionStatic) return;
  const reduced = reduceQuery.matches;

  motionSection.dataset.reduced = String(reduced);

  if (reduced) {
    motionScroller.hidden = true;
    motionStatic.hidden = false;
    buildStaticMotion();
    staticStages.forEach(({ art, progress }) => renderStage(art, progress));
  } else {
    motionScroller.hidden = false;
    motionStatic.hidden = true;
    measureMotion();
    updateMotion();
  }
}

/* ==========================================================================
   Scroll scheduling
   ========================================================================== */

let scrollRaf = 0;

function onScroll() {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    updateMarquee();
    updateHeroScroll();
    updateMotion();
  });
}

window.addEventListener('scroll', onScroll, { passive: true });

window.addEventListener(
  'resize',
  () => {
    updateMarquee();
    updateHeroScroll();
    measureMotion();
    updateMotion();
    updateWorkUI();

    if (reduceQuery.matches && staticBuilt) {
      staticStages.forEach((stage) => renderStage(stage.art, stage.progress));
    }
  },
  { passive: true },
);

window.addEventListener('load', () => {
  measureMotion();
  updateHeroScroll();
  updateMotion();
  updateWorkUI();
});

/* ==========================================================================
   Selected work
   ========================================================================== */

const PROJECTS = [
  {
    title: 'IN MOTION.',
    discipline: 'DIGITAL CAMPAIGN',
    kicker: '001 / DIGITAL CAMPAIGN',
    type: 'DIGITAL CAMPAIGN',
    body: 'An original visual campaign exploring movement as a language of expression. Kinetic compositions, bold typography and shifting geometric forms create an experience that refuses to remain static. The V4.1 prototype treats the campaign as one continuous canvas rather than a sequence of separate frames.',
    tags: ['KINETIC TYPE', 'CAMPAIGN SYSTEM', 'DIGITAL'],
  },
  {
    title: 'COUNTERFORM.',
    discipline: 'VISUAL IDENTITY',
    kicker: '002 / VISUAL IDENTITY',
    type: 'VISUAL IDENTITY',
    body: 'A conceptual identity system built on contrast, negative space and the relationship between structure and disruption. A modular grid folds back on itself, producing a language that stays recognizable while its proportions change.',
    tags: ['IDENTITY', 'NEGATIVE SPACE', 'MODULAR GRID'],
  },
  {
    title: 'NOISE.',
    discipline: 'ART DIRECTION',
    kicker: '003 / ART DIRECTION',
    type: 'ART DIRECTION',
    body: 'A graphic exploration of signal, interference and the visual energy of contemporary digital culture. Dense bars and composed interruption turn raw noise into an editorial surface rather than an effect.',
    tags: ['ART DIRECTION', 'SIGNAL', 'EDITORIAL'],
  },
];

function coverSvg(index) {
  if (index === 0) {
    const lines = Array.from(
      { length: 12 },
      (_, i) => `<path d="M${230 + i * 46} 0 L${10 + i * 46} 600" />`,
    ).join('');

    return `
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="800" height="600" fill="#191970"/>
        <path d="M600 0H800L360 600H190Z" fill="#fb5607"/>
        <g fill="none" stroke="#e9ecef" stroke-width="1" opacity="0.34">${lines}</g>
        <rect x="24" y="24" width="48" height="48" fill="none" stroke="#e9ecef" stroke-width="2"/>
        <text x="32" y="210" font-family="Archivo Black, Arial Black, sans-serif" font-size="122" letter-spacing="-8" fill="#e9ecef">IN</text>
        <text x="24" y="318" font-family="Archivo, Arial, sans-serif" font-style="italic" font-weight="900" font-size="102" letter-spacing="-6" fill="#e9ecef">MOTION.</text>
        <rect x="24" y="486" width="126" height="2" fill="#fb5607"/>
        <text x="24" y="516" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="#e9ecef">UNFORM ORIGINALS / 001</text>
        <text x="24" y="540" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="#e9ecef">FORM / ENERGY / TRANSFORMATION</text>
      </svg>
    `;
  }

  if (index === 1) {
    const squares = Array.from({ length: 14 }, (_, i) => {
      const stroke = i % 3 === 0 ? '#fb5607' : '#191970';
      const size = 320 - i * 18;
      return `<rect x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" fill="none" stroke="${stroke}" stroke-width="3" transform="rotate(${i * 11})"/>`;
    }).join('');

    return `
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="800" height="600" fill="#e9ecef"/>
        <g transform="translate(566 300)">${squares}</g>
        <rect x="24" y="48" width="286" height="252" fill="#191970"/>
        <text x="44" y="120" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="44" letter-spacing="-2" fill="#e9ecef">NEGATIVE</text>
        <text x="44" y="172" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="44" letter-spacing="-2" fill="#e9ecef">SPACE.</text>
        <path d="M44 210H286" stroke="#fb5607" stroke-width="2"/>
        <rect x="0" y="448" width="800" height="152" fill="#191970"/>
        <text x="24" y="512" font-family="Archivo Black, Arial Black, sans-serif" font-size="66" letter-spacing="-5" fill="#e9ecef">COUNTERFORM.</text>
        <text x="24" y="550" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="#fb5607">VISUAL IDENTITY / 002</text>
        <text x="776" y="36" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1" fill="#191970">FIGURE / GROUND</text>
      </svg>
    `;
  }

  const bars = Array.from({ length: 34 }, (_, i) => {
    const height = 96 + Math.abs(Math.sin(i * 1.7)) * 330;
    return `<rect x="${i * 24}" y="${600 - height}" width="${6 + (i % 3) * 5}" height="${height}" fill="#191970" opacity="${round(0.14 + Math.abs(Math.sin(i)) * 0.38, 2)}" transform="skewX(-10)"/>`;
  }).join('');

  return `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="800" height="600" fill="#fb5607"/>
      <g>${bars}</g>
      <g stroke="#191970" stroke-width="1" opacity="0.6">
        <path d="M470 50H780M470 64H780M470 78H780M470 92H780M470 106H780M470 120H780M470 134H780M470 148H780"/>
      </g>
      <rect x="0" y="354" width="800" height="206" fill="#fb5607"/>
      <path d="M0 354H800" stroke="#191970" stroke-width="2"/>
      <text x="24" y="484" font-family="Archivo Black, Arial Black, sans-serif" font-size="166" letter-spacing="-13" fill="#191970">NOISE.</text>
      <text x="24" y="530" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="#191970">ART DIRECTION / 003</text>
      <text x="776" y="530" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1" fill="#191970">INTERFERENCE STUDY</text>
      <rect x="552" y="54" width="226" height="226" fill="none" stroke="#191970" stroke-width="2"/>
    </svg>
  `;
}

$$('[data-cover]').forEach((slot) => {
  const index = Number(slot.getAttribute('data-cover'));
  slot.innerHTML = coverSvg(index);
});

const workTrack = $('[data-work-track]');
const workCurrent = $('[data-work-current]');
const workPrev = $('[data-work-prev]');
const workNext = $('[data-work-next]');

function updateWorkUI() {
  if (!workTrack) return;

  const cards = $$('.project', workTrack);
  const trackLeft = workTrack.getBoundingClientRect().left;
  let nearest = 0;
  let nearestDistance = Infinity;

  cards.forEach((card, index) => {
    const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = index;
    }
  });

  // Set the active flag after the nearest card has been resolved.
  cards.forEach((card, index) => {
    card.setAttribute('data-active', index === nearest ? 'true' : 'false');
  });

  if (workCurrent) workCurrent.textContent = String(nearest + 1).padStart(2, '0');

  const max = workTrack.scrollWidth - workTrack.clientWidth;

  if (workPrev) workPrev.disabled = workTrack.scrollLeft <= 2;
  if (workNext) workNext.disabled = workTrack.scrollLeft >= max - 2;
}

function scrollWork(direction) {
  if (!workTrack) return;
  const card = $('.project', workTrack);
  const distance = (card?.offsetWidth || workTrack.clientWidth * 0.75) + 10;
  workTrack.scrollBy({
    left: direction * distance,
    behavior: reduceQuery.matches ? 'auto' : 'smooth',
  });
}

workPrev?.addEventListener('click', () => scrollWork(-1));
workNext?.addEventListener('click', () => scrollWork(1));

let workScrollRaf = 0;
workTrack?.addEventListener(
  'scroll',
  () => {
    if (workScrollRaf) return;
    workScrollRaf = requestAnimationFrame(() => {
      workScrollRaf = 0;
      updateWorkUI();
    });
  },
  { passive: true },
);

workTrack?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    scrollWork(1);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    scrollWork(-1);
  }
});

updateWorkUI();

/* Project sheet ---------------------------------------------------------- */

const sheet = $('#project-dialog');
const sheetKicker = $('[data-sheet-kicker]');
const sheetDiscipline = $('[data-sheet-discipline]');
const sheetTitle = $('[data-sheet-title]');
const sheetBody = $('[data-sheet-body]');
const sheetType = $('[data-sheet-type]');
const sheetTags = $('[data-sheet-tags]');
const sheetArt = $('[data-sheet-art]');

let lastProjectTrigger = null;
let sheetScroll = 0;

function openProject(index) {
  const project = PROJECTS[index];
  if (!sheet || !project) return;

  lastProjectTrigger = document.activeElement;

  if (sheetKicker) sheetKicker.textContent = `${project.kicker} / SELF-INITIATED CONCEPT`;
  if (sheetDiscipline) sheetDiscipline.textContent = project.kicker;
  if (sheetTitle) sheetTitle.textContent = project.title;
  if (sheetBody) sheetBody.textContent = project.body;
  if (sheetType) sheetType.textContent = project.type;
  if (sheetTags) {
    sheetTags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join('');
  }
  if (sheetArt) sheetArt.innerHTML = coverSvg(index);

  sheetScroll = window.scrollY;
  document.body.classList.add('sheet-open');
  sheet.showModal();
}

$$('[data-project]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    openProject(Number(trigger.getAttribute('data-project')));
  });
});

$('[data-sheet-close]')?.addEventListener('click', () => sheet?.close());

sheet?.addEventListener('close', () => {
  document.body.classList.remove('sheet-open');

  requestAnimationFrame(() => {
    window.scrollTo(0, sheetScroll);

    if (lastProjectTrigger instanceof HTMLElement) {
      lastProjectTrigger.focus({ preventScroll: true });
    }
  });
});

/* ==========================================================================
   Capabilities accordion
   ========================================================================== */

const accordionItems = $$('[data-accordion] .cap__item');

function setAccordionItem(item, open) {
  const trigger = $('.cap__trigger', item);
  const panel = $('.cap__panel', item);
  if (!trigger || !panel) return;

  item.classList.toggle('is-open', open);
  trigger.setAttribute('aria-expanded', String(open));
}

accordionItems.forEach((item) => {
  const trigger = $('.cap__trigger', item);

  trigger?.addEventListener('click', () => {
    const wasOpen = item.classList.contains('is-open');

    accordionItems.forEach((other) => setAccordionItem(other, false));
    if (!wasOpen) setAccordionItem(item, true);
  });
});

/* ==========================================================================
   Back to top
   ========================================================================== */

$$('[data-back-to-top]').forEach((button) => {
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceQuery.matches ? 'auto' : 'smooth' });
  });
});

/* ==========================================================================
   Reduced-motion lifecycle
   ========================================================================== */

function applyInitialReveals() {
  if (!reduceQuery.matches) return;
  $$('.reveal').forEach((element) => element.classList.add('is-in'));
}

function onReducedChange() {
  if (reduceQuery.matches) {
    if (heroOpeningRaf) cancelAnimationFrame(heroOpeningRaf);
    heroOpeningRaf = 0;
    heroAnimations.forEach((animation) => {
      try {
        animation.cancel();
      } catch {
        /* noop */
      }
    });
    heroAnimations.length = 0;
    settleHero();
    $$('.reveal').forEach((element) => element.classList.add('is-in'));
  }

  syncMotionMode();
  updateHeroScroll();
}

reduceQuery.addEventListener('change', onReducedChange);

/* ==========================================================================
   Reveals
   ========================================================================== */

function initReveals() {
  const elements = $$('.reveal');

  if (reduceQuery.matches || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  elements.forEach((element) => observer.observe(element));
}

/* ==========================================================================
   Start
   ========================================================================== */

prepareHeroEntrance();
syncMotionMode();
applyInitialReveals();
initReveals();
measureMotion();
updateHeroScroll();
updateMotion();
updateWorkUI();
