/* =========================================================
   HISTOIRES MYSTÉRIEUSES — script local (hors-ligne)
   Tous les boutons utilisent la DÉLÉGATION d'événements :
   menu.js (externe) réécrit le <header> via innerHTML, ce qui
   détruirait des écouteurs posés directement sur les boutons.
   ========================================================= */
(function () {
  'use strict';

  var ROOT = (document.body && document.body.getAttribute('data-root')) || '';
  var PAGE = (document.body && document.body.getAttribute('data-page')) || '';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Stockage sûr ---------- */
  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
  }

  /* ---------- Polices (5) ---------- */
  var FONTS = [
    { id: 'calli',   nom: 'Calligraphie',     css: '"Segoe Script", "Lucida Handwriting", "Brush Script MT", "Apple Chancery", cursive' },
    { id: 'serif',   nom: 'Serif ancien',     css: '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif' },
    { id: 'machine', nom: 'Machine à écrire', css: '"Courier New", Courier, "Lucida Console", monospace' },
    { id: 'moderne', nom: 'Moderne',          css: '"Segoe UI", "Trebuchet MS", Tahoma, Arial, sans-serif' },
    { id: 'affiche', nom: 'Affiche',          css: 'Impact, "Arial Black", "Franklin Gothic Medium", sans-serif' }
  ];
  function fontIndex() {
    var id = store('hm-font');
    for (var i = 0; i < FONTS.length; i++) if (FONTS[i].id === id) return i;
    return 0; // calligraphique par défaut
  }
  function applyFont() {
    var f = FONTS[fontIndex()];
    document.documentElement.style.setProperty('--font', f.css);
    document.documentElement.setAttribute('data-font', f.id);
    updateLabels();
  }
  function cycleFont() {
    var i = (fontIndex() + 1) % FONTS.length;
    store('hm-font', FONTS[i].id);
    applyFont();
  }

  /* ---------- Thème clair / sombre ---------- */
  function currentTheme() { return store('hm-theme') === 'light' ? 'light' : 'dark'; }
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme());
    updateLabels();
    if (window.__hmBgRefresh) window.__hmBgRefresh();
  }
  function toggleTheme() {
    store('hm-theme', currentTheme() === 'dark' ? 'light' : 'dark');
    applyTheme();
  }

  function updateLabels() {
    var t = currentTheme();
    document.querySelectorAll('[data-action="theme"]').forEach(function (b) {
      var ico = b.querySelector('.tb-ico'), lab = b.querySelector('.tb-label');
      if (ico) ico.textContent = t === 'dark' ? '☀' : '☾';
      if (lab) lab.textContent = t === 'dark' ? 'Mode clair' : 'Mode sombre';
      b.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
      b.title = t === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre';
    });
    var f = FONTS[fontIndex()];
    document.querySelectorAll('[data-action="font"]').forEach(function (b) {
      var lab = b.querySelector('.tb-label');
      if (lab) lab.textContent = 'Police : ' + f.nom;
      b.title = 'Police actuelle : ' + f.nom + ' — cliquer pour changer (5 polices)';
    });
  }

  // Appliquer tout de suite (évite le flash de thème)
  applyTheme();
  applyFont();

  /* ---------- Lecteur de musique : fenêtre indépendante ---------- */
  function openMusic() {
    var url = ROOT + 'lecteur.html';
    var features = 'width=460,height=720,left=80,top=60,resizable=yes,scrollbars=yes';
    if (PAGE === 'lecteur') { window.focus(); return; }
    var w = null;
    try { w = window.open('', 'lecteurHistoiresMysterieuses', features); } catch (e) { w = null; }
    if (!w) { // popup bloquée → onglet classique
      window.open(url, 'lecteurHistoiresMysterieuses');
      return;
    }
    var fresh = false;
    try { fresh = (w.location.href === 'about:blank'); } catch (e) { fresh = false; }
    // Nouvelle fenêtre (vide) : on charge le lecteur.
    // Fenêtre déjà ouverte : on ne la recharge PAS → la musique continue.
    if (fresh) w.location.href = url;
    try { w.focus(); } catch (e) {}
  }

  /* ---------- Délégation des clics ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var act = el.getAttribute('data-action');
    if (act === 'music') { e.preventDefault(); openMusic(); }
    else if (act === 'font') { e.preventDefault(); cycleFont(); }
    else if (act === 'theme') { e.preventDefault(); toggleTheme(); }
    else if (act === 'home' && PAGE === 'lecteur') {
      // Dans la fenêtre du lecteur : ouvrir l'accueil dans la fenêtre principale
      e.preventDefault();
      try { if (window.opener && !window.opener.closed) { window.opener.location.href = el.href; window.opener.focus(); return; } } catch (x) {}
      window.open(el.href, '_blank');
    }
  });

  // Dans la fenêtre du lecteur, tout autre lien s'ouvre ailleurs (la musique ne s'arrête pas)
  if (PAGE === 'lecteur') {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.hasAttribute('data-action')) return;
      e.preventDefault();
      window.open(a.href, '_blank');
    });
  }

  // Synchronisation entre fenêtres (thème / police changés ailleurs)
  window.addEventListener('storage', function (e) {
    if (e.key === 'hm-theme') applyTheme();
    if (e.key === 'hm-font') applyFont();
  });

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* ---------- Utilitaires ---------- */
  function fmtTime(s) {
    if (!isFinite(s) || s <= 0) return '—';
    s = Math.round(s);
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    var mm = (h ? String(m).padStart(2, '0') : m);
    return (h ? h + ':' : '') + mm + ':' + String(sec).padStart(2, '0');
  }

  /* ---------- Fond animé (canvas) ---------- */
  function initBackground() {
    var c = document.createElement('canvas');
    c.id = 'bg-canvas';
    var v = document.createElement('div');
    v.className = 'bg-vignette';
    document.body.insertBefore(v, document.body.firstChild);
    document.body.insertBefore(c, document.body.firstChild);
    var ctx = c.getContext('2d');
    if (!ctx) return;
    var W, H, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var blobs = [], motes = [], drips = [];
    var pal;
    function palette() {
      var light = currentTheme() === 'light';
      pal = light ? {
        bg1: '#f1e6d4', bg2: '#d9c3a0',
        blob: ['rgba(150,0,25,0.16)', 'rgba(90,40,140,0.12)', 'rgba(120,60,20,0.14)'],
        mote: 'rgba(90,10,20,', drip: 'rgba(140,0,20,0.55)'
      } : {
        bg1: '#0b0309', bg2: '#030104',
        blob: ['rgba(170,0,30,0.20)', 'rgba(110,40,200,0.14)', 'rgba(60,0,20,0.30)'],
        mote: 'rgba(255,70,80,', drip: 'rgba(180,0,25,0.7)'
      };
    }
    palette();
    window.__hmBgRefresh = palette;
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);
    for (var i = 0; i < 6; i++) blobs.push({ x: Math.random(), y: Math.random(), r: 0.25 + Math.random() * 0.3, a: Math.random() * 6.28, s: 0.0006 + Math.random() * 0.001, k: i % 3 });
    var nMotes = Math.min(90, Math.round((W * H) / 16000));
    for (i = 0; i < nMotes; i++) motes.push(newMote(true));
    function newMote(anyY) {
      return { x: Math.random() * W, y: anyY ? Math.random() * H : H + 10, r: 0.6 + Math.random() * 2.2, vy: 0.15 + Math.random() * 0.6, ph: Math.random() * 6.28, o: 0.2 + Math.random() * 0.6 };
    }
    var t = 0;
    function frame() {
      t++;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, pal.bg1); g.addColorStop(1, pal.bg2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // Brouillard mouvant
      for (var i = 0; i < blobs.length; i++) {
        var b = blobs[i]; b.a += b.s * 6;
        var bx = (b.x + Math.sin(b.a) * 0.18) * W, by = (b.y + Math.cos(b.a * 0.8) * 0.14) * H;
        var R = b.r * Math.max(W, H);
        var rg = ctx.createRadialGradient(bx, by, 0, bx, by, R);
        rg.addColorStop(0, pal.blob[b.k]); rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      }
      // Cendres / braises qui montent
      for (i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.y -= m.vy; m.x += Math.sin(t * 0.01 + m.ph) * 0.4;
        if (m.y < -10) motes[i] = m = newMote(false);
        var fl = m.o * (0.6 + 0.4 * Math.sin(t * 0.05 + m.ph));
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.283);
        ctx.fillStyle = pal.mote + fl.toFixed(3) + ')'; ctx.fill();
      }
      // Coulures de sang depuis le haut de l'écran
      if (Math.random() < 0.012 && drips.length < 7) drips.push({ x: Math.random() * W, len: 0, max: 60 + Math.random() * 220, w: 2 + Math.random() * 4, v: 0.4 + Math.random() * 1.2, o: 1 });
      for (i = drips.length - 1; i >= 0; i--) {
        var d = drips[i];
        if (d.len < d.max) d.len += d.v; else d.o -= 0.006;
        if (d.o <= 0) { drips.splice(i, 1); continue; }
        ctx.globalAlpha = d.o;
        ctx.fillStyle = pal.drip;
        ctx.fillRect(d.x - d.w / 2, 0, d.w, d.len);
        ctx.beginPath(); ctx.arc(d.x, d.len, d.w * 1.1, 0, 6.283); ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (!reduceMotion) requestAnimationFrame(frame);
    }
    frame();
  }

  /* ---------- Curseur mystérieux ---------- */
  function initCursor() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches || reduceMotion) return;
    var ring = document.createElement('div'); ring.className = 'cur-ring';
    var dot = document.createElement('div'); dot.className = 'cur-dot';
    document.body.appendChild(ring); document.body.appendChild(dot);
    document.documentElement.classList.add('has-cursor');
    var mx = -100, my = -100, rx = -100, ry = -100, last = 0;
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      var now = Date.now();
      if (now - last > 70) { // goutte de sang dans le sillage
        last = now;
        var d = document.createElement('div'); d.className = 'cur-drop';
        d.style.left = mx + 'px'; d.style.top = my + 'px';
        document.body.appendChild(d);
        setTimeout(function () { d.remove(); }, 1000);
      }
      var hot = e.target.closest && e.target.closest('a,button,[data-action],video,audio,input,.thumb');
      ring.classList.toggle('hover', !!hot);
    }, { passive: true });
    document.addEventListener('mousedown', function () { ring.classList.add('down'); });
    document.addEventListener('mouseup', function () { ring.classList.remove('down'); });
    document.addEventListener('mouseleave', function () { mx = my = -100; });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Apparition au défilement ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Vidéos : chargement paresseux + métadonnées ---------- */
  function initVideoCards() {
    var vids = document.querySelectorAll('video[data-src]');
    function load(v) {
      if (v.getAttribute('src')) return;
      v.preload = 'metadata';
      v.src = v.getAttribute('data-src') + '#t=4';
    }
    vids.forEach(function (v) {
      v.addEventListener('loadedmetadata', function () {
        var card = v.closest('.card, .tile');
        if (!card) return;
        var dim = card.querySelector('[data-dim]'), dur = card.querySelector('[data-dur]');
        if (dim && v.videoWidth) dim.textContent = v.videoWidth + ' × ' + v.videoHeight + ' px';
        if (dur) dur.textContent = fmtTime(v.duration);
        card.setAttribute('data-w', v.videoWidth); card.setAttribute('data-h', v.videoHeight);
        card.setAttribute('data-d', v.duration);
      });
      v.addEventListener('error', function () {
        var card = v.closest('.card');
        var dim = card && card.querySelector('[data-dim]');
        if (dim) dim.textContent = 'indisponible';
      });
      // Aperçu animé au survol
      var holder = v.closest('.thumb, .tile');
      if (holder && !v.hasAttribute('data-noplay')) {
        holder.addEventListener('mouseenter', function () { load(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); });
        holder.addEventListener('mouseleave', function () { v.pause(); });
      }
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { load(en.target); io.unobserve(en.target); } });
      }, { rootMargin: '300px' });
      vids.forEach(function (v) { io.observe(v); });
    } else vids.forEach(load);
  }

  /* ---------- Audio : durées ---------- */
  function initAudioCards() {
    var auds = document.querySelectorAll('.track audio');
    auds.forEach(function (a) {
      a.addEventListener('loadedmetadata', function () {
        var t = a.closest('.track'), d = t && t.querySelector('[data-dur]');
        if (d) d.textContent = fmtTime(a.duration);
      });
      a.addEventListener('play', function () {
        auds.forEach(function (o) { if (o !== a) o.pause(); });
        document.querySelectorAll('.track').forEach(function (t) { t.classList.remove('playing'); });
        a.closest('.track').classList.add('playing');
      });
      a.addEventListener('pause', function () { a.closest('.track').classList.remove('playing'); });
    });
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    if (!items.length) return;
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Visionneuse');
    lb.innerHTML =
      '<button class="lb-btn lb-close" type="button" title="Fermer (Échap)" aria-label="Fermer">✕</button>' +
      '<button class="lb-btn lb-prev" type="button" title="Précédent (←)" aria-label="Précédent">‹</button>' +
      '<button class="lb-btn lb-next" type="button" title="Suivant (→)" aria-label="Suivant">›</button>' +
      '<div class="lb-stage"></div><div class="lb-caption"></div>';
    document.body.appendChild(lb);
    var stage = lb.querySelector('.lb-stage'), cap = lb.querySelector('.lb-caption');
    var idx = -1, lastFocus = null;

    function show(i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      var src = it.getAttribute('data-lightbox'), type = it.getAttribute('data-type') || 'video';
      stage.innerHTML = '';
      var m;
      if (type === 'image') { m = document.createElement('img'); m.alt = it.getAttribute('data-name') || ''; m.src = src; }
      else {
        m = document.createElement('video');
        m.controls = true; m.autoplay = true; m.preload = 'auto'; m.src = src;
        m.addEventListener('loadedmetadata', function () {
          cap.querySelector('.lb-dim').textContent = m.videoWidth + ' × ' + m.videoHeight + ' px · ' + fmtTime(m.duration);
        });
      }
      stage.appendChild(m);
      cap.innerHTML = '<b>' + (it.getAttribute('data-name') || '') + '</b> — ' + (it.getAttribute('data-size') || '') +
        ' · <span class="lb-dim">…</span><br><span style="opacity:.7">' + (idx + 1) + ' / ' + items.length +
        ' — Échap pour fermer, ← → pour naviguer</span>';
    }
    function open(i) {
      lastFocus = document.activeElement;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      show(i);
      lb.querySelector('.lb-close').focus();
      try { history.replaceState(null, '', '#v=' + items[idx].getAttribute('data-n')); } catch (e) {}
    }
    function close() {
      var v = stage.querySelector('video');
      if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
      stage.innerHTML = '';
      lb.classList.remove('open');
      document.body.style.overflow = '';
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    items.forEach(function (it, i) {
      it.addEventListener('click', function (e) { e.preventDefault(); open(i); });
    });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stage) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'ArrowLeft') show(idx - 1);
    });
    window.__hmLightbox = { open: open, close: close };
    // Ouverture directe via #v=N (liens depuis l'accueil)
    var mh = /#v=(\d+)/.exec(location.hash);
    if (mh) {
      for (var k = 0; k < items.length; k++) if (items[k].getAttribute('data-n') === mh[1]) { open(k); break; }
    }
  }

  /* ---------- Accueil : histoires au hasard ---------- */
  function initRandom() {
    var box = document.getElementById('random-grid');
    var dataEl = document.getElementById('all-videos');
    if (!box || !dataEl) return;
    var all;
    try { all = JSON.parse(dataEl.textContent); } catch (e) { return; }
    var picks = all.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 4);
    box.innerHTML = picks.map(function (v) {
      return '<article class="card reveal">' +
        '<a class="thumb" href="' + v.page + '#v=' + v.n + '" title="Voir ' + v.name + '">' +
        '<video muted playsinline preload="none" data-src="' + v.url + '"></video>' +
        '<span class="play">▶</span><span class="num">n°' + v.n + '</span></a>' +
        '<div class="meta"><div class="fname">' + v.name + '</div>' +
        '<dl><dt>Taille</dt><dd>' + v.size + '</dd><dt>Dimensions</dt><dd data-dim>…</dd><dt>Durée</dt><dd data-dur>…</dd></dl></div></article>';
    }).join('');
  }

  /* ---------- Lecteur (fenêtre dédiée) ---------- */
  function initPlayer() {
    var root = document.getElementById('player');
    if (!root) return;
    var tracks;
    try { tracks = JSON.parse(document.getElementById('tracks').textContent); } catch (e) { return; }
    var audio = new Audio();
    audio.preload = 'metadata';
    var i = parseInt(store('hm-track') || '0', 10); if (!(i >= 0 && i < tracks.length)) i = 0;
    var shuffle = store('hm-shuffle') === '1', repeat = store('hm-repeat') === '1';
    var vol = parseFloat(store('hm-vol')); audio.volume = isFinite(vol) ? vol : 0.8;
    var $ = function (s) { return root.querySelector(s); };
    var list = $('.playlist');
    list.innerHTML = tracks.map(function (t, k) {
      return '<li data-k="' + k + '"><button type="button">' + (k + 1) + '. ' + t.name + ' <span class="muted">— ' + t.size + '</span></button></li>';
    }).join('');
    function load(k, play) {
      i = (k + tracks.length) % tracks.length;
      audio.src = tracks[i].url;
      store('hm-track', String(i));
      $('.now').textContent = tracks[i].name;
      list.querySelectorAll('li').forEach(function (li) { li.classList.toggle('active', +li.getAttribute('data-k') === i); });
      document.title = '♫ ' + tracks[i].name + ' — Lecteur';
      if (play) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function next() {
      if (shuffle && tracks.length > 1) { var n; do { n = Math.floor(Math.random() * tracks.length); } while (n === i); load(n, true); }
      else load(i + 1, true);
    }
    $('[data-p="play"]').addEventListener('click', function () {
      if (audio.paused) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); } else audio.pause();
    });
    $('[data-p="prev"]').addEventListener('click', function () { if (audio.currentTime > 3) audio.currentTime = 0; else load(i - 1, true); });
    $('[data-p="next"]').addEventListener('click', next);
    var bS = $('[data-p="shuffle"]'), bR = $('[data-p="repeat"]');
    function syncToggles() { bS.classList.toggle('on', shuffle); bR.classList.toggle('on', repeat); bS.setAttribute('aria-pressed', shuffle); bR.setAttribute('aria-pressed', repeat); }
    bS.addEventListener('click', function () { shuffle = !shuffle; store('hm-shuffle', shuffle ? '1' : '0'); syncToggles(); });
    bR.addEventListener('click', function () { repeat = !repeat; store('hm-repeat', repeat ? '1' : '0'); syncToggles(); });
    syncToggles();
    list.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) load(+li.getAttribute('data-k'), true); });
    var seek = $('.seek'), volR = $('.vol'), cur = $('.cur'), dur = $('.dur');
    volR.value = audio.volume;
    volR.addEventListener('input', function () { audio.volume = +volR.value; store('hm-vol', volR.value); });
    seek.addEventListener('input', function () { if (isFinite(audio.duration)) audio.currentTime = seek.value / 1000 * audio.duration; });
    audio.addEventListener('timeupdate', function () {
      cur.textContent = fmtTime(audio.currentTime) === '—' ? '0:00' : fmtTime(audio.currentTime);
      if (isFinite(audio.duration)) seek.value = Math.round(audio.currentTime / audio.duration * 1000);
    });
    audio.addEventListener('loadedmetadata', function () { dur.textContent = fmtTime(audio.duration); });
    audio.addEventListener('play', function () { root.classList.add('is-playing'); $('[data-p="play"]').textContent = '❚❚'; });
    audio.addEventListener('pause', function () { root.classList.remove('is-playing'); $('[data-p="play"]').textContent = '▶'; });
    audio.addEventListener('ended', function () { if (repeat) { audio.currentTime = 0; audio.play(); } else next(); });
    audio.addEventListener('error', function () { $('.now').textContent = 'Fichier introuvable : ' + tracks[i].name; });
    load(i, false); // pas de lecture automatique
    window.__hmPlayer = audio;
  }

  ready(function () {
    updateLabels(); // après l'injection de menu.js
    initBackground();
    initCursor();
    initRandom();
    initVideoCards();
    initAudioCards();
    initLightbox();
    initPlayer();
    initReveal();
  });
  window.addEventListener('load', updateLabels);
})();
