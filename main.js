(() => {
  const A = 'asset/';

  // ---------- Simple line icons (inlined so they work everywhere, even from file://) ----------
  const icons = {
    arrow: '<path d="M7 17L17 7M8 7h9v9"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pencil: '<path d="M4 20l1-4L16 5l3 3L8 19l-4 1z"/><path d="M14 7l3 3"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M10 9l5 3-5 3z"/>',
    cursor: '<path d="M6 3l12 9-5 1 3 6-2 1-3-6-4 4z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    facebook: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M15 8h-1.5A2.5 2.5 0 0 0 11 10.5V21M9 13h5"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 7l9 6 9-6"/>',
    send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  };
  const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${
    Object.entries(icons).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')
  }</svg>`;
  document.body.insertAdjacentHTML('afterbegin', sprite);

  // ---------- Active nav link ----------
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === page));

  // ---------- Mobile nav ----------
  const toggle = document.querySelector('.nav__toggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      links.classList.toggle('is-open', open);
    });
  }

  // ---------- Modal ----------
  const modal = document.getElementById('modal');
  const modalTitle = modal.querySelector('.modal__title');
  const modalBody = modal.querySelector('.modal__body');
  let lastFocus = null;

  const openModal = (title, html) => {
    lastFocus = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();
  };
  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { modalBody.innerHTML = ''; }, 250); // also stops any video
    if (lastFocus) lastFocus.focus();
  };
  modal.querySelector('.modal__close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

  const ytFrame = (id) =>
    `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;

  // Animation projects: video + stills
  const projects = {
    yokai: { title: 'Yokai Delusion — 2D Animation, 2024', yt: 'dwHynVpW92g', stills: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `${A}yokai${n}.png`) },
    lost: { title: 'LOST — Digital Video, 2025', yt: '1K6XDuYy0S0', stills: [1, 2, 3, 4, 5, 6].map((n) => `${A}lost${n}.png`) },
  };
  const openProject = (key) => {
    const p = projects[key];
    if (!p) return;
    const stills = p.stills.map((src, i) => `<img src="${src}" alt="Still ${i + 1}" loading="lazy">`).join('');
    openModal(p.title, `<div class="video">${ytFrame(p.yt)}</div><div class="modal__stills">${stills}</div>`);
  };
  document.querySelectorAll('.player').forEach((card) => {
    const key = card.dataset.project;
    card.querySelectorAll('.player__screen, [data-open]').forEach((el) => el.addEventListener('click', () => openProject(key)));
  });

  // Image zoom
  document.querySelectorAll('.zoomable').forEach((fig) => {
    fig.addEventListener('click', () => {
      const img = fig.querySelector('img');
      const name = fig.querySelector('.win__bar span')?.textContent || img.alt;
      openModal(name, `<img class="modal__img" src="${img.src}" alt="${img.alt}">`);
    });
  });

  // Inline YouTube (interactive demos) — only loads when clicked
  document.querySelectorAll('.video[data-yt]').forEach((box) => {
    box.querySelector('.video__poster').addEventListener('click', () => { box.innerHTML = ytFrame(box.dataset.yt); }, { once: true });
  });

  // ---------- Reveal on scroll ----------
  const targets = document.querySelectorAll('main .cat, main .win, .series__head, .case__head, .story, .facts, .tools li, .stats > div');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  targets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });

  // ---------- Contact: traffic-light lamps ----------
  // Hovering a lamp (or its row in the list) lights it up. While nobody is
  // pointing at anything, the lights cycle on their own like a real signal.
  const signal = document.getElementById('signal');
  if (signal) {
    const all = [...document.querySelectorAll('[data-lamp]')];
    const lamps = [...signal.querySelectorAll('.lamp')];
    let hovering = false;
    const light = (key, on) => all.forEach((el) => { if (el.dataset.lamp === key) el.classList.toggle('is-on', on); });
    all.forEach((el) => {
      const on = () => { hovering = true; lamps.forEach((l) => l.classList.remove('is-auto')); light(el.dataset.lamp, true); };
      const off = () => { hovering = false; light(el.dataset.lamp, false); };
      el.addEventListener('mouseenter', on);
      el.addEventListener('focus', on);
      el.addEventListener('mouseleave', off);
      el.addEventListener('blur', off);
    });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let step = 0;
      setInterval(() => {
        if (hovering) return;
        lamps.forEach((l, i) => l.classList.toggle('is-auto', i === step % lamps.length));
        step += 1;
      }, 1400);
    }
  }

  // =========================================================
  // ABOUT: notes on a desk — click one to bring it forward,
  // drag it around on big screens
  // =========================================================
  const board = document.getElementById('board');
  if (board) {
    const notes = [...board.querySelectorAll('.note')];
    const collage = matchMedia('(min-width: 1001px) and (pointer: fine)');
    let z = notes.length + 1;

    notes.forEach((n, i) => { n.style.zIndex = i + 1; });

    const bringForward = (n) => {
      notes.forEach((x) => x.classList.toggle('is-front', x === n));
      n.style.zIndex = ++z;
    };

    notes.forEach((n) => {
      if (n.tagName !== 'A') { n.tabIndex = 0; n.setAttribute('role', 'button'); }
      n.addEventListener('focus', () => bringForward(n));
      n.addEventListener('dragstart', (e) => e.preventDefault());

      let start = null;
      let moved = false;
      n.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        bringForward(n);
        moved = false;
        if (!collage.matches) return;
        start = {
          x: e.clientX,
          y: e.clientY,
          dx: parseFloat(n.style.getPropertyValue('--dx')) || 0,
          dy: parseFloat(n.style.getPropertyValue('--dy')) || 0,
        };
        n.setPointerCapture(e.pointerId);
      });
      n.addEventListener('pointermove', (e) => {
        if (!start) return;
        const mx = e.clientX - start.x;
        const my = e.clientY - start.y;
        if (!moved && Math.hypot(mx, my) < 5) return;
        moved = true;
        n.classList.add('is-dragging');
        n.style.setProperty('--dx', `${start.dx + mx}px`);
        n.style.setProperty('--dy', `${start.dy + my}px`);
      });
      const end = () => { start = null; n.classList.remove('is-dragging'); };
      n.addEventListener('pointerup', end);
      n.addEventListener('pointercancel', end);
      // a drag shouldn't follow the link on the "say hi" sticker
      n.addEventListener('click', (e) => { if (moved) e.preventDefault(); });
    });

    // click on empty desk space puts every note back to its tilt
    board.addEventListener('pointerdown', (e) => {
      if (e.target === board) notes.forEach((x) => x.classList.remove('is-front'));
    });
    // going back to the pile layout: forget dragged positions
    collage.addEventListener('change', () => notes.forEach((n) => { n.style.removeProperty('--dx'); n.style.removeProperty('--dy'); }));
  }

  // =========================================================
  // FULL-SCREEN VIEWER
  // Any element with data-item="id" opens the element #id, which carries
  // data-slides="a|b|c", optional data-yt, data-title, data-group and a hidden .info block.
  // Arrows walk through every slide of every item in the same group.
  // =========================================================
  const viewerEl = document.getElementById('viewer');
  const openViewer = (() => {
    if (!viewerEl) return () => {};
    const $v = (id) => document.getElementById(id);
    const stageEl = $v('vStage');
    const infoEl = $v('vInfo');
    let slides = [];
    let at = 0;
    let lastItem = null;
    let opener = null;

    const slidesOf = (item) => {
      const list = (item.dataset.slides || '').split('|').filter(Boolean).map((src) => ({ item, src }));
      if (item.dataset.yt) list.unshift({ item, yt: item.dataset.yt, src: list[0] && list[0].src });
      return list;
    };

    const render = () => {
      const s = slides[at];
      // discs start the film straight away; other pages show a poster first
      if (s.yt && autoplay) { autoplay = false; stageEl.innerHTML = `<div class="video">${ytFrame(s.yt)}</div>`; } else
      stageEl.innerHTML = s.yt
        ? `<button class="viewer__poster" id="vPlay"><img src="${s.src}" alt=""><span><svg class="ico"><use href="#i-play"/></svg>${s.item.dataset.play || 'Watch film'}</span></button>`
        : `<img src="${s.src}" alt="">`;
      const play = $v('vPlay');
      if (play) play.addEventListener('click', () => { stageEl.innerHTML = `<div class="video">${ytFrame(s.yt)}</div>`; });

      // info panel only changes when we move to another work
      if (s.item !== lastItem) {
        lastItem = s.item;
        const own = slides.map((x, i) => ({ x, i })).filter(({ x }) => x.item === s.item);
        infoEl.innerHTML = (s.item.querySelector('.info') || {}).innerHTML || `<h2>${s.item.dataset.title || ''}</h2>`;
        if (own.length > 1) {
          infoEl.insertAdjacentHTML('beforeend', `<h3>Slides</h3><div class="viewer__thumbs">${own.map(({ x, i }) => `<button data-at="${i}" aria-label="Slide">${x.yt ? '<img src="' + x.src + '" alt="">' : '<img src="' + x.src + '" alt="" loading="lazy">'}</button>`).join('')}</div>`);
          infoEl.querySelectorAll('[data-at]').forEach((b) => b.addEventListener('click', () => { at = +b.dataset.at; render(); }));
        }
        infoEl.scrollTop = 0;
      }
      infoEl.querySelectorAll('[data-at]').forEach((b) => b.classList.toggle('is-on', +b.dataset.at === at));
      $v('vCount').textContent = `${s.item.dataset.title || ''} · ${String(at + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      const multi = slides.length > 1;
      $v('vPrev').hidden = !multi;
      $v('vNext').hidden = !multi;
    };

    const step = (d) => { at = (at + d + slides.length) % slides.length; render(); };
    const close = () => {
      viewerEl.classList.remove('is-open');
      viewerEl.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-viewing');
      stageEl.innerHTML = '';
      if (opener) opener.focus();
    };
    $v('vPrev').addEventListener('click', () => step(-1));
    $v('vNext').addEventListener('click', () => step(1));
    $v('vClose').addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (!viewerEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') { close(); e.stopImmediatePropagation(); }
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    // swipe between slides on touch screens
    let sx = null;
    stageEl.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    stageEl.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    });

    let autoplay = false;
    // skipVideo: true = start on the item's first still; a number = jump that many slides past the film
    return (item, from, play, skipVideo) => {
      autoplay = !!play;
      const group = item.dataset.group;
      const items = group ? [...document.querySelectorAll(`[data-group="${group}"]`)] : [item];
      slides = items.flatMap(slidesOf);
      at = Math.max(0, slides.findIndex((s) => s.item === item));
      const off = skipVideo === true ? 1 : (+skipVideo || 0);
      if (off && slides[at + off] && slides[at + off].item === item) at += off;
      lastItem = null;
      opener = from || null;
      render();
      viewerEl.classList.add('is-open');
      viewerEl.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-viewing');
      $v('vClose').focus();
    };
  })();

  const openItem = (el) => {
    const item = document.getElementById(el.dataset.item);
    if (item) openViewer(item, el);
  };
  // Mixed media: click or Enter opens the piece
  document.querySelectorAll('.art[data-item]').forEach((el) => {
    el.addEventListener('click', () => openItem(el));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openItem(el); } });
  });

  // =========================================================
  // ANIMATION: a row of discs; click the middle one to play
  // =========================================================
  const discsEl = document.getElementById('discs');
  if (discsEl) {
    const track = document.getElementById('discTrack');
    const discs = [...track.querySelectorAll('.disc')];
    const $d = (id) => document.getElementById(id);
    let index = 0;

    // Discs sit on a slanted line on the right, so the text on the left stays clear:
    // the front disc in the middle, later ones climbing up-right, earlier ones sliding down-left.
    const layout = () => {
      const w = discs[0].offsetWidth;
      const W = track.clientWidth;
      const H = track.clientHeight;
      const narrow = W < 860;
      const cx = narrow ? 0 : W * 0.15;
      const cy = narrow ? H * 0.2 : H * 0.04;
      discs.forEach((c, i) => {
        const o = i - index;
        const d = Math.abs(o);
        const x = cx + (o > 0 ? o * w * 0.5 : o * w * 0.42);
        const y = cy - (o > 0 ? o * w * 0.24 : o * w * 0.3);
        const s = 1 - Math.min(d, 3) * 0.14;
        c.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${-d * 120}px) rotateX(12deg) rotateY(-18deg) rotateZ(-5deg) scale(${s})`;
        c.style.opacity = d > 3 ? 0 : o < 0 ? 0.5 : 1;
        c.style.zIndex = 100 - d;
        c.classList.toggle('is-active', o === 0);
        c.setAttribute('aria-label', (o === 0 ? 'Play ' : 'Show ') + c.dataset.title);
      });
      const a = discs[index];
      const stills = (a.dataset.slides || '').split('|').filter(Boolean).length;
      $d('discTitle').textContent = a.dataset.title;
      $d('discMeta').innerHTML = `<div><dt>Type</dt><dd>${a.dataset.type}</dd></div><div><dt>Year</dt><dd>${a.dataset.year}</dd></div><div><dt>Inside</dt><dd>Film${stills ? ' + ' + stills + ' stills' : ''}</dd></div>`;
      $d('discLine').textContent = a.dataset.line || '';
      $d('discCount').textContent = `${String(index + 1).padStart(2, '0')} / ${String(discs.length).padStart(2, '0')}`;
    };
    const go = (i) => { index = Math.min(discs.length - 1, Math.max(0, i)); layout(); };

    // ---- retro TV: the front disc plays on the TV (left), its info fills the column on the right ----
    const tv = $d('tv');
    const tvScreen = $d('tvScreen');
    const playing = () => discsEl.classList.contains('is-playing');
    let tune = 0;
    const card = (a) => `<div class="tv__card"><b>${a.dataset.title.split(' ').join('<br>')}</b><small>${a.dataset.type} · ${a.dataset.year}</small></div>`;
    const startFilm = () => {
      const a = discs[index];
      tvScreen.classList.add('is-tuning');
      tvScreen.innerHTML = card(a) + ytFrame(a.dataset.yt);
      clearTimeout(tune);
      tune = setTimeout(() => tvScreen.classList.remove('is-tuning'), 650);
    };
    // stop the film but leave the title card and a play button on the screen
    const pauseFilm = () => {
      const a = discs[index];
      tvScreen.innerHTML = `${card(a)}<button class="tv__play" type="button"><svg class="ico"><use href="#i-play"/></svg>Play</button>`;
      tvScreen.querySelector('.tv__play').addEventListener('click', startFilm);
    };
    const fillInfo = () => {
      const a = discs[index];
      // the film colour tints the TV glow and the rays behind it
      [tv, discsEl].forEach((el) => el.style.setProperty('--accent', a.dataset.accent || '#ff4f7a'));
      $d('tvCount').textContent = `${String(index + 1).padStart(2, '0')} / ${String(discs.length).padStart(2, '0')}`;
      $d('tvTitle').textContent = a.dataset.title;
      $d('tvMeta').innerHTML = $d('discMeta').innerHTML;
      $d('tvText').innerHTML = [...a.querySelectorAll('.info p:not(.meta)')].map((p) => p.outerHTML).join('');
      const stills = (a.dataset.slides || '').split('|').filter(Boolean);
      $d('tvThumbs').innerHTML = stills.map((src, i) => `<button type="button" data-i="${i}" aria-label="Still ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join('');
      $d('tvThumbs').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        pauseFilm();
        openViewer(a, b, false, +b.dataset.i + 1);
      }));
      $d('tvPrev').disabled = index === 0;
      $d('tvNext').disabled = index === discs.length - 1;
    };
    const playOnTv = () => {
      fillInfo();
      startFilm();
      if (!playing()) {
        discsEl.classList.add('is-playing');
        tv.setAttribute('aria-hidden', 'false');
        $d('tvEject').focus({ preventScroll: true });
      }
      // line the TV up just under the (sticky) nav
      const nav = document.querySelector('.nav');
      const navH = nav && getComputedStyle(nav).position === 'sticky' ? nav.offsetHeight : 0;
      window.scrollTo({ top: discsEl.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
    };
    const eject = (refocus = true) => {
      if (!playing()) return;
      discsEl.classList.remove('is-playing');
      tv.setAttribute('aria-hidden', 'true');
      tvScreen.innerHTML = '';   // stops the film
      if (refocus) discs[index].focus({ preventScroll: true });
    };
    $d('tvEject').addEventListener('click', () => eject());
    $d('tvPrev').addEventListener('click', () => { go(index - 1); playOnTv(); });
    $d('tvNext').addEventListener('click', () => { go(index + 1); playOnTv(); });

    $d('discPrev').addEventListener('click', () => go(index - 1));
    $d('discNext').addEventListener('click', () => go(index + 1));
    document.addEventListener('keydown', (e) => {
      if (document.body.classList.contains('is-viewing')) return;
      if (playing()) { if (e.key === 'Escape') eject(); return; }
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
    });

    let startX = null;
    let moved = false;
    track.addEventListener('pointerdown', (e) => { startX = e.clientX; moved = false; });
    window.addEventListener('pointermove', (e) => { if (startX !== null && Math.abs(e.clientX - startX) > 8) moved = true; });
    window.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (moved) go(index - Math.sign(dx));
    });
    track.addEventListener('dragstart', (e) => e.preventDefault());
    let wheelLock = 0;
    track.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (Date.now() - wheelLock < 350) return;
      wheelLock = Date.now();
      go(index + Math.sign(e.deltaX));
    }, { passive: false });

    discs.forEach((c, i) => {
      const activate = () => { if (moved) return; if (i === index) playOnTv(); else go(i); };
      c.addEventListener('click', activate);
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    });
    window.addEventListener('resize', layout);
    layout();
  }

  // =========================================================
  // ILLUSTRATION: a row of same-size cards, overlapping; hover one and it opens out
  // =========================================================
  document.querySelectorAll('[data-fan]').forEach((fan) => {
    const track = fan.querySelector('.fan__track');
    const cards = [...track.querySelectorAll('.photo')];
    const cap = fan.parentElement.querySelector('.fan__cap');
    const n = cards.length;
    const touch = window.matchMedia('(hover: none)').matches;
    let active = -1;

    cards.forEach((p, i) => {
      const img = p.querySelector('img');
      p.dataset.slides ||= img.getAttribute('src');
      p.dataset.title ||= img.alt || `Piece ${String(i + 1).padStart(2, '0')}`;
      p.classList.add('has-img');
    });

    // every card rests angled and tucked under the one on its left;
    // the active card turns flat and its neighbours slide out of the way
    const layout = () => {
      const W = cards[0].offsetWidth;
      const step = W * 0.36;                 // how much of each card peeks out
      const gap = W * 0.12;
      const openR = W + gap - step;          // room made on the right of the active card
      const openL = W * 0.32;                // ...and on its left
      const pad = parseFloat(getComputedStyle(fan).paddingLeft) || 0;
      cards.forEach((p, i) => {
        let x = i * step + openL;
        let rot = 42, z = n - i, lift = 0, s = 1;
        if (active >= 0) {
          if (i > active) x += openR;
          if (i < active) x -= openL;
          if (i === active) { rot = 0; z = n + 5; lift = -14; s = 1.04; }
        }
        p.style.transform = `translate3d(${x}px, ${lift}px, 0) perspective(1400px) rotateY(${rot}deg) scale(${s})`;
        p.style.zIndex = z;
        p.classList.toggle('is-active', i === active);
      });
      track.style.width = `${(n - 1) * step + openL * 2 + openR + W + pad}px`;
      if (cap) {
        const p = cards[active];
        cap.classList.toggle('is-on', !!p);
        if (p) cap.innerHTML = `<b>${p.dataset.title}</b><span>${p.querySelector('.meta')?.textContent || ''}</span>`;
      }
    };
    const setActive = (i) => { if (i === active) return; active = i; layout(); };

    // drag the row sideways (touch scrolls natively)
    let downX = null, startScroll = 0, moved = 0;
    fan.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      downX = e.clientX; startScroll = fan.scrollLeft; moved = 0; fan.classList.add('is-grabbing');
    });
    window.addEventListener('pointermove', (e) => {
      if (downX === null) return;
      moved = Math.max(moved, Math.abs(e.clientX - downX));
      fan.scrollLeft = startScroll - (e.clientX - downX);
    });
    window.addEventListener('pointerup', () => { downX = null; fan.classList.remove('is-grabbing'); });
    fan.addEventListener('dragstart', (e) => e.preventDefault());

    cards.forEach((p, i) => {
      p.addEventListener('mouseenter', () => { if (downX === null) setActive(i); });
      p.addEventListener('focus', () => setActive(i));
      p.addEventListener('click', () => {
        if (moved > 6) { moved = 0; return; }
        // on touch screens the first tap opens the card out, the second opens it full screen
        if (touch && active !== i) { setActive(i); return; }
        openViewer(p, p);
      });
      p.addEventListener('keydown', (e) => { if (e.key === 'Enter') openViewer(p, p); });
    });
    track.addEventListener('mouseleave', () => setActive(-1));
    window.addEventListener('resize', layout);
    layout();
    requestAnimationFrame(() => fan.classList.add('is-ready'));
  });

  // =========================================================
  // ABOUT: a bag of pixel coins — they pour in when you scroll here,
  // main skill coins turn green on hover, click the bag to shake it
  // =========================================================
  const pack = document.getElementById('pack');
  if (pack) {
    const bag = pack.querySelector('.pack__bag');
    const pile = document.getElementById('coins');
    const list = document.getElementById('skillsList');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // pixel drawings ('#' = black pixel), centred inside a pixel ring
    const glyphs = {
      ps: ['###.......', '#..#......', '#..#..###.', '###..#....', '#.....##..', '#.......#.', '#....###..'],
      ai: ['.##....#', '#..#....', '#..#...#', '####...#', '#..#...#', '#..#...#'],
      blender: ['.....####.', '....#....#', '#####.##.#', '....#.##.#', '..###....#', '....#....#', '.....####.'],
      figma: ['.###.##.', '####.###', '.###.##.', '.###.##.', '####.###', '.###.##.', '.###....', '####....', '.###....'],
      davinci: ['....##....', '...####...', '...####...', '....##....', '.##....##.', '####..####', '####..####', '.##....##.'],
      code: ['...#...#.#...', '..#....#..#..', '.#....#....#.', '#.....#.....#', '.#....#....#.', '..#..#....#..', '...#.#...#...'],
      face: ['..######..', '.########.', '##......##', '#..#..#..#', '#........#', '#..####..#', '.#......#.', '..######..'],
      film: ['##########', '#.##.##.##', '##########', '#........#', '#........#', '#........#', '##########', '#.##.##.##', '##########'],
      book: ['.###..###.', '#...##...#', '#...##...#', '#...##...#', '#...##...#', '.###..###.', '....##....'],
      drop: ['....#....', '...###...', '..##.##..', '.##...##.', '##.....##', '##.....##', '.##...##.', '..#####..'],
      pencil: ['.......##', '......###', '.....###.', '....###..', '...###...', '..###....', '.##......', '##.......'],
      line: ['..##.......', '.#..#......', '#....#....#', '.....#...#.', '......#.#..', '.......#...'],
      smile: ['..#..#..', '..#..#..', '........', '#......#', '.#....#.', '..####..'],
      meh: ['.##..##.', '........', '........', '........', '..####..'],
      wink: ['..#.....', '..#..##.', '........', '........', '.######.', '......#.'],
      wow: ['..#..#..', '..#..#..', '........', '...##...', '..#..#..', '...##...'],
      sleepy: ['.##..##.', '........', '........', '#......#', '.######.'],
    };
    const fillers = ['smile', 'meh', 'wink', 'wow', 'sleepy'];
    const N = 24;
    const ringPath = (() => {
      let d = '';
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const r = Math.hypot(x + 0.5 - N / 2, y + 0.5 - N / 2);
        if (r >= 9.7 && r < 10.75) d += `M${x} ${y}h1v1h-1z`;
      }
      return d;
    })();
    const svgFor = (name) => {
      const rows = glyphs[name] || glyphs.smile;
      const w = Math.max(...rows.map((r) => r.length));
      const ox = Math.floor((N - w) / 2);
      const oy = Math.floor((N - rows.length) / 2);
      let d = ringPath;
      rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') d += `M${ox + x} ${oy + y}h1v1h-1z`; }));
      return `<svg viewBox="0 0 ${N} ${N}" aria-hidden="true"><path d="${d}"/></svg>`;
    };
    const build = (li, icon, label) => {
      li.innerHTML = '<span class="coin__side" style="--k:3"></span><span class="coin__side" style="--k:2"></span><span class="coin__side" style="--k:1"></span>'
        + `<span class="coin__face">${svgFor(icon)}</span>` + (label ? `<b class="coin__label">${label}</b>` : '');
    };

    // main coins from the HTML; pink filler coins made here
    const mains = [...pile.querySelectorAll('.coin--main')];
    mains.forEach((li) => {
      const label = li.textContent.trim();
      li.setAttribute('aria-label', label);
      build(li, li.dataset.icon, label);
    });
    const fill = parseInt(pile.dataset.fill, 10) || 30;
    const extras = Array.from({ length: fill }, (_, i) => {
      const li = document.createElement('li');
      li.className = 'coin';
      li.setAttribute('aria-hidden', 'true');
      build(li, fillers[i % fillers.length]);
      return li;
    });
    pile.prepend(...extras);   // fillers underneath, skills on top

    // the list of names next to the bag lights up its coin
    const light = (i, on) => { mains[i].classList.toggle('is-on', on); list.children[i].firstChild.classList.toggle('is-on', on); };
    mains.forEach((li, i) => {
      const item = document.createElement('li');
      item.innerHTML = `<button type="button">${li.getAttribute('aria-label')}</button>`;
      list.append(item);
      const btn = item.firstChild;
      btn.addEventListener('mouseenter', () => light(i, true));
      btn.addEventListener('mouseleave', () => light(i, false));
      btn.addEventListener('focus', () => light(i, true));
      btn.addEventListener('blur', () => light(i, false));
      li.addEventListener('mouseenter', () => btn.classList.add('is-on'));
      li.addEventListener('mouseleave', () => btn.classList.remove('is-on'));
    });

    // pile the coins up: fillers everywhere, skill coins spread on top
    const rnd = (a, b) => a + Math.random() * (b - a);
    const scatter = () => {
      const cols = 6;
      extras.forEach((li, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const rows = Math.ceil(extras.length / cols);
        li.style.cssText = `--x:${((c + 0.5) / cols) * 100 + rnd(-6, 6)}%;--y:${((r + 0.5) / rows) * 100 + rnd(-6, 6)}%;`
          + `--rx:${rnd(-55, 55)}deg;--ry:${rnd(-55, 55)}deg;--rz:${rnd(0, 360)}deg;--z:${rnd(-60, 0)}px;--delay:${Math.round(rnd(0, 500))}ms`;
      });
      const mc = 3;
      const mr = Math.ceil(mains.length / mc);
      mains.forEach((li, i) => {
        const c = i % mc;
        const r = Math.floor(i / mc);
        li.style.cssText = `--x:${((c + 0.5) / mc) * 100 + rnd(-7, 7)}%;--y:${((r + 0.5) / mr) * 100 + rnd(-5, 5)}%;`
          + `--rx:${rnd(-25, 25)}deg;--ry:${rnd(-25, 25)}deg;--rz:${rnd(-30, 30)}deg;--z:${rnd(10, 40)}px;--delay:${Math.round(450 + i * 60)}ms`;
      });
    };
    scatter();
    const pour = () => pack.classList.add('is-in');
    if (still) pour();
    else {
      const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { pour(); io.disconnect(); } }, { threshold: 0.35 });
      io.observe(pack);
    }
    let busy = false;
    const shake = (e) => {
      if (e && e.target.closest('.coin--main')) return;
      if (still || busy) return;
      busy = true;
      bag.classList.add('is-shaking');
      pack.classList.remove('is-in');
      setTimeout(() => { scatter(); pour(); bag.classList.remove('is-shaking'); busy = false; }, 650);
    };
    bag.addEventListener('click', shake);
    bag.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shake(); } });
  }

  // =========================================================
  // INTERACTIVE: screens on a rotating drum
  // =========================================================
  const drum = document.getElementById('drum');
  if (drum) {
    const ring = document.getElementById('drumRing');
    const cards = [...ring.querySelectorAll('.drum__card')];
    const n = cards.length;
    const angle = 360 / n;
    let pos = 0;          // which card faces us (can be fractional while dragging)
    let radius = 0;

    const place = () => {
      const h = cards[0].offsetHeight;
      radius = Math.round(h / 2 / Math.tan(Math.PI / n)) + 24;
      cards.forEach((c, i) => { c.style.transform = `rotateX(${-i * angle}deg) translateZ(${radius}px)`; });
      update();
    };
    const update = () => {
      ring.style.transform = `translateZ(${-radius}px) rotateX(${pos * angle}deg)`;
      cards.forEach((c, i) => {
        let rel = ((i - pos) % n + n) % n;
        if (rel > n / 2) rel -= n;
        const a = Math.abs(rel * angle);
        c.style.opacity = a > 100 ? 0 : (1 - a / 140).toFixed(2);
        c.classList.toggle('is-front', Math.round(rel) === 0);
        c.tabIndex = Math.round(rel) === 0 ? 0 : -1;
      });
    };
    const snap = (p) => { ring.classList.remove('is-live'); pos = Math.round(p); update(); };

    document.getElementById('drumUp').addEventListener('click', () => snap(pos - 1));
    document.getElementById('drumDown').addEventListener('click', () => snap(pos + 1));
    document.addEventListener('keydown', (e) => {
      if (document.body.classList.contains('is-viewing')) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); snap(pos - 1); }
      if (e.key === 'ArrowDown') { e.preventDefault(); snap(pos + 1); }
    });

    // mouse wheel turns the drum one screen at a time
    let wheelLock = 0;
    drum.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (Date.now() - wheelLock < 420) return;
      wheelLock = Date.now();
      snap(pos + Math.sign(e.deltaY));
    }, { passive: false });

    // drag / swipe vertically
    let sy = null;
    let p0 = 0;
    let moved = false;
    drum.addEventListener('pointerdown', (e) => {
      sy = e.clientY; p0 = pos; moved = false;
      drum.classList.add('is-grabbing');
      ring.classList.add('is-live');
    });
    window.addEventListener('pointermove', (e) => {
      if (sy === null) return;
      const dy = e.clientY - sy;
      if (Math.abs(dy) > 6) moved = true;
      pos = p0 - dy / (cards[0].offsetHeight * 0.9);
      update();
    });
    window.addEventListener('pointerup', () => {
      if (sy === null) return;
      sy = null;
      drum.classList.remove('is-grabbing');
      snap(pos);
    });
    drum.addEventListener('dragstart', (e) => e.preventDefault());

    cards.forEach((c, i) => {
      const activate = () => {
        if (moved) return;
        const rel = ((i - Math.round(pos)) % n + n) % n;
        if (rel === 0) openItem(c);
        else snap(Math.round(pos) + (rel > n / 2 ? rel - n : rel));
      };
      c.addEventListener('click', activate);
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    });

    window.addEventListener('resize', place);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
    place();
  }

  // =========================================================
  // LANDING: keywords fall onto the word "portfolio" (Matter.js)
  // =========================================================
  const drop = document.getElementById('drop');
  if (drop) {
    const fontsReady = document.fonts
      ? Promise.all([document.fonts.load('400 100px "Bodoni Moda"'), document.fonts.ready]).catch(() => {})
      : Promise.resolve();
    fontsReady.then(() => initDrop(drop));
  }

  function initDrop(hero) {
    const word = hero.querySelector('.drop__word');
    const chars = [...word.querySelectorAll('.ch')];
    const mark = word.querySelector('.baseline-mark');
    const face = hero.querySelector('.face');
    const pills = [...hero.querySelectorAll('.pill')];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = document.createElement('canvas').getContext('2d');

    // Make the word span the card width
    const fitWord = () => {
      word.style.fontSize = '';
      const pad = parseFloat(getComputedStyle(hero.querySelector('.drop__top')).paddingLeft) || 24;
      const target = (hero.clientWidth - pad * 2) * 0.8;
      const size = parseFloat(getComputedStyle(word).fontSize);
      const w = chars.reduce((s, c) => s + c.getBoundingClientRect().width, 0);
      word.style.fontSize = `${Math.min(size * (target / w), hero.clientHeight * 0.36, 300)}px`;
    };

    // Where each letter really starts (top of the glyph, not the line box)
    const letterBoxes = () => {
      const h = hero.getBoundingClientRect();
      const cs = getComputedStyle(word);
      canvas.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const baseline = mark.getBoundingClientRect().bottom - h.top;
      return chars.map((el) => {
        const r = el.getBoundingClientRect();
        const m = canvas.measureText(el.textContent);
        return {
          el,
          left: r.left - h.left,
          right: r.right - h.left,
          top: baseline - m.actualBoundingBoxAscent,
          baseline,
          round: el.textContent === 'o',
        };
      });
    };

    const placeFace = (boxes) => {
      if (face && face.closest('.hero-tomato')) { face.classList.add('is-ready'); return; }   // eyes live on the tomato
      const o = boxes.find((b) => b.el.classList.contains('ch--face'));
      if (!o || !face) return;
      const size = parseFloat(getComputedStyle(word).fontSize);
      face.style.fontSize = `${size * 0.42}px`;
      face.style.left = `${(o.left + o.right) / 2 - face.offsetWidth / 2}px`;
      face.style.top = `${(o.top + o.baseline) / 2 - face.offsetHeight / 2}px`;
      face.classList.add('is-ready');
    };

    // Eyes follow the cursor
    if (face) {
      const eyes = [...face.children];
      window.addEventListener('mousemove', (e) => {
        const r = face.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const a = Math.atan2(dy, dx);
        const d = Math.min(1, Math.hypot(dx, dy) / 400) * 3.2;   // how far the pupils roll (cqw)
        eyes.forEach((b) => { b.style.setProperty('--ex', `${Math.cos(a) * d}cqw`); b.style.setProperty('--ey', `${Math.sin(a) * d}cqw`); });
      });
    }

    fitWord();
    let boxes = letterBoxes();
    placeFace(boxes);

    // Shuffle the keyword order on every load
    pills.sort(() => Math.random() - 0.5);

    // ---- Fallback without the physics library: simple drop-in ----
    if (!window.Matter) {
      hero.classList.add('no-physics');
      const W = hero.clientWidth;
      const floor = Math.min(...boxes.map((b) => b.top));
      pills.forEach((el, i) => {
        const x = 20 + Math.random() * Math.max(0, W - el.offsetWidth - 40);
        const y = floor - el.offsetHeight - 10 - (i % 4) * (el.offsetHeight + 6);
        el.style.transform = `translate(${x}px, ${y}px) rotate(${(Math.random() - 0.5) * 40}deg)`;
        el.style.animationDelay = `${i * 70}ms`;
      });
      return;
    }

    const { Engine, Bodies, Composite, Body, Mouse, MouseConstraint, Runner, Events } = Matter;
    const engine = Engine.create({ gravity: { y: 1.1 } });
    let statics = [];

    const buildStatics = () => {
      Composite.remove(engine.world, statics);
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      const t = 200;
      statics = [
        Bodies.rectangle(-t / 2, H / 2 - 1000, t, H + 4000, { isStatic: true }),
        Bodies.rectangle(W + t / 2, H / 2 - 1000, t, H + 4000, { isStatic: true }),
        Bodies.rectangle(W / 2, H + t / 2, W + t * 2, t, { isStatic: true }),
      ];
      // no colliders on the letters: keywords fall straight through "Portfolio"
      // the tomato is round and solid too, so keywords can land on it
      const tom = hero.querySelector('.hero-tomato .tomato');
      if (tom) {
        const r = tom.getBoundingClientRect();
        const h = hero.getBoundingClientRect();
        statics.push(Bodies.circle(r.left - h.left + r.width / 2, r.top - h.top + r.height / 2, r.width * 0.36, { isStatic: true, friction: 0.5 }));
      }
      Composite.add(engine.world, statics);
    };
    buildStatics();

    // Pills start above the card, staggered, with a little spin
    const W0 = hero.clientWidth;
    const items = pills.map((el, i) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const body = Bodies.rectangle(
        w / 2 + 10 + Math.random() * Math.max(1, W0 - w - 20),
        -h - i * 70 - Math.random() * 120,
        w, h,
        { chamfer: { radius: h / 2 }, restitution: 0.35, friction: 0.35, frictionAir: 0.012, angle: (Math.random() - 0.5) * 1.2 }
      );
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
      return { el, body, w, h };
    });
    Composite.add(engine.world, items.map((it) => it.body));

    const render = () => {
      items.forEach(({ el, body, w, h }) => {
        el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
      });
    };

    if (reduce) {
      for (let i = 0; i < 600; i++) Engine.update(engine, 1000 / 60);
      render();
    } else {
      Events.on(engine, 'afterUpdate', render);
      Runner.run(Runner.create(), engine);
    }

    // Drag & throw with the mouse (desktop only, so touch scrolling still works)
    if (!reduce && matchMedia('(pointer: fine)').matches) {
      const mouse = Mouse.create(hero);
      ['mousewheel', 'DOMMouseScroll', 'wheel'].forEach((ev) => mouse.element.removeEventListener(ev, mouse.mousewheel));
      Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } }));

      // A drag shouldn't count as a click on linked pills
      pills.forEach((el) => {
        let sx = 0, sy = 0;
        el.addEventListener('mousedown', (e) => { sx = e.clientX; sy = e.clientY; });
        el.addEventListener('click', (e) => { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) e.preventDefault(); });
        el.addEventListener('dragstart', (e) => e.preventDefault());
      });
    }

    // Keep the letters' colliders in sync whenever the hero changes size
    // (late-loading fonts, window resize, mobile toolbars…)
    let rt;
    let lastW = hero.clientWidth;
    let lastH = hero.clientHeight;
    const resync = () => {
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      if (Math.abs(W - lastW) < 2 && Math.abs(H - lastH) < 2) return;
      const widthChanged = Math.abs(W - lastW) >= 2;
      lastW = W;
      lastH = H;
      if (widthChanged) fitWord();
      boxes = letterBoxes();
      placeFace(boxes);
      buildStatics();
      if (widthChanged) {
        // new layout: drop the keywords in again
        items.forEach(({ body, w }) => {
          Body.setPosition(body, { x: Math.min(Math.max(body.position.x, w / 2), W - w / 2), y: -100 - Math.random() * 300 });
          Body.setVelocity(body, { x: 0, y: 0 });
        });
      }
      if (reduce) { for (let i = 0; i < 600; i++) Engine.update(engine, 1000 / 60); render(); }
    };
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(resync, 120); }).observe(hero);
    } else {
      window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resync, 200); });
    }
  }
})();
