/* บ่นซูเม่ — 8818x / progressive bits for a lyric-first page. */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const tracks = $$('.track');
  const rows = $$('.tracks__row');
  const lyrics = $$('.lyric');
  const story = $('#story');
  const trackLyrics = new Map(tracks.map((track) => [track, $$('.track__lyrics .lyric', track)]));

  const player = $('#player');
  const playerTitle = $('#playerTitle');
  const playerArtist = $('#playerArtist');
  const playerEyebrow = $('#playerEyebrow');
  const progressFill = $('#progressFill');
  const timeNow = $('#timeNow');
  const timeTotal = $('#timeTotal');
  const prevBtn = $('#prevTrack');
  const nextBtn = $('#nextTrack');
  const playBtn = $('#playToggle');
  const heroPlay = $('#heroPlay');

  const fmt = (seconds) => {
    const s = Math.max(0, Math.round(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  /* ---------- reading durations, estimated from the real lines ---------- */

  const durations = new Map();
  let totalSeconds = 0;

  tracks.forEach((track) => {
    const lines = $$('.track__lyrics .lyric', track);
    let chars = 0;
    lines.forEach((line) => {
      if (line.classList.contains('lyric--note')) return;
      chars += line.textContent.replace(/\s+/g, '').length;
    });
    // ~13 Thai characters per second, plus a small breath per line.
    const seconds = Math.max(20, Math.round(chars / 13 + lines.length * 0.9));
    durations.set(track.id, seconds);
    totalSeconds += seconds;
  });

  rows.forEach((row) => {
    const id = (row.getAttribute('href') || '').replace(/^#/, '');
    const el = row.querySelector('.tracks__dur');
    if (el && durations.has(id)) el.textContent = fmt(durations.get(id));
  });
  if (timeTotal) timeTotal.textContent = fmt(totalSeconds);

  /* ---------- theme toggle ---------- */

  const themeToggle = $('#themeToggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function paintTheme() {
    const isLight = root.dataset.theme === 'light';
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'เปลี่ยนเป็นธีมดำ' : 'เปลี่ยนเป็นธีมขาว');
      themeToggle.title = isLight ? 'เปลี่ยนเป็นธีมดำ' : 'เปลี่ยนเป็นธีมขาว';
    }
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f4f4f1' : '#0a0a0a');
  }

  paintTheme();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* storage blocked: the theme still switches for this page view */
      }
      paintTheme();
    });
  }

  /* ---------- active line, active track, progress ---------- */

  let currentLine = null;
  let currentTrack = null;
  let ticking = false;

  // A line marked in the markup (e.g. "already highlighted") must not linger:
  // the scroll reader owns the single current line.
  lyrics.forEach((line) => line.classList.remove('is-current'));

  function storyBounds() {
    if (!story) return { top: 0, bottom: 0 };
    const r = story.getBoundingClientRect();
    return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
  }

  function updateNav() {
    if (!prevBtn || !nextBtn) return;
    const bounds = storyBounds();
    const pastStory = window.scrollY > bounds.bottom - window.innerHeight * 0.55;
    if (currentTrack) {
      const i = tracks.indexOf(currentTrack);
      prevBtn.disabled = i <= 0;
      nextBtn.disabled = i >= tracks.length - 1;
    } else {
      prevBtn.disabled = !pastStory;
      nextBtn.disabled = pastStory;
    }
  }

  function setCurrentTrack(track) {
    if (track === currentTrack) return;
    currentTrack = track;

    rows.forEach((row) => {
      const id = (row.getAttribute('href') || '').replace(/^#/, '');
      const active = !!track && id === track.id;
      row.classList.toggle('is-active', active);
      if (active) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    });

    if (player) player.classList.toggle('is-active', !!track);
    if (!playerEyebrow || !playerTitle || !playerArtist) return;
    if (track) {
      playerEyebrow.textContent = track.id === 'outro' ? 'Outro' : 'กำลังเล่น';
      playerTitle.textContent = track.dataset.title || '';
      playerArtist.textContent = '8818x';
    } else {
      playerEyebrow.textContent = 'อัลบั้ม';
      playerTitle.textContent = 'บ่นซูเม่';
      playerArtist.textContent = '8818x — The Playground Tapes';
    }
  }

  function update() {
    ticking = false;
    const vh = window.innerHeight;
    const focusY = vh * (window.innerWidth < 720 ? 0.42 : 0.46);

    // The track section crossing the reading line.
    let active = null;
    for (const track of tracks) {
      const r = track.getBoundingClientRect();
      if (r.top <= focusY && r.bottom > focusY) {
        active = track;
        break;
      }
    }

    // Inside a track, only that track's lines compete to be current. At the
    // hero (before any track) the opening lines do; after the story, none.
    const pool = active ? trackLyrics.get(active) || [] : lyrics;
    let best = null;
    let bestDist = Infinity;
    for (const line of pool) {
      const r = line.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      const d = Math.abs((r.top + r.bottom) / 2 - focusY);
      if (d < bestDist) {
        bestDist = d;
        best = line;
      }
    }
    if (best && bestDist > vh * 0.62) best = null;

    if (best !== currentLine) {
      if (currentLine) currentLine.classList.remove('is-current');
      currentLine = best;
      if (currentLine) currentLine.classList.add('is-current');
    }

    setCurrentTrack(active);
    updateNav();

    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - vh);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    if (progressFill) progressFill.style.width = `${(p * 100).toFixed(2)}%`;
    if (timeNow) timeNow.textContent = fmt(p * totalSeconds);
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('load', requestUpdate);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(requestUpdate).catch(() => {});
  }
  requestUpdate();

  /* ---------- auto-scroll (the "play" button) ---------- */

  let playing = false;
  let rafId = 0;

  function syncPlayButtons() {
    const reduced = reduceMotion.matches;
    const pressed = String(playing);
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', pressed);
      playBtn.disabled = reduced;
      playBtn.title = reduced
        ? 'ปิดการเลื่อนอัตโนมัติ (ระบบตั้งค่าลดการเคลื่อนไหว)'
        : playing
          ? 'หยุดเลื่อนอัตโนมัติ'
          : 'เล่นอัตโนมัติ';
    }
    if (heroPlay) {
      heroPlay.setAttribute('aria-pressed', pressed);
      heroPlay.disabled = reduced;
      heroPlay.textContent = playing ? 'หยุด' : 'เล่นอัตโนมัติ';
    }
  }

  function stopPlay() {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(rafId);
    syncPlayButtons();
  }

  function startPlay() {
    if (reduceMotion.matches || !story) return;

    const vh = window.innerHeight;
    const bounds = storyBounds();
    const viewAnchor = vh * 0.46;
    const endY = Math.max(0, bounds.bottom - viewAnchor);
    const startRef = bounds.top - vh * 0.4;
    let y = window.scrollY;

    if (y >= endY - 4 || y < startRef) {
      y = Math.max(0, bounds.top - 24);
      window.scrollTo({ top: y, behavior: 'instant' });
    }

    const span = Math.max(1, endY - startRef);
    const covered = Math.min(1, Math.max(0, (y - startRef) / span));
    const remaining = Math.max(4, endY - y);
    const remainingSeconds = Math.max(6, totalSeconds * (1 - covered));
    const speed = remaining / (remainingSeconds * 1000); // px per ms
    if (!(speed > 0)) return;

    playing = true;
    syncPlayButtons();

    let last = performance.now();
    const step = (now) => {
      if (!playing) return;
      const dt = Math.min(80, now - last);
      last = now;
      y += speed * dt;
      if (y >= endY) {
        window.scrollTo({ top: endY, behavior: 'instant' });
        stopPlay();
        return;
      }
      window.scrollTo({ top: y, behavior: 'instant' });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  function togglePlay() {
    if (playing) stopPlay();
    else startPlay();
  }

  if (playBtn) playBtn.addEventListener('click', togglePlay);
  if (heroPlay) heroPlay.addEventListener('click', togglePlay);

  // Any manual scrolling pauses auto-scroll.
  ['wheel', 'touchstart'].forEach((ev) => {
    window.addEventListener(ev, stopPlay, { passive: true });
  });
  window.addEventListener('keydown', (e) => {
    if (!playing) return;
    if (e.target && e.target.closest && e.target.closest('button, a, input, textarea, select')) return;
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) stopPlay();
  });

  // Jumping around the page also pauses auto-scroll.
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('a[href^="#"]')) stopPlay();
  });

  /* ---------- previous / next ---------- */

  function goToTrack(index) {
    const track = tracks[index];
    if (!track) return;
    stopPlay();
    track.scrollIntoView({
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const i = currentTrack ? tracks.indexOf(currentTrack) - 1 : tracks.length - 1;
      if (i >= 0) goToTrack(i);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const i = currentTrack ? tracks.indexOf(currentTrack) + 1 : 0;
      if (i < tracks.length) goToTrack(i);
    });
  }

  /* ---------- motion preference changes ---------- */

  const onMotionChange = () => {
    if (reduceMotion.matches) stopPlay();
    syncPlayButtons();
    requestUpdate();
  };
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onMotionChange);
  else if (reduceMotion.addListener) reduceMotion.addListener(onMotionChange);

  syncPlayButtons();
  updateNav();
})();
