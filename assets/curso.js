(() => {
  'use strict';

  const { lessons, agenda } = window.CURSO;
  const app = document.getElementById('app');

  const svg = {
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    left: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    flask: '<path d="M9 3h6m-5 0v7l-5 8c-.8 1.3.1 3 1.7 3h10.6c1.6 0 2.5-1.7 1.7-3l-5-8V3M8 15h8"/>',
    external: '<path d="M13 4h7v7m0-7-8 8m6 2v6H4V6h6"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.8"/>',
    play: '<polygon points="6,4 20,12 6,20" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="M12 8v4m0 4h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    mapPin: '<path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    spark: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4m-2.6-6.4-2.8 2.8m-7.2 7.2-2.8 2.8m0-12.8 2.8 2.8m7.2 7.2 2.8 2.8"/>'
  };

  const tabNames = [
    ['guia', 'Guía paso a paso'],
    ['prompt', 'Prompts'],
    ['recursos', 'Recursos'],
    ['laboratorio', 'Laboratorio']
  ];

  const kit = 'materiales/materiales-taller-zaragoza.zip';
  const pb = 'descargas/Playbook-IA-Inspeccion-Medica.pdf';
  const presentationVideo = 'assets/presentacion-del-taller.mp4';

  const picAlt = {
    hero: 'Dos profesionales de inspección médica planifican el trabajo con vistas a Zaragoza.',
    research: 'Revisión de documentación clínica y normativa en una mesa de trabajo.',
    notebook: 'Documentación normativa y cuaderno de contraste de fuentes.',
    agent: 'Profesional de inspección médica accediendo a un centro sanitario ficticio.',
    coding: 'Comprobación de una cronología de expedientes en un portátil.',
    imagen: 'Revisión de una infografía informativa en la recepción de un centro sanitario.'
  };

  const toolShort = {
    research: 'Gemini Deep Research',
    notebook: 'NotebookLM',
    agent: 'ChatGPT / Claude',
    coding: 'HTML local',
    imagen: 'Generación de imagen'
  };

  const PREVIEW_EXTS = new Set(['TXT', 'MD', 'JSON', 'CSV']);

  const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const icon = name =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg[name] || ''}</svg>`;

  const image = (name, alt = '', attributes = '') =>
    `<img src="assets/${e(name)}.webp" alt="${e(alt)}" ${attributes}>`;

  const href = (l, t = 'guia') => `#dinamica/${l.id}/${t}`;

  const btn = (label, url, cls = '', attribute = '', i = 'arrow') =>
    `<a class="btn ${cls}" href="${e(url)}" ${attribute}>${i ? icon(i) : ''}<span>${e(label)}</span></a>`;

  const downloads = () =>
    btn('Descargar materiales (ZIP)', kit, '', 'download', 'download') +
    btn('Descargar playbook (PDF)', pb, 'outline', 'download', 'file');

  const getDurationLabel = idx => {
    const row = agenda.find(([, title]) => title === idx);
    return row ? row[2] : '25 min';
  };

  const getDurationMinutes = idx => {
    const match = getDurationLabel(idx).match(/(\d+)/);
    return match ? Number(match[1]) : 25;
  };

  const isPreviewable = kind => PREVIEW_EXTS.has(String(kind || '').toUpperCase());

  // =========================================================================
  // Persistent State (backward compatible with original localStorage schema)
  // =========================================================================
  const saveKey = 'zaragoza-inspeccion-medica-nov-2026';
  let done = new Set();
  let last = null;
  let stepsDone = {};
  const copiedUrls = new Set();
  const fileCache = new Map();

  try {
    const v = JSON.parse(localStorage.getItem(saveKey));
    if (Array.isArray(v?.done)) {
      done = new Set(v.done.filter(id => lessons.some(l => l.id === id)));
    }
    if (lessons.some(l => l.id === v?.last)) {
      last = v.last;
    }
    if (v?.steps && typeof v.steps === 'object') {
      for (const l of lessons) {
        if (Array.isArray(v.steps[l.id])) {
          stepsDone[l.id] = v.steps[l.id].filter(n => Number.isInteger(n) && n >= 0 && n < l.steps.length);
        }
      }
    }
  } catch (_) {}

  const persist = () => {
    try {
      localStorage.setItem(saveKey, JSON.stringify({
        done: [...done],
        last,
        steps: stepsDone
      }));
    } catch (_) {}
  };

  const getCheckedSteps = id => new Set(stepsDone[id] || []);

  // =========================================================================
  // Toast Notifications & Clipboard Helpers
  // =========================================================================
  let toastTimer;
  const toast = m => {
    const n = document.getElementById('notice');
    n.textContent = m;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { n.textContent = ''; }, 2800);
  };

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch (_) {
      const t = document.createElement('textarea');
      t.value = value;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      finally { t.remove(); }
      if (!ok) {
        toast('No se pudo copiar automáticamente. Seleccione el texto manualmente.');
        return false;
      }
      return true;
    }
  }

  function flashCopiedButton(button, doneLabel = 'Copiado') {
    if (!button) return;
    if (!button.dataset.origHtml) {
      button.dataset.origHtml = button.innerHTML;
    }
    clearTimeout(button._copyTimer);
    button.classList.add('is-copied');
    button.innerHTML = `${icon('check')}<span>${e(doneLabel)}</span>`;
    button._copyTimer = setTimeout(() => {
      button.classList.remove('is-copied');
      if (button.dataset.origHtml) {
        button.innerHTML = button.dataset.origHtml;
      }
    }, 2200);
  }

  async function fetchLocalFile(url) {
    if (fileCache.has(url)) return fileCache.get(url);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    fileCache.set(url, text);
    return text;
  }

  // =========================================================================
  // Built-in Live Exercise Timer
  // =========================================================================
  const timerState = {
    lessonId: null,
    totalSeconds: 0,
    remaining: 0,
    running: false,
    interval: null
  };

  function formatTimer(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimerInterval() {
    if (timerState.interval) {
      clearInterval(timerState.interval);
      timerState.interval = null;
    }
    timerState.running = false;
  }

  function syncTimerForLesson(lesson) {
    const idx = lessons.indexOf(lesson);
    if (timerState.lessonId !== lesson.id) {
      stopTimerInterval();
      timerState.lessonId = lesson.id;
      timerState.totalSeconds = getDurationMinutes(idx) * 60;
      timerState.remaining = timerState.totalSeconds;
    }
  }

  function updateTimerDOM() {
    const widget = app.querySelector('[data-timer-widget]');
    if (!widget) return;
    const disp = widget.querySelector('[data-timer-display]');
    const toggleBtn = widget.querySelector('[data-timer-toggle]');
    if (disp) disp.textContent = formatTimer(timerState.remaining);
    widget.classList.toggle('is-running', timerState.running);
    widget.classList.toggle('is-finished', timerState.remaining === 0);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', timerState.running ? 'Pausar temporizador' : 'Iniciar temporizador');
      toggleBtn.setAttribute('title', timerState.running ? 'Pausar' : 'Iniciar');
      toggleBtn.innerHTML = icon(timerState.running ? 'pause' : 'play');
    }
  }

  function toggleTimer() {
    if (timerState.running) {
      stopTimerInterval();
      updateTimerDOM();
      return;
    }
    if (timerState.remaining <= 0) {
      timerState.remaining = timerState.totalSeconds;
    }
    timerState.running = true;
    updateTimerDOM();
    timerState.interval = setInterval(() => {
      timerState.remaining = Math.max(0, timerState.remaining - 1);
      updateTimerDOM();
      if (timerState.remaining === 0) {
        stopTimerInterval();
        updateTimerDOM();
        toast('Tiempo de la dinámica completado');
      }
    }, 1000);
  }

  function resetTimer() {
    stopTimerInterval();
    timerState.remaining = timerState.totalSeconds;
    updateTimerDOM();
  }

  // =========================================================================
  // Calendar (.ics) Export for Agenda
  // =========================================================================
  function downloadCalendarEvent() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Inspeccion Medica Aragon//Taller IA Zaragoza 2026//ES',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:ia-inspeccion-medica-aragon-20261130@zaragoza',
      'DTSTAMP:20261101T090000Z',
      'DTSTART:20261130T133000Z',
      'DTEND:20261130T180000Z',
      'SUMMARY:Taller: IA aplicada a la inspección médica (Aragón)',
      'DESCRIPTION:Formación práctica para inspectores médicos de Aragón. Taller práctico de IA: 16:00-19:00. Traiga su portátil.\\nWeb: https://nestorguerra.github.io/ia-inspeccion-medica-aragon/',
      'LOCATION:Hotel INNSiDE Zaragoza\\, Av. César Augusto\\, 13\\, 50004 Zaragoza',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'taller-ia-inspeccion-medica-zaragoza.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Evento de calendario descargado (.ics)');
  }

  // =========================================================================
  // Resource Row Renderer
  // =========================================================================
  function renderResourceList(items, { copy = false } = {}) {
    return `<ul class="resource-list">${items.map(([label, url, kind]) => {
      const ext = url.startsWith('https://');
      const upperKind = String(kind || '').toUpperCase();
      const preview = !ext && isPreviewable(upperKind);
      const isHtmlOrPdf = !ext && (upperKind === 'HTML' || upperKind === 'PDF');
      const alreadyCopied = copy && copiedUrls.has(url);

      return `<li class="resource-row">
        <div class="resource-main">
          <span class="file-badge" data-ext="${e(upperKind)}">${e(kind)}</span>
          <div class="resource-link-title">
            <a href="${e(url)}" ${ext || isHtmlOrPdf ? 'target="_blank" rel="noopener noreferrer"' : 'download'}>${e(label)}</a>
            ${alreadyCopied ? `<span class="url-copied-pill">${icon('check')} Copiada en esta sesión</span>` : ''}
          </div>
        </div>
        <div class="resource-btns">
          ${preview ? `<button type="button" class="btn soft xs" data-preview-url="${e(url)}" data-preview-title="${e(label)}" data-preview-kind="${e(upperKind)}">${icon('eye')}<span>Ver y copiar</span></button>` : ''}
          ${!ext ? `<a class="btn outline xs" href="${e(url)}" download aria-label="Descargar ${e(label)}" title="Descargar">${icon('download')}<span>${preview ? '' : 'Descargar'}</span></a>` : ''}
          ${ext && !copy ? `<a class="btn outline xs" href="${e(url)}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>Abrir</span></a>` : ''}
          ${copy ? `<button type="button" class="btn ${alreadyCopied ? 'success-state' : 'outline'} xs" data-copy-url="${e(url)}">${icon(alreadyCopied ? 'check' : 'copy')}<span>${alreadyCopied ? 'Copiada' : 'Copiar URL'}</span></button>` : ''}
        </div>
      </li>`;
    }).join('')}</ul>`;
  }

  // =========================================================================
  // Views: Home, Program, Materials, Lesson
  // =========================================================================
  function home() {
    const startLesson = lessons.find(l => l.id === last) || lessons[0];
    const allDone = done.size === lessons.length;
    const primaryLabel = allDone
      ? 'Revisar dinámicas'
      : last
        ? `Continuar: ${startLesson.short}`
        : 'Empezar el curso';

    return `<div class="wrap home">
      <section class="hero">
        <div class="hero-copy">
          <div class="hero-kicker">Zaragoza · Lunes 30 de noviembre de 2026</div>
          <h1>IA aplicada a la <span>inspección médica</span></h1>
          <p class="hero-lead">Cinco prácticas para investigar, contrastar y preparar el trabajo con IA, sin delegar el criterio profesional.</p>
          <div class="hero-meta-row">
            <span>${icon('clock')} Taller práctico · 16:00–19:00</span>
            <span>${icon('mapPin')} Hotel INNSiDE Zaragoza</span>
          </div>
          <div class="hero-actions">
            ${btn(primaryLabel, href(startLesson), 'lime', '', 'arrow')}
            ${btn('Ver programa', '#agenda', 'ghost-dark', '', 'calendar')}
          </div>
        </div>

        <div class="hero-media" data-hero-media>
          <div class="hero-poster-wrap">
            <img class="hero-poster-img" src="assets/hero.webp" alt="${e(picAlt.hero)}" width="1280" height="720">
            <div class="hero-poster-scrim" aria-hidden="true"></div>
            <button type="button" class="video-play-btn" data-play-intro aria-label="Reproducir el vídeo de presentación del taller">
              <span class="video-play-bar">
                <span class="play-circle">${icon('play')}</span>
                <span class="play-copy">
                  <strong>Ver vídeo de presentación</strong>
                  <span>Bienvenida e introducción al taller</span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      <div class="overview-bar">
        <div class="overview-facts">
          <span>${icon('spark')} 5 dinámicas guiadas</span>
          <span>${icon('clock')} 3 horas de práctica</span>
          <span>${icon('users')} Trabajo por parejas</span>
          <span>${icon('laptop')} Traiga su portátil</span>
        </div>
        <div class="sponsors">
          <span>Con el patrocinio de</span>
          <span class="sponsors-logo-wrap">
            <img src="assets/patrocinio.png" alt="Daiichi Sankyo y Novo Nordisk">
          </span>
        </div>
      </div>

      ${allDone ? `<div class="complete-banner" role="status">
        <div>
          <strong>¡Has completado las 5 dinámicas del taller!</strong>
          <p>Todos los prompts, referencias oficiales y laboratorios locales siguen disponibles para consulta y descarga.</p>
        </div>
        <a class="btn small complete-done" href="#materiales">${icon('download')}<span>Ir a materiales</span></a>
      </div>` : ''}

      <div class="section-head">
        <div>
          <h2>Contenido del curso</h2>
          <p>Seleccione una dinámica para abrir su guía interactiva, prompts listos para copiar y recursos.</p>
        </div>
        <div class="safety-chip">${icon('shield')}<span>Casos 100% ficticios · Sin datos reales</span></div>
      </div>

      <div class="module-grid">
        ${lessons.map((l, i) => {
          const isDone = done.has(l.id);
          const checkedCount = getCheckedSteps(l.id).size;
          const totalSteps = l.steps.length;
          const isWide = i >= 3;
          const statusText = isDone
            ? 'Completada'
            : checkedCount > 0
              ? `${checkedCount} de ${totalSteps} pasos`
              : `${totalSteps} pasos · ${l.prompts.length} ${l.prompts.length === 1 ? 'prompt' : 'prompts'}`;

          return `<a class="module-card ${isWide ? 'is-wide' : ''} ${isDone ? 'is-done' : ''}" href="${href(l)}">
            <div class="module-card-media">
              ${image(l.id, picAlt[l.id], 'loading="lazy"')}
              <span class="module-badge-overlay">0${i + 1} · ${e(getDurationLabel(i))}</span>
              ${isDone ? `<span class="module-done-badge">${icon('check')} Completada</span>` : ''}
            </div>
            <div class="module-card-body">
              <div class="module-meta-line">
                <span class="when">${e(l.times)}</span>
                <span class="tool-tag">${e(toolShort[l.id] || 'Práctica')}</span>
              </div>
              <h3>${e(l.short)}</h3>
              <p class="module-summary">${e(l.title)}</p>
              <p class="module-desc">${e(l.desc)}</p>
              <div class="card-foot">
                <span class="card-step-status ${isDone ? 'is-done' : ''}">${e(statusText)}</span>
                <span class="card-cta">${isDone ? 'Repasar' : checkedCount > 0 ? 'Continuar' : 'Abrir'} ${icon('arrow')}</span>
              </div>
            </div>
          </a>`;
        }).join('')}
      </div>

      <section class="offline-strip">
        <div>
          <h2>Todo el taller, también sin conexión</h2>
          <p>Descargue el playbook y el paquete ZIP antes de la jornada. Las herramientas en línea se utilizan únicamente si están autorizadas por su organización.</p>
        </div>
        <div class="head-actions">
          ${downloads()}
        </div>
      </section>
    </div>`;
  }

  function program() {
    const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Hotel+INNSiDE+Zaragoza+Av+Cesar+Augusto+13+Zaragoza';
    return `<section class="wrap page">
      <div class="page-hero-bar">
        <div>
          <h1 class="page-title">Programa de la jornada</h1>
          <p class="page-lead">Inteligencia artificial aplicada al entorno sanitario y al paciente con riesgo cardiovascular.</p>
        </div>
      </div>

      <div class="event-info-card">
        ${image('hero', picAlt.hero)}
        <div class="event-info-details">
          <h2>Formación para inspectores médicos de Aragón</h2>
          <div class="event-meta-list">
            <span>${icon('calendar')} Lunes 30 de noviembre de 2026</span>
            <span>${icon('clock')} 14:30–19:00 (Taller práctico: 16:00–19:00)</span>
            <span>${icon('mapPin')} Hotel INNSiDE Zaragoza · Av. César Augusto, 13</span>
            <span>${icon('laptop')} Traiga su portátil</span>
          </div>
        </div>
        <div class="event-info-actions">
          <button type="button" class="btn small" data-download-ics>${icon('calendar')}<span>Añadir al calendario</span></button>
          <a class="btn outline small" href="${e(mapUrl)}" target="_blank" rel="noopener noreferrer">${icon('mapPin')}<span>Ver ubicación</span></a>
        </div>
      </div>

      <ol class="timeline">
        ${agenda.map(([t, title, duration]) => {
          if (Number.isInteger(title)) {
            const l = lessons[title];
            const isDone = done.has(l.id);
            return `<li class="timeline-item">
              <div class="timeline-time">${e(t)}<small>${e(duration)}</small></div>
              <a class="timeline-card is-lesson ${isDone ? 'is-done' : ''}" href="${href(l)}">
                <div class="timeline-lesson-left">
                  <img class="timeline-thumb" src="assets/${e(l.id)}.webp" alt="" loading="lazy">
                  <div class="timeline-copy">
                    <span class="timeline-kicker">Dinámica 0${title + 1} · ${e(toolShort[l.id] || '')}</span>
                    <strong>${e(l.short)} — ${e(l.title)}</strong>
                    <p>${e(l.desc)}</p>
                  </div>
                </div>
                <div class="timeline-right">
                  <span class="timeline-pill">${isDone ? `${icon('check')} Completada` : `Abrir ${icon('arrow')}`}</span>
                </div>
              </a>
            </li>`;
          }

          const isBreak = /pausa|cóctel/i.test(String(title));
          return `<li class="timeline-item">
            <div class="timeline-time">${e(t)}<small>${e(duration)}</small></div>
            <div class="timeline-card ${isBreak ? 'is-break' : ''}">
              <div class="timeline-copy">
                <strong>${e(title)}</strong>
              </div>
              <span class="when">${e(duration)}</span>
            </div>
          </li>`;
        }).join('')}
      </ol>
    </section>`;
  }

  // Materials filter state
  let matFilter = 'all';
  let matQuery = '';

  const generalFiles = [
    ['Programa de la jornada en texto', 'materiales/programa-taller.txt', 'TXT'],
    ['Instrucciones de uso del ZIP', 'materiales/empieza-aqui.txt', 'TXT']
  ];

  function renderMaterialsGrid() {
    const q = matQuery.trim().toLowerCase();
    const groups = [
      ...lessons.map((l, i) => ({
        id: l.id,
        eyebrow: `Dinámica 0${i + 1}`,
        title: l.short,
        note: l.title,
        link: href(l, 'recursos'),
        linkLabel: `Ver herramientas y referencias de la dinámica ${i + 1}`,
        files: l.files
      })),
      {
        id: 'general',
        eyebrow: 'Generales',
        title: 'Antes de empezar',
        note: 'Los expedientes, correos y agendas son ficticios. No suba datos reales ni use sus cuentas de trabajo para probar los conectores.',
        link: null,
        files: generalFiles
      }
    ];

    const filtered = groups
      .filter(g => matFilter === 'all' || g.id === matFilter)
      .map(g => ({
        ...g,
        files: q
          ? g.files.filter(([label, url, kind]) =>
              label.toLowerCase().includes(q) ||
              kind.toLowerCase().includes(q) ||
              url.toLowerCase().includes(q) ||
              g.title.toLowerCase().includes(q)
            )
          : g.files
      }))
      .filter(g => g.files.length > 0);

    if (!filtered.length) {
      return `<div class="empty-state">
        <strong>No hay archivos que coincidan con «${e(matQuery)}»</strong>
        <p>Pruebe con otro término (por ejemplo, PDF, BOE, caso, JSON o prompt) o limpie el filtro.</p>
      </div>`;
    }

    return `<div class="materials-grid ${filtered.length === 1 ? 'is-single' : ''}">
      ${filtered.map(g => `<section class="panel">
        <span class="panel-eyebrow">${e(g.eyebrow)}</span>
        <div class="panel-head">
          <h2>${e(g.title)}</h2>
          <span class="prompt-stats">${g.files.length} ${g.files.length === 1 ? 'archivo' : 'archivos'}</span>
        </div>
        ${g.note ? `<p class="source-note">${e(g.note)}</p>` : ''}
        ${renderResourceList(g.files)}
        ${g.link ? `<div class="panel-foot-link"><a class="text-link" href="${e(g.link)}">${e(g.linkLabel)} ${icon('arrow')}</a></div>` : ''}
      </section>`).join('')}
    </div>`;
  }

  function materials() {
    const filterButtons = [
      ['all', 'Todos'],
      ...lessons.map((l, i) => [l.id, `0${i + 1} ${l.short}`]),
      ['general', 'Generales']
    ];

    return `<section class="wrap page">
      <div class="page-hero-bar">
        <div>
          <h1 class="page-title">Materiales del taller</h1>
          <p class="page-lead">Previsualice y copie cualquier archivo de texto al instante, o descargue el ZIP para trabajar sin conexión.</p>
        </div>
        <div class="head-actions">${downloads()}</div>
      </div>

      <div class="materials-toolbar">
        <div class="filter-pills" role="group" aria-label="Filtrar materiales por dinámica">
          ${filterButtons.map(([id, label]) =>
            `<button type="button" class="filter-pill" data-mat-filter="${e(id)}" aria-pressed="${matFilter === id}">${e(label)}</button>`
          ).join('')}
        </div>
        <div class="materials-search">
          ${icon('search')}
          <input type="search" id="materials-search-input" value="${e(matQuery)}" placeholder="Filtrar archivos (PDF, caso, JSON...)" aria-label="Filtrar archivos por nombre o formato">
        </div>
      </div>

      <div id="materials-grid-host">${renderMaterialsGrid()}</div>
    </section>`;
  }

  function sidebar(l) {
    const rail = `<ul class="rail-list">${lessons.map((x, i) => {
      const isDone = done.has(x.id);
      const checked = getCheckedSteps(x.id).size;
      const sub = isDone ? 'Completada' : checked > 0 ? `${checked}/${x.steps.length} pasos` : x.times;
      return `<li><a class="${isDone ? 'is-done' : ''}" ${x.id === l.id ? 'aria-current="page"' : ''} href="${href(x)}">
        <span class="rail-num">0${i + 1}</span>
        <span class="rail-info">
          <span class="rail-title">${e(x.short)}</span>
          <span class="rail-sub">${e(sub)}</span>
        </span>
        <span class="rail-check">${isDone ? icon('check') : ''}</span>
      </a></li>`;
    }).join('')}</ul>`;

    return `<aside class="course-outline" aria-label="Índice de dinámicas">
      <div class="outline-card">
        <div class="outline-head">
          <h2>Contenido del curso</h2>
          <p>Cinco dinámicas prácticas</p>
        </div>
        ${rail}
      </div>
      <div class="rail-safety">
        <strong>${icon('shield')} Regla de seguridad</strong>
        Use únicamente los archivos simulados. No introduzca datos clínicos reales ni cuentas corporativas.
      </div>
    </aside>
    <details class="outline-mobile">
      <summary><span>Cambiar de dinámica (${lessons.indexOf(l) + 1} de 5)</span> ${icon('down')}</summary>
      ${rail}
    </details>`;
  }

  function renderLessonTabContent(l, t) {
    const primaryTool = l.tools?.[0];
    const previewFiles = l.files.filter(([, , kind]) => isPreviewable(kind));
    const primarySimFile = previewFiles[0];

    if (t === 'prompt') {
      const hasCaseMerge = l.id === 'research' && l.files.some(([, u]) => u.endsWith('caso-simulado.txt'));
      if (hasCaseMerge) fetchLocalFile('materiales/01-investigacion/caso-simulado.txt').catch(() => {});

      return `<div class="prompts-intro">
        <div>
          <h2>Prompts listos para copiar</h2>
          <p class="source-note">Use siempre los archivos de simulación de esta dinámica, nunca datos reales.</p>
        </div>
        ${primaryTool ? `<a class="btn soft small" href="${e(primaryTool[1])}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>Abrir ${e(primaryTool[0])}</span></a>` : ''}
      </div>

      ${previewFiles.length ? `<div class="sim-chips-bar">
        <span class="sim-chips-label">Entradas de simulación rápidas:</span>
        ${previewFiles.slice(0, 4).map(([label, url, kind]) =>
          `<button type="button" class="sim-chip" data-preview-url="${e(url)}" data-preview-title="${e(label)}" data-preview-kind="${e(kind)}">${icon('eye')}<span>${e(label)}</span></button>`
        ).join('')}
      </div>` : ''}

      <div class="prompt-list">
        ${l.prompts.map(([label, p], idx) => {
          const clean = p.trim();
          const words = clean.split(/\s+/).length;
          return `<section class="prompt-item">
            <div class="prompt-head">
              <div class="prompt-title-wrap">
                <h3>${e(label)}</h3>
                <span class="prompt-stats">${words} palabras</span>
              </div>
              <div class="prompt-actions">
                ${hasCaseMerge && idx === 0 ? `<button type="button" class="btn soft small" data-copy-prompt-with-case="${idx}">${icon('copy')}<span>Copiar prompt + caso</span></button>` : ''}
                <button type="button" class="btn small" data-copy-prompt="${idx}">${icon('copy')}<span>Copiar prompt</span></button>
              </div>
            </div>
            <pre class="prompt-body">${e(clean)}</pre>
            ${primaryTool ? `<div class="prompt-foot">
              <span>Valide cada salida con las fuentes oficiales antes de usarla.</span>
              <a class="text-link" href="${e(primaryTool[1])}" target="_blank" rel="noopener noreferrer">Pegar en ${e(primaryTool[0])} ${icon('external')}</a>
            </div>` : ''}
          </section>`;
        }).join('')}
      </div>`;
    }

    if (t === 'recursos') {
      const copiedCount = l.copyrefs ? l.refs.filter(([, u]) => copiedUrls.has(u)).length : 0;
      return `<div class="resource-zone">
        <section class="panel">
          <div class="panel-head">
            <h2>Archivos de la práctica</h2>
            <span class="prompt-stats">${l.files.length} archivos</span>
          </div>
          <p class="source-note">Los archivos de texto y datos se pueden previsualizar y copiar sin salir de esta página.</p>
          ${renderResourceList(l.files)}
        </section>

        <section class="panel">
          <div class="panel-head">
            <h2>Herramientas autorizadas</h2>
          </div>
          ${renderResourceList(l.tools)}

          <h3>Referencias y fuentes oficiales</h3>
          ${l.copyrefs ? `<p class="source-note">Añada cada URL en NotebookLM como fuente independiente. Si alguna página falla, use el PDF original descargado o el extracto docente de respaldo.</p>
          <div class="copy-all-row">
            <span>${copiedCount} de ${l.refs.length} URLs copiadas en esta sesión</span>
            <button type="button" class="btn small" data-copy-all-refs>${icon('copy')}<span>Copiar todas las URLs</span></button>
          </div>` : ''}
          ${renderResourceList(l.refs, { copy: Boolean(l.copyrefs) })}
        </section>
      </div>`;
    }

    if (t === 'laboratorio' && l.lab) {
      const [title, desc, label, url] = l.lab;
      const isHtmlLab = url.endsWith('.html');
      const isMdLab = url.endsWith('.md');

      return `<section class="lab-card">
        <div class="lab-card-head">
          <div>
            <h2>${e(title)}</h2>
            <p>${e(desc)}</p>
          </div>
        </div>
        <div class="lab-actions">
          ${isHtmlLab
            ? `${btn(label + ' en pestaña nueva', url, '', 'target="_blank" rel="noopener noreferrer"', 'external')}
               ${btn('Descargar HTML local', url, 'outline', 'download', 'download')}`
            : isMdLab
              ? `<button type="button" class="btn" data-preview-url="${e(url)}" data-preview-title="${e(title)}" data-preview-kind="MD">${icon('eye')}<span>Leer guía aquí</span></button>
                 ${btn('Descargar guía (MD)', url, 'outline', 'download', 'download')}`
              : btn(label, url, '', 'target="_blank" rel="noopener noreferrer"', 'flask')
          }
        </div>
        ${isHtmlLab ? `<div class="lab-frame-wrap">
          <div class="lab-frame-bar">
            <span>Vista interactiva integrada · ${e(url.split('/').pop())}</span>
            <a class="text-link" href="${e(url)}" target="_blank" rel="noopener noreferrer">Pantalla completa ${icon('external')}</a>
          </div>
          <iframe class="lab-iframe" src="${e(url)}" title="${e(title)}" loading="lazy"></iframe>
        </div>` : ''}
      </section>`;
    }

    // Default tab: 'guia'
    const checked = getCheckedSteps(l.id);
    const total = l.steps.length;
    const pct = Math.round((checked.size / total) * 100);

    return `<div class="content-pair">
      <section class="steps-card">
        <div class="steps-card-head">
          <h2>Guía paso a paso</h2>
          <span class="steps-progress-pill ${checked.size === total ? 'is-all-done' : ''}" data-steps-pill>${checked.size} de ${total} pasos</span>
        </div>
        <div class="steps-mini-bar" aria-hidden="true"><span data-steps-bar style="width:${pct}%"></span></div>
        <ol class="steps">
          ${l.steps.map(([title, desc], n) => {
            const isChecked = checked.has(n);
            return `<li class="step-item ${isChecked ? 'is-checked' : ''}">
              <button type="button" class="step-btn" data-toggle-step="${n}" aria-pressed="${isChecked}">
                <span class="step-order">${isChecked ? icon('check') : n + 1}</span>
                <span class="step-text">
                  <strong>${e(title)}</strong>
                  <p>${e(desc)}</p>
                </span>
              </button>
            </li>`;
          }).join('')}
        </ol>
      </section>

      <aside class="side-stack">
        <div class="outcome">
          <div class="outcome-kicker">Entregable esperado</div>
          <h2>Qué debe quedar al final</h2>
          <p>${e(l.out)}</p>
        </div>

        <div class="quick-box">
          <h3>Accesos rápidos</h3>
          <div class="quick-actions-col">
            <a class="btn small" href="${href(l, 'prompt')}"><span>Ir a los prompts (${l.prompts.length})</span>${icon('arrow')}</a>
            ${primarySimFile ? `<button type="button" class="btn soft small" data-preview-url="${e(primarySimFile[1])}" data-preview-title="${e(primarySimFile[0])}" data-preview-kind="${e(primarySimFile[2])}"><span>Ver ${e(primarySimFile[0].toLowerCase())}</span>${icon('eye')}</button>` : ''}
            ${primaryTool ? `<a class="btn outline small" href="${e(primaryTool[1])}" target="_blank" rel="noopener noreferrer"><span>Abrir ${e(primaryTool[0])}</span>${icon('external')}</a>` : ''}
            ${l.lab ? `<a class="btn outline small" href="${href(l, 'laboratorio')}"><span>Abrir laboratorio</span>${icon('flask')}</a>` : ''}
          </div>
        </div>
      </aside>
    </div>`;
  }

  function showLesson(l, t) {
    syncTimerForLesson(l);
    const i = lessons.indexOf(l);
    const tabs = l.lab ? tabNames : tabNames.slice(0, 3);
    const isDone = done.has(l.id);
    const primaryTool = l.tools?.[0];
    const duration = getDurationLabel(i);

    const tabCountFor = id => {
      if (id === 'prompt') return l.prompts.length;
      if (id === 'recursos') return l.files.length + l.refs.length;
      return null;
    };

    return `<div class="wrap page">
      <div class="lesson-topbar-row">
        <nav aria-label="Ruta" class="lesson-crumb">
          <a href="#inicio">Curso</a>
          <span aria-hidden="true">›</span>
          <span>Dinámica 0${i + 1} de 5</span>
        </nav>

        <div class="timer-widget ${timerState.running ? 'is-running' : ''} ${timerState.remaining === 0 ? 'is-finished' : ''}" data-timer-widget>
          <span class="timer-label">Tiempo</span>
          <span class="timer-display" data-timer-display aria-live="off">${formatTimer(timerState.remaining)}</span>
          <button type="button" class="timer-btn" data-timer-toggle aria-label="${timerState.running ? 'Pausar temporizador' : 'Iniciar temporizador'}" title="${timerState.running ? 'Pausar' : 'Iniciar'}">${icon(timerState.running ? 'pause' : 'play')}</button>
          <button type="button" class="timer-btn" data-timer-reset aria-label="Reiniciar temporizador" title="Reiniciar">${icon('reset')}</button>
        </div>
      </div>

      <div class="lesson-layout">
        ${sidebar(l)}
        <article class="lesson-main">
          <header class="lesson-header-card">
            <div>
              <div class="lesson-eyebrow">
                <span class="lesson-tag">DINÁMICA 0${i + 1}</span>
                <span class="lesson-time">${icon('clock')} ${e(l.times)} (${e(duration)})</span>
                <span class="lesson-time">${icon('users')} Trabajo por parejas</span>
              </div>
              <h1 class="lesson-title">${e(l.title)}</h1>
              <p class="lesson-lead">${e(l.desc)}</p>
              <div class="lesson-quick-launch">
                ${primaryTool ? `<a class="btn small" href="${e(primaryTool[1])}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>Abrir ${e(primaryTool[0])}</span></a>` : ''}
                ${t === 'prompt'
                  ? `<a class="btn outline small" href="${href(l, 'recursos')}" data-header-secondary>${icon('file')}<span>Ver recursos</span></a>`
                  : `<a class="btn outline small" href="${href(l, 'prompt')}" data-header-secondary>${icon('copy')}<span>Ver prompts</span></a>`}
              </div>
            </div>
            <figure class="lesson-thumb">
              ${image(l.id, picAlt[l.id])}
              <figcaption>${e(l.short)}</figcaption>
            </figure>
          </header>

          <nav class="lesson-tabs" aria-label="Secciones de la dinámica">
            ${tabs.map(([id, label]) => {
              const cnt = tabCountFor(id);
              return `<a href="${href(l, id)}" data-tab-id="${e(id)}" ${id === t ? 'aria-current="page"' : ''}>
                <span>${e(label)}</span>
                ${cnt !== null ? `<span class="tab-count">${cnt}</span>` : ''}
              </a>`;
            }).join('')}
          </nav>

          <div class="tab-content" id="lesson-tab-content">${renderLessonTabContent(l, t)}</div>

          <div class="lesson-footer-bar ${isDone ? 'is-done' : ''}" data-lesson-footer>
            <div class="lesson-footer-copy">
              <strong>${isDone ? 'Dinámica marcada como completada' : '¿Has terminado esta práctica?'}</strong>
              <span>${isDone ? 'Puedes repasar los pasos o continuar con la siguiente dinámica.' : 'Marca esta dinámica para registrar tu avance en el taller.'}</span>
            </div>
            <button type="button" class="btn ${isDone ? 'complete-done' : 'outline'}" data-complete aria-pressed="${isDone}">
              ${icon('check')}<span>${isDone ? 'Completada' : 'Marcar como completada'}</span>
            </button>
          </div>

          <nav class="pager" aria-label="Navegación entre dinámicas">
            ${i > 0 ? `<a class="pager-card" href="${href(lessons[i - 1])}">
              <span class="pager-dir">${icon('left')} Anterior</span>
              <strong>0${i}. ${e(lessons[i - 1].short)}</strong>
            </a>` : ''}
            ${i < lessons.length - 1 ? `<a class="pager-card pager-next" href="${href(lessons[i + 1])}">
              <span class="pager-dir">Siguiente ${icon('arrow')}</span>
              <strong>0${i + 2}. ${e(lessons[i + 1].short)}</strong>
            </a>` : `<a class="pager-card pager-next" href="#materiales">
              <span class="pager-dir">Finalizar ${icon('arrow')}</span>
              <strong>Ver todos los materiales</strong>
            </a>`}
          </nav>
        </article>
      </div>
    </div>`;
  }

  // =========================================================================
  // Progress Header Sync
  // =========================================================================
  function updateHeaderProgress(activeLesson) {
    const count = document.getElementById('course-count');
    const prog = document.getElementById('course-progress');
    const wrap = document.getElementById('header-progress-wrap');
    const segs = document.querySelectorAll('#course-segments span');

    count.textContent = `${done.size} de 5`;
    prog.value = done.size;
    wrap.classList.toggle('is-complete', done.size === lessons.length);
    wrap.title = `${done.size} de 5 dinámicas completadas`;

    lessons.forEach((l, idx) => {
      const seg = segs[idx];
      if (!seg) return;
      seg.classList.toggle('is-done', done.has(l.id));
      seg.classList.toggle('is-active', !done.has(l.id) && (activeLesson?.id === l.id || getCheckedSteps(l.id).size > 0));
    });
  }

  // =========================================================================
  // Router (with Partial Tab Updates to preserve Timer & Scroll!)
  // =========================================================================
  let route = {};
  let prevRouteKey = null;

  function render() {
    const hash = location.hash.replace(/^#/, '');
    const [sect, id, sub] = hash.split('/');
    if (sect === 'contenido-principal') return;

    const lesson = sect === 'dinamica' ? lessons.find(l => l.id === id) : null;
    const tab = lesson && tabNames.some(([k]) => k === sub) && (sub !== 'laboratorio' || lesson.lab) ? sub : 'guia';
    const view = lesson ? 'inicio' : (['agenda', 'materiales'].includes(sect) ? sect : 'inicio');
    const routeKey = lesson ? `lesson:${lesson.id}` : view;

    const sameLessonTabChange = lesson && prevRouteKey === routeKey && app.querySelector('#lesson-tab-content');

    route = { lesson, tab, view };
    if (lesson) {
      last = lesson.id;
      persist();
    } else {
      stopTimerInterval();
    }

    if (sameLessonTabChange) {
      const tabHost = app.querySelector('#lesson-tab-content');
      tabHost.innerHTML = renderLessonTabContent(lesson, tab);
      for (const a of app.querySelectorAll('.lesson-tabs a')) {
        if (a.dataset.tabId === tab) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
      const sec = app.querySelector('[data-header-secondary]');
      if (sec) {
        if (tab === 'prompt') {
          sec.href = href(lesson, 'recursos');
          sec.innerHTML = `${icon('file')}<span>Ver recursos</span>`;
        } else {
          sec.href = href(lesson, 'prompt');
          sec.innerHTML = `${icon('copy')}<span>Ver prompts</span>`;
        }
      }
    } else {
      if (prevRouteKey !== null && prevRouteKey !== routeKey) {
        clearTimeout(toastTimer);
        document.getElementById('notice').textContent = '';
      }
      app.innerHTML = lesson
        ? showLesson(lesson, tab)
        : view === 'agenda'
          ? program()
          : view === 'materiales'
            ? materials()
            : home();
      if (prevRouteKey !== null && prevRouteKey !== routeKey) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }

    updateHeaderProgress(lesson);

    for (const a of document.querySelectorAll('[data-nav]')) {
      if (a.dataset.nav === view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }

    document.title = `${lesson ? lesson.short : view === 'agenda' ? 'Programa' : view === 'materiales' ? 'Materiales' : 'Curso'} · IA aplicada a la inspección médica`;
    prevRouteKey = routeKey;
  }

  // =========================================================================
  // Inline File Preview Drawer
  // =========================================================================
  const drawer = document.getElementById('file-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBadge = document.getElementById('drawer-badge');
  const drawerMeta = document.getElementById('drawer-meta');
  const drawerBody = document.getElementById('drawer-body');
  const drawerCopyBtn = document.getElementById('drawer-copy');
  const drawerDownload = document.getElementById('drawer-download');
  const drawerCloseBtn = document.getElementById('drawer-close');

  let drawerRawText = '';
  let drawerTriggerEl = null;

  function renderSimpleMarkdown(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    let html = '';
    let inList = false;

    const inline = s => e(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

    const closeList = () => {
      if (inList) { html += '</ul>'; inList = false; }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        continue;
      }
      if (/^#{1,3}\s+/.test(line)) {
        closeList();
        const level = Math.min(3, line.match(/^#+/)[0].length);
        html += `<h${level}>${inline(line.replace(/^#+\s+/, ''))}</h${level}>`;
      } else if (/^>\s?/.test(line)) {
        closeList();
        html += `<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`;
      } else if (/^[-*]\s+/.test(line)) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`;
      } else {
        closeList();
        html += `<p>${inline(line)}</p>`;
      }
    }
    closeList();
    return `<div class="drawer-prose">${html}</div>`;
  }

  async function openFileDrawer(url, title, kind, triggerEl) {
    drawerTriggerEl = triggerEl || document.activeElement;
    drawerRawText = '';
    const upper = String(kind || 'TXT').toUpperCase();
    drawerTitle.textContent = title;
    drawerBadge.textContent = upper;
    drawerBadge.setAttribute('data-ext', upper);
    drawerDownload.href = url;
    drawerMeta.textContent = 'Cargando archivo...';
    drawerBody.innerHTML = '<p class="source-note">Cargando contenido...</p>';
    drawerCopyBtn.disabled = true;

    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    drawerCloseBtn.focus();

    try {
      const text = await fetchLocalFile(url);
      drawerRawText = text;
      const lineCount = text.split('\n').length;
      drawerMeta.textContent = `${lineCount} líneas · ${text.length.toLocaleString('es-ES')} caracteres`;
      drawerCopyBtn.disabled = false;
      if (upper === 'MD') {
        drawerBody.innerHTML = renderSimpleMarkdown(text);
      } else {
        drawerBody.innerHTML = `<pre class="drawer-pre">${e(text)}</pre>`;
      }
    } catch (_) {
      drawerMeta.textContent = 'Vista previa no disponible en este entorno';
      drawerBody.innerHTML = `<div class="empty-state">
        <strong>No se pudo cargar la vista previa directa</strong>
        <p>Si ha abierto esta web como archivo local sin servidor, descargue el archivo con el botón superior.</p>
      </div>`;
    }
  }

  function closeFileDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
    drawerTriggerEl?.focus?.();
  }

  drawerCloseBtn.addEventListener('click', closeFileDrawer);
  drawerBackdrop.addEventListener('click', closeFileDrawer);
  drawerCopyBtn.addEventListener('click', async () => {
    if (!drawerRawText) return;
    if (await copyText(drawerRawText)) {
      flashCopiedButton(drawerCopyBtn, 'Contenido copiado');
      toast('Contenido del archivo copiado');
    }
  });

  // =========================================================================
  // Command Palette Search (⌘K / Ctrl+K)
  // =========================================================================
  const searchModal = document.getElementById('search-modal');
  const searchBackdrop = document.getElementById('search-backdrop');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const openSearchBtn = document.getElementById('open-search');
  const closeSearchBtn = document.getElementById('search-close');

  const searchIndex = [];
  lessons.forEach((l, i) => {
    searchIndex.push({
      group: 'Dinámicas',
      title: `0${i + 1} · ${l.short}`,
      sub: `${l.title} (${l.times})`,
      keywords: `${l.short} ${l.title} ${l.desc} ${l.times}`.toLowerCase(),
      action: () => { location.hash = href(l); }
    });
    l.prompts.forEach(([pLabel, pBody]) => {
      searchIndex.push({
        group: 'Prompts',
        title: pLabel,
        sub: `Dinámica 0${i + 1} · ${l.short}`,
        keywords: `${pLabel} ${pBody} ${l.short}`.toLowerCase(),
        action: () => { location.hash = href(l, 'prompt'); }
      });
    });
    l.files.forEach(([fLabel, fUrl, fKind]) => {
      searchIndex.push({
        group: 'Archivos',
        title: fLabel,
        sub: `Dinámica 0${i + 1} · ${fKind}`,
        badge: fKind,
        keywords: `${fLabel} ${fKind} ${l.short} ${fUrl}`.toLowerCase(),
        action: () => {
          if (isPreviewable(fKind)) {
            openFileDrawer(fUrl, fLabel, fKind);
          } else {
            window.open(fUrl, '_blank', 'noopener,noreferrer');
          }
        }
      });
    });
    l.refs.forEach(([rLabel, rUrl]) => {
      searchIndex.push({
        group: 'Fuentes oficiales',
        title: rLabel,
        sub: `Dinámica 0${i + 1} · Enlace externo`,
        keywords: `${rLabel} ${l.short}`.toLowerCase(),
        action: () => { window.open(rUrl, '_blank', 'noopener,noreferrer'); }
      });
    });
  });

  let activeSearchItems = [];
  let activeSearchIdx = 0;

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? searchIndex.filter(item => item.keywords.includes(q)).slice(0, 14)
      : searchIndex.filter(item => item.group === 'Dinámicas' || item.group === 'Prompts').slice(0, 10);

    activeSearchItems = matches;
    activeSearchIdx = 0;

    if (!matches.length) {
      searchResults.innerHTML = `<div class="empty-state"><strong>Sin resultados para «${e(query)}»</strong><p>Pruebe con BOE, NotebookLM, JSON, caso o Deep Research.</p></div>`;
      return;
    }

    let html = '';
    let lastGroup = '';
    matches.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="search-group-title">${e(item.group)}</div>`;
        lastGroup = item.group;
      }
      html += `<button type="button" class="search-item" role="option" data-search-idx="${idx}" aria-selected="${idx === 0}">
        <span class="search-item-main">
          <strong>${e(item.title)}</strong>
          <span>${e(item.sub)}</span>
        </span>
        ${item.badge ? `<span class="file-badge" data-ext="${e(item.badge)}">${e(item.badge)}</span>` : icon('arrow')}
      </button>`;
    });
    searchResults.innerHTML = html;
  }

  function openSearch() {
    closeFileDrawer();
    searchBackdrop.hidden = false;
    searchModal.hidden = false;
    document.body.style.overflow = 'hidden';
    searchInput.value = '';
    renderSearchResults('');
    searchInput.focus();
  }

  function closeSearch() {
    if (searchModal.hidden) return;
    searchModal.hidden = true;
    searchBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function setSearchSelection(nextIdx) {
    if (!activeSearchItems.length) return;
    activeSearchIdx = (nextIdx + activeSearchItems.length) % activeSearchItems.length;
    for (const el of searchResults.querySelectorAll('.search-item')) {
      const selected = Number(el.dataset.searchIdx) === activeSearchIdx;
      el.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) el.scrollIntoView({ block: 'nearest' });
    }
  }

  openSearchBtn.addEventListener('click', openSearch);
  closeSearchBtn.addEventListener('click', closeSearch);
  searchBackdrop.addEventListener('click', closeSearch);
  searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
  searchInput.addEventListener('keydown', ev => {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); setSearchSelection(activeSearchIdx + 1); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); setSearchSelection(activeSearchIdx - 1); }
    else if (ev.key === 'Enter' && activeSearchItems[activeSearchIdx]) {
      ev.preventDefault();
      const chosen = activeSearchItems[activeSearchIdx];
      closeSearch();
      chosen.action();
    }
  });
  searchResults.addEventListener('click', ev => {
    const btnEl = ev.target.closest('[data-search-idx]');
    if (!btnEl) return;
    const chosen = activeSearchItems[Number(btnEl.dataset.searchIdx)];
    if (chosen) {
      closeSearch();
      chosen.action();
    }
  });

  // Global keyboard shortcuts
  window.addEventListener('keydown', ev => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      if (searchModal.hidden) openSearch();
      else closeSearch();
      return;
    }
    if (ev.key === 'Escape') {
      if (!searchModal.hidden) closeSearch();
      else if (!drawer.hidden) closeFileDrawer();
    }
  });

  // =========================================================================
  // Event Delegation on #app
  // =========================================================================
  app.addEventListener('click', async ev => {
    const b = ev.target.closest('button');
    if (!b) return;

    // 1. Hero presentation video activation
    if (b.hasAttribute('data-play-intro')) {
      const container = app.querySelector('[data-hero-media]');
      if (!container) return;
      container.innerHTML = `<video class="hero-video-player" controls autoplay playsinline poster="assets/hero.webp" aria-label="Presentación del taller">
        <source src="${presentationVideo}" type="video/mp4">
        <a href="${presentationVideo}">Ver la presentación del taller</a>
      </video>`;
      const vid = container.querySelector('video');
      vid?.focus();
      return;
    }

    // 2. Step checklist toggle
    if (b.dataset.toggleStep !== undefined && route.lesson) {
      const idx = Number(b.dataset.toggleStep);
      const id = route.lesson.id;
      const set = getCheckedSteps(id);
      if (set.has(idx)) set.delete(idx);
      else set.add(idx);
      stepsDone[id] = [...set].sort((a, z) => a - z);
      persist();

      // Update UI cleanly in-place
      const item = b.closest('.step-item');
      const isChecked = set.has(idx);
      item?.classList.toggle('is-checked', isChecked);
      b.setAttribute('aria-pressed', String(isChecked));
      const orderEl = b.querySelector('.step-order');
      if (orderEl) orderEl.innerHTML = isChecked ? icon('check') : String(idx + 1);

      const total = route.lesson.steps.length;
      const pill = app.querySelector('[data-steps-pill]');
      const bar = app.querySelector('[data-steps-bar]');
      if (pill) {
        pill.textContent = `${set.size} de ${total} pasos`;
        pill.classList.toggle('is-all-done', set.size === total);
      }
      if (bar) bar.style.width = `${Math.round((set.size / total) * 100)}%`;

      // Update sidebar subtitle
      const currentSideLink = app.querySelector(`.course-outline a[aria-current="page"] .rail-sub`);
      if (currentSideLink && !done.has(id)) {
        currentSideLink.textContent = set.size > 0 ? `${set.size}/${total} pasos` : route.lesson.times;
      }
      updateHeaderProgress(route.lesson);

      if (set.size === total && !done.has(id)) {
        toast('¡Todos los pasos completados! Puedes marcar la dinámica abajo.');
      }
      return;
    }

    // 3. Complete dynamic toggle
    if (b.hasAttribute('data-complete') && route.lesson) {
      const id = route.lesson.id;
      if (done.has(id)) done.delete(id);
      else done.add(id);
      persist();
      prevRouteKey = null; // refresh full lesson chrome cleanly
      render();
      app.querySelector('[data-complete]')?.focus({ preventScroll: true });
      toast(done.has(id)
        ? (done.size === lessons.length ? '¡Has completado las 5 dinámicas del taller!' : 'Dinámica marcada como completada')
        : 'Marca de completada eliminada');
      return;
    }

    // 4. Copy prompt
    if (b.dataset.copyPrompt !== undefined && route.lesson) {
      const p = route.lesson.prompts[Number(b.dataset.copyPrompt)]?.[1];
      if (p && await copyText(p.trim())) {
        flashCopiedButton(b, 'Copiado');
        toast('Prompt copiado al portapapeles');
      }
      return;
    }

    // 5. Copy prompt + simulated case (Dinámica 1)
    if (b.dataset.copyPromptWithCase !== undefined && route.lesson) {
      const p = route.lesson.prompts[Number(b.dataset.copyPromptWithCase)]?.[1]?.trim();
      if (!p) return;
      try {
        const simText = (await fetchLocalFile('materiales/01-investigacion/caso-simulado.txt')).trim();
        const merged = p.includes('[pegar 02 Caso SIMULADO.txt]')
          ? p.replace(/\[pegar 02 Caso SIMULADO\.txt\]\.?/, `\n${simText}`)
          : `${p}\n\n${simText}`;
        if (await copyText(merged)) {
          flashCopiedButton(b, 'Prompt + caso copiados');
          toast('Prompt completo con caso simulado copiado');
        }
      } catch (_) {
        if (await copyText(p)) {
          flashCopiedButton(b, 'Prompt copiado');
          toast('Prompt copiado (descarga el caso simulado aparte)');
        }
      }
      return;
    }

    // 6. Copy individual NotebookLM URL (tracks session state!)
    if (b.dataset.copyUrl) {
      const url = b.dataset.copyUrl;
      if (await copyText(url)) {
        copiedUrls.add(url);
        toast('URL copiada para pegar en NotebookLM');
        if (route.lesson && route.tab === 'recursos') {
          const tabHost = app.querySelector('#lesson-tab-content');
          if (tabHost) tabHost.innerHTML = renderLessonTabContent(route.lesson, 'recursos');
        }
      }
      return;
    }

    // 7. Copy all NotebookLM URLs at once
    if (b.hasAttribute('data-copy-all-refs') && route.lesson) {
      const all = route.lesson.refs.map(([, u]) => u).join('\n');
      if (await copyText(all)) {
        route.lesson.refs.forEach(([, u]) => copiedUrls.add(u));
        flashCopiedButton(b, 'URLs copiadas');
        toast(`${route.lesson.refs.length} URLs copiadas`);
        const tabHost = app.querySelector('#lesson-tab-content');
        if (tabHost) tabHost.innerHTML = renderLessonTabContent(route.lesson, 'recursos');
      }
      return;
    }

    // 8. Inline File Preview Drawer
    if (b.dataset.previewUrl) {
      openFileDrawer(b.dataset.previewUrl, b.dataset.previewTitle || 'Archivo', b.dataset.previewKind || 'TXT', b);
      return;
    }

    // 9. Timer Controls
    if (b.hasAttribute('data-timer-toggle')) {
      toggleTimer();
      return;
    }
    if (b.hasAttribute('data-timer-reset')) {
      resetTimer();
      toast('Temporizador reiniciado');
      return;
    }

    // 10. Download Calendar (.ics)
    if (b.hasAttribute('data-download-ics')) {
      downloadCalendarEvent();
      return;
    }

    // 11. Materials Filter Pills
    if (b.dataset.matFilter) {
      matFilter = b.dataset.matFilter;
      for (const pill of app.querySelectorAll('[data-mat-filter]')) {
        pill.setAttribute('aria-pressed', pill.dataset.matFilter === matFilter ? 'true' : 'false');
      }
      const host = app.querySelector('#materials-grid-host');
      if (host) host.innerHTML = renderMaterialsGrid();
      return;
    }
  });

  // Materials search input handler
  app.addEventListener('input', ev => {
    if (ev.target.id === 'materials-search-input') {
      matQuery = ev.target.value;
      const host = app.querySelector('#materials-grid-host');
      if (host) host.innerHTML = renderMaterialsGrid();
    }
  });

  window.addEventListener('hashchange', render);
  render();
})();
