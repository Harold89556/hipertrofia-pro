/* v67 · Hipertrofia Pro
   PDE-24 tema claro/oscuro automático (sensor de luz ambiental + reloj día/noche + selector manual)
   PDE-25 catálogo completo de 897 ejercicios (yuhonas/free-exercise-db) en Cambiar ejercicio, Gestor de Gimnasios y Men's Open */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const L = () => { try { return LANG === 'en' || LANG === 'pt' ? LANG : 'es'; } catch (e) { return 'es'; } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  const TX = {
    es: {
      thTitle: '🎨 Apariencia', thAuto: 'Automático', thDark: 'Oscuro', thLight: 'Claro', thClose: 'Cerrar',
      thMore: 'Tema: {m}',
      thSrcSensor: 'Sensor de luz ambiental ({lux} lux) → {t}',
      thSrcClockDay: 'Horario local (día, 06:30–18:30) → Claro',
      thSrcClockNight: 'Horario local (noche) → Oscuro',
      thSrcManual: 'Elegido manualmente → {t}',
      thHint: 'En Automático usa el sensor de luz del dispositivo (≥ 80 lux = Claro, ≤ 35 lux = Oscuro); si el navegador no lo expone, cambia según tu horario local.',
      catBtn: '🔎 Buscar en catálogo completo (897 ejercicios)',
      catPh: 'Buscar ejercicio, músculo o máquina…',
      catAllM: 'Todos los músculos', catAllEq: 'Todos los equipos',
      catOnlyGym: 'Solo máquinas de {g}',
      catCount: '{n} resultados', catLoading: 'Cargando catálogo completo…', catNone: 'Sin coincidencias. Probá otra palabra o filtro.',
      catGymBtn: '🔎 Ver ejercicios disponibles',
      catGymTitle: '🏋️ Ejercicios para {g}',
      catUni: 'Unilateral',
      mus: {
        chest: 'Pecho', lats: 'Dorsales', midback: 'Espalda media', lower_back: 'Lumbar',
        side_delt: 'Hombros', traps: 'Trapecio', biceps: 'Bíceps', triceps: 'Tríceps',
        forearms: 'Antebrazos', quads: 'Cuádriceps', hams: 'Femorales', glutes: 'Glúteos',
        abductors: 'Abductores', adductors: 'Aductores', calves: 'Gemelos', abs: 'Abdomen', neck: 'Cuello'
      },
      eq: {
        bodyweight: 'Peso corporal', barbell: 'Barra', dumbbells: 'Mancuernas', bars_bw: 'Paralelas / Dominadas',
        bands_wheel: 'Bandas / Rueda', cables: 'Poleas', pulldown: 'Jalón', smith: 'Multipower (Smith)',
        peck_deck: 'Peck Deck', chest_mach: 'Máq. tren sup.', row_mach: 'Remo máq. / T', scott_mach: 'Scott / Crunch máq.',
        leg_press: 'Prensa 45°', hack: 'Hack / Péndulo', leg_ext: 'Ext. cuádriceps', leg_curl: 'Curl femoral',
        glute_mach: 'Máq. glúteo', calf_mach: 'Pantorrillera'
      }
    },
    en: {
      thTitle: '🎨 Appearance', thAuto: 'Automatic', thDark: 'Dark', thLight: 'Light', thClose: 'Close',
      thMore: 'Theme: {m}',
      thSrcSensor: 'Ambient light sensor ({lux} lux) → {t}',
      thSrcClockDay: 'Local clock (day, 06:30–18:30) → Light',
      thSrcClockNight: 'Local clock (night) → Dark',
      thSrcManual: 'Manually selected → {t}',
      thHint: 'Automatic uses your device ambient light sensor (≥ 80 lux = Light, ≤ 35 lux = Dark); when unavailable, it follows your local day/night clock.',
      catBtn: '🔎 Search full catalog (897 exercises)',
      catPh: 'Search exercise, muscle, or machine…',
      catAllM: 'All muscles', catAllEq: 'All equipment',
      catOnlyGym: 'Only {g} machines',
      catCount: '{n} results', catLoading: 'Loading full catalog…', catNone: 'No matches. Try another search or filter.',
      catGymBtn: '🔎 Browse available exercises',
      catGymTitle: '🏋️ Exercises for {g}',
      catUni: 'Unilateral',
      mus: {
        chest: 'Chest', lats: 'Lats', midback: 'Middle back', lower_back: 'Lower back',
        side_delt: 'Shoulders', traps: 'Traps', biceps: 'Biceps', triceps: 'Triceps',
        forearms: 'Forearms', quads: 'Quads', hams: 'Hamstrings', glutes: 'Glutes',
        abductors: 'Abductors', adductors: 'Adductors', calves: 'Calves', abs: 'Abs', neck: 'Neck'
      },
      eq: {
        bodyweight: 'Bodyweight', barbell: 'Barbell', dumbbells: 'Dumbbells', bars_bw: 'Bars / Pull-up',
        bands_wheel: 'Bands / Wheel', cables: 'Cables', pulldown: 'Pulldown', smith: 'Smith machine',
        peck_deck: 'Peck Deck', chest_mach: 'Upper machine', row_mach: 'Row / T-Bar', scott_mach: 'Scott / Crunch mach.',
        leg_press: '45° Leg press', hack: 'Hack / Pendulum', leg_ext: 'Leg extension', leg_curl: 'Leg curl',
        glute_mach: 'Glute machine', calf_mach: 'Calf machine'
      }
    },
    pt: {
      thTitle: '🎨 Aparência', thAuto: 'Automático', thDark: 'Escuro', thLight: 'Claro', thClose: 'Fechar',
      thMore: 'Tema: {m}',
      thSrcSensor: 'Sensor de luz ambiente ({lux} lux) → {t}',
      thSrcClockDay: 'Horário local (dia, 06:30–18:30) → Claro',
      thSrcClockNight: 'Horário local (noite) → Escuro',
      thSrcManual: 'Escolhido manualmente → {t}',
      thHint: 'No Automático usa o sensor de luz do aparelho (≥ 80 lux = Claro, ≤ 35 lux = Escuro); se não estiver disponível, segue seu horário local.',
      catBtn: '🔎 Buscar no catálogo completo (897 exercícios)',
      catPh: 'Buscar exercício, músculo ou máquina…',
      catAllM: 'Todos os músculos', catAllEq: 'Todos os equipamentos',
      catOnlyGym: 'Só máquinas de {g}',
      catCount: '{n} resultados', catLoading: 'Carregando catálogo completo…', catNone: 'Sem resultados. Tente outro termo ou filtro.',
      catGymBtn: '🔎 Ver exercícios disponíveis',
      catGymTitle: '🏋️ Exercícios para {g}',
      catUni: 'Unilateral',
      mus: {
        chest: 'Peito', lats: 'Dorsais', midback: 'Costas médias', lower_back: 'Lombar',
        side_delt: 'Ombros', traps: 'Trapézio', biceps: 'Bíceps', triceps: 'Tríceps',
        forearms: 'Antebraços', quads: 'Quadríceps', hams: 'Posteriores', glutes: 'Glúteos',
        abductors: 'Abdutores', adductors: 'Adutores', calves: 'Panturrilhas', abs: 'Abdômen', neck: 'Pescoço'
      },
      eq: {
        bodyweight: 'Peso corporal', barbell: 'Barra', dumbbells: 'Halteres', bars_bw: 'Paralelas / Barra fixa',
        bands_wheel: 'Elásticos / Roda', cables: 'Polias', pulldown: 'Puxada alta', smith: 'Smith (Multipower)',
        peck_deck: 'Peck Deck', chest_mach: 'Máq. superior', row_mach: 'Remada máq. / T', scott_mach: 'Scott / Abd. máq.',
        leg_press: 'Leg press 45°', hack: 'Hack / Pêndulo', leg_ext: 'Extensora', leg_curl: 'Flexora',
        glute_mach: 'Máq. glúteo', calf_mach: 'Panturrilha máq.'
      }
    }
  };
  const T = (k, o) => {
    const v = (TX[L()] || TX.es)[k];
    if (typeof v !== 'string') return v;
    return o ? v.replace(/\{(\w+)\}/g, (m, x) => o[x] != null ? o[x] : m) : v;
  };

  // =====================================================================
  // PDE-24 · TEMA CLARO / OSCURO AUTOMÁTICO (SENSOR LUX + RELOJ LOCAL)
  // =====================================================================
  const TH_KEY = 'hp_theme_mode';
  let lastLux = null;
  let lastSource = 'clock'; // 'sensor' | 'clock' | 'manual'
  let curResolved = 'dark';

  function getMode() {
    try { const m = localStorage.getItem(TH_KEY); return (m === 'light' || m === 'dark' || m === 'auto') ? m : 'auto'; }
    catch (e) { return 'auto'; }
  }
  function isDayClock() {
    const d = new Date();
    const mins = d.getHours() * 60 + d.getMinutes();
    return mins >= 390 && mins < 1110; // 06:30 – 18:30
  }
  function resolveTheme() {
    const mode = getMode();
    if (mode === 'light' || mode === 'dark') {
      lastSource = 'manual';
      return mode;
    }
    if (typeof lastLux === 'number' && isFinite(lastLux)) {
      lastSource = 'sensor';
      if (lastLux >= 80) return 'light';
      if (lastLux <= 35) return 'dark';
      return curResolved || (isDayClock() ? 'light' : 'dark');
    }
    lastSource = 'clock';
    return isDayClock() ? 'light' : 'dark';
  }
  function applyTheme() {
    const th = resolveTheme();
    curResolved = th;
    document.documentElement.dataset.theme = th;
    document.documentElement.style.colorScheme = th;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th === 'light' ? '#f4f6f9' : '#09090b');
    syncThemeUI();
  }
  function setMode(mode) {
    if (mode !== 'auto' && mode !== 'dark' && mode !== 'light') mode = 'auto';
    try { localStorage.setItem(TH_KEY, mode); } catch (e) {}
    applyTheme();
  }
  window.hpSetThemeMode = setMode;
  window.hpGetThemeState = () => ({ mode: getMode(), resolved: curResolved, source: lastSource, lux: lastLux });
  window.hpSetAmbientLux = function (lux) {
    if (lux == null || !isFinite(+lux)) { lastLux = null; }
    else { lastLux = Math.max(0, +lux); }
    applyTheme();
  };

  // intentar conectar AmbientLightSensor del navegador si existe
  function initLightSensor() {
    try {
      if (typeof window.AmbientLightSensor === 'function') {
        const sensor = new window.AmbientLightSensor({ frequency: 1 });
        sensor.addEventListener('reading', () => {
          if (typeof sensor.illuminance === 'number' && isFinite(sensor.illuminance)) {
            lastLux = sensor.illuminance;
            applyTheme();
          }
        });
        sensor.addEventListener('error', () => { lastLux = null; applyTheme(); });
        sensor.start();
      }
    } catch (e) { /* fallback automático a horario local */ }
  }

  function statusLine() {
    const mode = getMode();
    const tName = curResolved === 'light' ? T('thLight') : T('thDark');
    if (mode !== 'auto') return T('thSrcManual', { t: tName });
    if (lastSource === 'sensor' && lastLux != null) return T('thSrcSensor', { lux: Math.round(lastLux), t: tName });
    return curResolved === 'light' ? T('thSrcClockDay') : T('thSrcClockNight');
  }
  function modeLabel(m) { return m === 'light' ? T('thLight') : m === 'dark' ? T('thDark') : T('thAuto'); }
  function syncThemeUI() {
    const btn = $('v67-theme-btn');
    if (btn) {
      const m = getMode();
      btn.textContent = m === 'auto' ? (curResolved === 'light' ? '☀️' : '🌙') : (m === 'light' ? '☀️' : '🌙');
      btn.title = T('thMore', { m: modeLabel(m) });
      btn.setAttribute('aria-label', T('thMore', { m: modeLabel(m) }));
    }
    const mb = $('v67-more-theme-lbl');
    if (mb) mb.textContent = T('thMore', { m: modeLabel(getMode()) });
    const ov = $('v67-theme-modal');
    if (ov && ov.style.display === 'flex') ov.innerHTML = themeModalHTML();
  }
  function themeModalHTML() {
    const m = getMode();
    const chip = (id, ico, lbl) => `<button type="button" class="v67-tchip${m === id ? ' on' : ''}" aria-pressed="${m === id}" data-v67th="${id}"><span>${ico}</span><b>${esc(lbl)}</b></button>`;
    return `<div class="v65-box v67-tbox" role="dialog" aria-modal="true" aria-labelledby="v67-tht">
      <h3 id="v67-tht">${esc(T('thTitle'))}</h3>
      <div class="v67-tchips">
        ${chip('auto', '🌓', T('thAuto'))}
        ${chip('dark', '🌙', T('thDark'))}
        ${chip('light', '☀️', T('thLight'))}
      </div>
      <p class="v67-tstat" id="v67-tstat">${esc(statusLine())}</p>
      <p class="v65-sub" style="margin:6px 0 0;font-size:.8rem">${esc(T('thHint'))}</p>
      <div class="v65-btns"><button type="button" class="btn-3d btn-secondary btn-small" data-v67th="close">${esc(T('thClose'))}</button></div>
    </div>`;
  }
  function openThemeModal() {
    let ov = $('v67-theme-modal');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'v67-theme-modal'; ov.className = 'v65-ov v67-tov';
      document.body.appendChild(ov);
      ov.addEventListener('click', e => { if (e.target === ov) closeThemeModal(); });
    }
    ov.innerHTML = themeModalHTML();
    ov.style.display = 'flex';
  }
  function closeThemeModal() { const ov = $('v67-theme-modal'); if (ov) ov.style.display = 'none'; }

  function mountThemeControls() {
    // botón compacto en el header junto al selector de idioma
    const langSel = document.querySelector('.lang-wrap:not(.lang-auth) .lang-sel') || document.querySelector('.lang-sel');
    if (langSel && !$('v67-theme-btn')) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'v67-theme-btn'; b.className = 'v67-thbtn';
      b.onclick = openThemeModal;
      const par = langSel.parentElement;
      if (par) par.insertBefore(b, langSel);
    }
    // opción dentro de Más (#more-sheet)
    const mc = document.querySelector('#more-sheet .more-card');
    if (mc && !$('v67-more-theme')) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'v67-more-theme';
      b.innerHTML = `🎨 <span id="v67-more-theme-lbl"></span>`;
      b.onclick = () => { try { if (window.hpMore) hpMore(false); } catch (e) {} openThemeModal(); };
      const prof = mc.querySelector('[data-a="profile"]');
      if (prof) mc.insertBefore(b, prof); else mc.appendChild(b);
    }
    syncThemeUI();
  }

  // =====================================================================
  // PDE-25 · CATÁLOGO COMPLETO (897 EJERCICIOS · yuhonas/free-exercise-db)
  // =====================================================================
  let catPromise = null, catData = null, catByName = new Map();
  window.hpLoadFullCatalog = function () {
    if (catData) return Promise.resolve(catData);
    if (!catPromise) {
      catPromise = fetch('data/exercises-full.json?v=1')
        .then(r => r.ok ? r.json() : null)
        .then(j => {
          if (!j || !Array.isArray(j.items)) return null;
          catData = j;
          j.items.forEach(it => {
            catByName.set(norm(it.es), it);
            catByName.set(norm(it.en), it);
          });
          return catData;
        })
        .catch(() => null);
    }
    return catPromise;
  };
  function findInCatalog(name) {
    if (!catData || !name) return null;
    return catByName.get(norm(name)) || null;
  }
  function imgUrlsFor(it) {
    if (!it) return [];
    if (it.l) return [`img/ex/${it.l}.webp`];
    const base = (catData && catData.base) || 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
    const rels = Array.isArray(it.im) && it.im.length ? it.im : [`${it.id}/0.jpg`, `${it.id}/1.jpg`];
    return rels.map(r => base + r);
  }
  function thumbTag(it, cls) {
    const urls = imgUrlsFor(it);
    if (!urls.length) return '';
    const u = urls[0];
    const fb = it.l ? `if(!this.dataset.f){this.dataset.f=1;this.src='img/ex/${it.l}.jpg'}else{this.style.display='none'}` : `this.style.display='none'`;
    return `<img class="${cls || 'ex-anim-th'}" src="${esc(u)}" loading="lazy" decoding="async" alt="" onerror="${fb}">`;
  }

  // integrar imágenes del catálogo completo en hpAnimHtml, hpAnimThumb y hpAnimOpen
  const prevAnimHtml = window.hpAnimHtml;
  if (typeof prevAnimHtml === 'function') {
    window.hpAnimHtml = function (name) {
      const h = prevAnimHtml.apply(this, arguments);
      if (h) return h;
      const it = findInCatalog(name);
      if (!it) return '';
      const urls = imgUrlsFor(it).slice(0, 2);
      return `<div class="ex-anim" role="button" tabindex="0" aria-label="Ver demostración" onclick="hpAnimOpen(${esc(JSON.stringify(name))})">${urls.map(u => `<img class="ex-anim-img" src="${esc(u)}" loading="lazy" decoding="async" alt="" onerror="this.style.display='none'">`).join('')}<span class="ex-anim-zoom">🔍</span></div>`;
    };
  }
  const prevAnimThumb = window.hpAnimThumb;
  if (typeof prevAnimThumb === 'function') {
    window.hpAnimThumb = function (name) {
      const h = prevAnimThumb.apply(this, arguments);
      if (h) return h;
      return thumbTag(findInCatalog(name), 'ex-anim-th');
    };
  }
  const prevAnimOpen = window.hpAnimOpen;
  if (typeof prevAnimOpen === 'function') {
    window.hpAnimOpen = function (name) {
      if (window.hpAnimSlugs && window.hpAnimSlugs(name).length) return prevAnimOpen.apply(this, arguments);
      const it = findInCatalog(name); if (!it) return;
      const urls = imgUrlsFor(it);
      const d = document.createElement('div'); d.className = 'ex-anim-modal';
      d.innerHTML = `<div class="ex-anim-box"><button type="button" class="ex-anim-x" aria-label="Cerrar">✕</button><h3>${esc(it.es)}</h3>${urls.map(u => `<img class="ex-anim-big" src="${esc(u)}" alt="" onerror="this.style.display='none'">`).join('')}</div>`;
      d.onclick = e => { if (e.target === d || e.target.classList.contains('ex-anim-x')) d.remove(); };
      document.body.appendChild(d);
    };
  }

  // integrar detección unilateral para los 897 ejercicios
  const prevAltUni = window.hpIsAltUni;
  if (typeof prevAltUni === 'function') {
    window.hpIsAltUni = function (name) {
      if (prevAltUni.apply(this, arguments)) return true;
      const it = findInCatalog(name);
      return !!(it && it.u);
    };
  }

  // --- buscador interactivo reutilizable (usado en Cambiar ejercicio y en Gestor de Gimnasios) ---
  function renderCatalogResults(box, opts) {
    if (!catData) { box.innerHTML = `<p class="pc-note">${esc(T('catLoading'))}</p>`; return; }
    const q = norm(opts.q || '');
    const mF = opts.m || '';
    const eqF = opts.eq || '';
    const eqSet = opts.eqSet || null;
    const lat = opts.lat; // null | true | false (para respetar regla biserie)
    const musL = T('mus'), eqL = T('eq');

    const hits = [];
    for (let i = 0; i < catData.items.length; i++) {
      const it = catData.items[i];
      if (mF && it.m !== mF) continue;
      if (eqF && it.eq !== eqF) continue;
      if (eqSet && it.eq !== 'bodyweight' && !eqSet.has(it.eq)) continue;
      if (lat != null && !!it.u !== lat) continue;
      if (q) {
        const hay = norm(it.es + ' ' + it.en + ' ' + (musL[it.m] || '') + ' ' + (eqL[it.eq] || ''));
        if (!hay.includes(q)) continue;
      }
      hits.push(it);
      if (hits.length >= 40) break;
    }

    const total = catData.items.reduce((acc, it) => {
      if (mF && it.m !== mF) return acc;
      if (eqF && it.eq !== eqF) return acc;
      if (eqSet && it.eq !== 'bodyweight' && !eqSet.has(it.eq)) return acc;
      if (lat != null && !!it.u !== lat) return acc;
      if (q && !norm(it.es + ' ' + it.en + ' ' + (musL[it.m] || '') + ' ' + (eqL[it.eq] || '')).includes(q)) return acc;
      return acc + 1;
    }, 0);

    const cnt = `<p class="v67-cnt">${esc(T('catCount', { n: total }))}</p>`;
    if (!hits.length) { box.innerHTML = cnt + `<p class="pc-note">${esc(T('catNone'))}</p>`; return; }

    box.innerHTML = cnt + hits.map(it => {
      const disp = L() === 'en' ? it.en : it.es;
      const sub = `${musL[it.m] || it.m} · ${eqL[it.eq] || it.eq}${it.u ? ' · ↔️ ' + T('catUni') : ''}`;
      if (opts.pickable) {
        return `<button type="button" class="swap-opt v67-copt" data-v67pick="${esc(it.es)}">${thumbTag(it, 'ex-anim-th')}<span><b>${esc(disp)}</b><small>${esc(sub)}</small></span></button>`;
      }
      return `<div class="swap-opt v67-copt v67-cview">${thumbTag(it, 'ex-anim-th')}<span><b>${esc(disp)}</b><small>${esc(sub)}</small></span></div>`;
    }).join('');
  }

  function buildFilterUI(container, opts) {
    const musL = T('mus'), eqL = T('eq');
    const gym = opts.gym || (window.hpActiveGym ? window.hpActiveGym() : null);
    const state = { q: '', m: opts.defaultMuscle || '', eq: '', onlyGym: !!opts.forceGym, eqSet: opts.forceGym && gym ? (window.hpGymLegacySet ? window.hpGymLegacySet(gym) : new Set(gym.eq || [])) : null, lat: opts.lat, pickable: !!opts.pickable };

    const mOpts = `<option value="">${esc(T('catAllM'))}</option>` + Object.keys(musL).map(k => `<option value="${k}"${state.m === k ? ' selected' : ''}>${esc(musL[k])}</option>`).join('');
    const eOpts = `<option value="">${esc(T('catAllEq'))}</option>` + Object.keys(eqL).map(k => `<option value="${k}">${esc(eqL[k])}</option>`).join('');

    container.innerHTML = `<div class="v67-cbox">
      <input type="search" class="v67-csearch" placeholder="${esc(T('catPh'))}" aria-label="${esc(T('catPh'))}">
      <div class="v67-cfilt">
        <select class="v67-cmus">${mOpts}</select>
        <select class="v67-ceq">${eOpts}</select>
      </div>
      ${gym && !opts.forceGym ? `<label class="v67-cgym"><input type="checkbox" class="v67-cgym-cb"> ${esc(T('catOnlyGym', { g: gym.name }))}</label>` : ''}
      <div class="v67-cres"></div>
    </div>`;

    const inp = container.querySelector('.v67-csearch');
    const ms = container.querySelector('.v67-cmus');
    const es = container.querySelector('.v67-ceq');
    const cb = container.querySelector('.v67-cgym-cb');
    const res = container.querySelector('.v67-cres');

    const upd = () => renderCatalogResults(res, state);
    inp.addEventListener('input', () => { state.q = inp.value; upd(); });
    ms.addEventListener('change', () => { state.m = ms.value; upd(); });
    es.addEventListener('change', () => { state.eq = es.value; upd(); });
    if (cb) cb.addEventListener('change', () => { state.eqSet = cb.checked && gym ? (window.hpGymLegacySet ? window.hpGymLegacySet(gym) : new Set(gym.eq || [])) : null; upd(); });

    res.innerHTML = `<p class="pc-note">${esc(T('catLoading'))}</p>`;
    window.hpLoadFullCatalog().then(() => upd());
  }

  // mejorar openSwap para incluir búsqueda en el catálogo completo de 897 ejercicios
  const prevOpenSwap = window.openSwap;
  if (typeof prevOpenSwap === 'function') {
    window.openSwap = function (dk, i) {
      const r = prevOpenSwap.apply(this, arguments);
      try {
        const body = $('swap-body'); if (!body) return r;
        let lat = null, defM = '';
        try {
          const prog = getProgramForUser(getUsersDB()[currentUser] || {});
          const exs = prog[dk] && prog[dk].exercises || [];
          const ex = exs[i];
          if (ex && ex.muscle) defM = ex.muscle === 'upper_chest' ? 'chest' : (ex.muscle === 'front_delt' || ex.muscle === 'rear_delt' ? 'side_delt' : ex.muscle);
          const mates = typeof hpGroupMates === 'function' ? hpGroupMates(exs, i) : [];
          if (mates.length && typeof hpUni === 'function') lat = hpUni(exs[mates[0]].name);
        } catch (e) {}

        const wrap = document.createElement('div');
        wrap.className = 'v67-swap-full';
        wrap.innerHTML = `<button type="button" class="btn-3d btn-secondary btn-small v67-open-cat" id="v67-open-cat" style="width:100%;margin-top:10px">${esc(T('catBtn'))}</button><div id="v67-swap-cat-mount" style="display:none;margin-top:10px"></div>`;
        body.appendChild(wrap);
        wrap.querySelector('#v67-open-cat').onclick = function () {
          const m = $('v67-swap-cat-mount');
          if (m.style.display === 'none') {
            m.style.display = 'block';
            if (!m._init) { m._init = 1; buildFilterUI(m, { defaultMuscle: '', lat, pickable: true }); }
            const inp = m.querySelector('.v67-csearch'); if (inp) inp.focus();
          } else {
            m.style.display = 'none';
          }
        };
      } catch (e) { console.warn('v67 swap', e); }
      return r;
    };
  }

  // modal de catálogo filtrado por gimnasio (integrado en Gestor de Gimnasios v66)
  function openGymCatalog(gym) {
    let ov = $('v67-gymcat-modal');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'v67-gymcat-modal'; ov.className = 'v65-ov';
      document.body.appendChild(ov);
      ov.addEventListener('click', e => { if (e.target === ov) ov.style.display = 'none'; });
    }
    ov.innerHTML = `<div class="v65-box v67-gcbox" role="dialog" aria-modal="true" aria-labelledby="v67-gct">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <h3 id="v67-gct" style="margin:0">${esc(T('catGymTitle', { g: gym.name }))}</h3>
        <button type="button" class="swap-x" id="v67-gc-x" aria-label="${esc(T('thClose'))}">✕</button>
      </div>
      <div id="v67-gc-mount"></div>
    </div>`;
    ov.querySelector('#v67-gc-x').onclick = () => { ov.style.display = 'none'; };
    ov.style.display = 'flex';
    buildFilterUI($('v67-gc-mount'), { gym, forceGym: true, pickable: false });
  }

  // inyectar botón «Ver ejercicios disponibles» cuando se abre la hoja de gimnasios de v66
  function observeGymSheet() {
    const mo = new MutationObserver(() => {
      const sh = $('v66-gym-sheet');
      if (!sh || sh.style.display !== 'flex') return;
      const g = window.hpActiveGym ? window.hpActiveGym() : null;
      const btns = sh.querySelector('.v65-btns');
      if (btns && !sh.querySelector('#v67-gym-browse') && sh.querySelector('[data-v66g="new"]')) {
        const b = document.createElement('button');
        b.type = 'button'; b.id = 'v67-gym-browse'; b.className = 'btn-3d btn-secondary btn-small';
        b.style.width = '100%'; b.style.marginTop = '8px';
        b.textContent = T('catGymBtn') + (g ? ` (${g.name})` : '');
        b.onclick = () => openGymCatalog(g || { name: 'Todos', eq: null });
        btns.insertAdjacentElement('beforebegin', b);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  }

  // delegación de clics
  document.addEventListener('click', e => {
    const th = e.target.closest && e.target.closest('[data-v67th]');
    if (th) {
      const v = th.dataset.v67th;
      if (v === 'close') closeThemeModal();
      else setMode(v);
      return;
    }
    const pk = e.target.closest && e.target.closest('[data-v67pick]');
    if (pk) {
      const name = pk.dataset.v67pick;
      if (typeof window.chooseSwap === 'function') window.chooseSwap(name);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeThemeModal();
      const gc = $('v67-gymcat-modal'); if (gc) gc.style.display = 'none';
    }
  });

  // actualizar textos al cambiar idioma
  const prevSL = window.setLang;
  if (typeof prevSL === 'function') window.setLang = function () { const r = prevSL.apply(this, arguments); setTimeout(syncThemeUI, 50); return r; };

  // =====================================================================
  // ESTILOS: MODO CLARO COMPLETO + SELECTOR DE TEMA + BUSCADOR DE CATÁLOGO
  // =====================================================================
  const css = `
  /* Botón de tema en header */
  .v67-thbtn{appearance:none;border:1px solid var(--border,#27272a);background:var(--surface-elevated,#18181c);color:var(--text,#f4f4f5);border-radius:999px;min-width:38px;min-height:38px;padding:0 10px;font-size:1rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;margin-right:6px;vertical-align:middle}
  .v67-tov{align-items:center;z-index:10080}
  .v67-tbox{max-width:360px}
  .v67-tchips{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 10px}
  .v67-tchip{appearance:none;border:1px solid var(--border,#27272a);background:rgba(127,127,127,.08);color:inherit;border-radius:12px;padding:12px 6px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
  .v67-tchip span{font-size:1.25rem}
  .v67-tchip b{font-size:.86rem}
  .v67-tchip.on{border-color:var(--accent,#ff6b1a);background:var(--accent-glow,rgba(255,107,26,.16));color:var(--accent,#ff6b1a)}
  .v67-tstat{margin:4px 0;font-size:.86rem;font-weight:600;color:var(--accent,#ff6b1a)}

  /* Buscador de catálogo completo (897 ejercicios) */
  .v67-cbox{display:grid;gap:8px}
  .v67-csearch{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border,#27272a);background:var(--surface,#121215);color:var(--text,#f4f4f5);font-size:15px}
  .v67-cfilt{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .v67-cfilt select{width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--border,#27272a);background:var(--surface,#121215);color:var(--text,#f4f4f5);font-size:13px}
  .v67-cgym{display:flex;align-items:center;gap:8px;font-size:.84rem;color:var(--text-muted,#b6c0cc);cursor:pointer}
  .v67-cnt{margin:0;font-size:.78rem;color:var(--text-muted,#b6c0cc);font-weight:600}
  .v67-cres{display:grid;gap:6px;max-height:46vh;overflow:auto;padding-right:2px}
  .v67-copt{display:flex!important;align-items:center;gap:10px;text-align:left}
  .v67-copt .ex-anim-th{float:none!important;margin:0!important;flex:0 0 56px;width:56px;height:42px}
  .v67-copt span{flex:1;min-width:0}
  .v67-copt b{display:block;font-size:.9rem;line-height:1.25}
  .v67-copt small{display:block;font-size:.76rem;opacity:.8;margin-top:2px}
  .v67-gcbox{max-width:460px}

  /* =====================================================================
     MODO CLARO COMPLETO (html[data-theme="light"]) — ALTO CONTRASTE
     ===================================================================== */
  html[data-theme="light"]{
    --bg:#f4f6f9;
    --surface:#ffffff;
    --surface-elevated:#ffffff;
    --border:#dbe2ea;
    --border-focus:#ea580c;
    --text:#0f172a;
    --text-muted:#475569;
    --accent:#ea580c;
    --accent-hover:#c2410c;
    --accent-glow:rgba(234,88,12,.12);
    --success:#059669;
    --warning:#d97706;
    --danger:#dc2626;
    --shadow:0 8px 24px -8px rgba(15,23,42,.12);
    --orange-main:#ea580c;
    --orange-light:#c2410c;
    --green-success:#059669;
  }
  html[data-theme="light"] body{
    background:radial-gradient(circle at 50% 0%, #fff1e6 0%, #f4f6f9 48%);
    color:#0f172a;
  }
  html[data-theme="light"] h1{
    background:linear-gradient(135deg, #0f172a 30%, #ea580c);
    -webkit-background-clip:text;
    -webkit-text-fill-color:transparent;
    background-clip:text;
  }
  html[data-theme="light"] .exercise-card,
  html[data-theme="light"] .user-profile-bar,
  html[data-theme="light"] .day-selector,
  html[data-theme="light"] .warmup-box,
  html[data-theme="light"] .ux-card,
  html[data-theme="light"] .ux-pnl,
  html[data-theme="light"] .more-card,
  html[data-theme="light"] .ux-goals{background:rgba(255,255,255,.96)!important;border-color:rgba(15,23,42,.12)!important;box-shadow:0 8px 20px -12px rgba(15,23,42,.2)!important}
    html[data-theme="light"] .ux-gc{background:#f1f5f9!important;border-color:rgba(15,23,42,.08)!important}
    html[data-theme="light"] .ux-gc b{color:#0f172a!important}
    html[data-theme="light"] .ux-gc.ok b{color:#059669!important}
    html[data-theme="light"] .ux-gc.hi b{color:#dc2626!important}
    html[data-theme="light"] .swap-head{background:#ffffff!important;color:#0f172a!important;border-bottom:1px solid rgba(15,23,42,.1)!important}
    html[data-theme="light"] .swap-head h3{color:#0f172a!important}
    html[data-theme="light"] .swap-x{background:rgba(15,23,42,.08)!important;color:#0f172a!important}
    html[data-theme="light"] .tech-say{background:rgba(37,99,235,.12)!important;color:#1d4ed8!important;border:1px solid rgba(37,99,235,.32)!important}
    html[data-theme="light"] .tech-say.on{background:#dc2626!important;color:#ffffff!important;border-color:#dc2626!important}
    html[data-theme="light"] .swap-panel,
  html[data-theme="light"] .v65-box,
  html[data-theme="light"] .auth-box,
  html[data-theme="light"] .coach-panel,
  html[data-theme="light"] .ex-anim-box,
  html[data-theme="light"] .meal,
  html[data-theme="light"] .dl-progress{
    background:#ffffff!important;
    color:#0f172a!important;
    border-color:#dbe2ea!important;
    box-shadow:0 4px 16px -6px rgba(15,23,42,.1);
  }
  html[data-theme="light"] .ux-bar,
  html[data-theme="light"] .bnav{
    background:rgba(255,255,255,.94)!important;
    border-color:#dbe2ea!important;
    color:#0f172a!important;
  }
  html[data-theme="light"] .bnav button{color:#475569!important}
  html[data-theme="light"] .bnav button.on,
  html[data-theme="light"] .bnav button.active{color:#ea580c!important}
  html[data-theme="light"] .ux-h,
  html[data-theme="light"] .ux-back,
  html[data-theme="light"] .more-card button,
  html[data-theme="light"] .swap-opt,
  html[data-theme="light"] .ms-opt,
  html[data-theme="light"] .v66-grow,
  html[data-theme="light"] .v66-eq,
  html[data-theme="light"] .v66-ropt,
  html[data-theme="light"] .v66-dlist li,
  html[data-theme="light"] .v65-pv li{
    color:#0f172a!important;
    border-color:#dbe2ea!important;
    background:#f8fafc!important;
  }
  html[data-theme="light"] .v66-grow.on,
  html[data-theme="light"] .v66-eq.on,
  html[data-theme="light"] .ms-opt.rec{
    background:#fff7ed!important;
    border-color:#ea580c!important;
  }
  html[data-theme="light"] .ux-tt small,
  html[data-theme="light"] .pc-note,
  html[data-theme="light"] .exercise-meta,
  html[data-theme="light"] .exercise-note,
  html[data-theme="light"] .prev-ref,
  html[data-theme="light"] .vc-sub,
  html[data-theme="light"] .v65-sub,
  html[data-theme="light"] .cd64-body p,
  html[data-theme="light"] .ms-sub,
  html[data-theme="light"] .ms-why p{
    color:#475569!important;
  }
  html[data-theme="light"] input,
  html[data-theme="light"] select,
  html[data-theme="light"] textarea{
    background:#ffffff!important;
    color:#0f172a!important;
    border-color:#cbd5e1!important;
  }
  html[data-theme="light"] table th{
    background:#f1f5f9!important;
    color:#334155!important;
    border-color:#dbe2ea!important;
  }
  html[data-theme="light"] table td{
    border-color:#e2e8f0!important;
    color:#0f172a!important;
  }
  html[data-theme="light"] tr.completed-row{
    background:rgba(5,150,105,.09)!important;
  }
  html[data-theme="light"] .btn-secondary,
  html[data-theme="light"] .v65-pill,
  html[data-theme="light"] .v66-qbtn,
  html[data-theme="light"] .v66-ico,
  html[data-theme="light"] .chip,
  html[data-theme="light"] .dl-btn{
    background:#f1f5f9!important;
    color:#0f172a!important;
    border-color:#cbd5e1!important;
  }
  html[data-theme="light"] .chip.on,
  html[data-theme="light"] .v65-dp.on{
    background:#ea580c!important;
    color:#ffffff!important;
    border-color:#ea580c!important;
  }
  html[data-theme="light"] .v65-pill.v66-on{
    background:#fff7ed!important;
    border-color:#ea580c!important;
    color:#c2410c!important;
  }
  html[data-theme="light"] .v66-dur-pill{
    background:#fef3c7!important;
    border-color:#f59e0b!important;
    color:#92400e!important;
  }
  html[data-theme="light"] .v66-gym-chip{
    background:#dbeafe!important;
    border-color:#60a5fa!important;
    color:#1e40af!important;
  }
  html[data-theme="light"] .v66-uni-chip{
    background:#d1fae5!important;
    border-color:#34d399!important;
    color:#065f46!important;
  }
  html[data-theme="light"] .v66-side,
  html[data-theme="light"] .v66-side-hint{
    color:#047857!important;
  }
  html[data-theme="light"] .angle-chip{
    background:#f1f5f9!important;
    color:#334155!important;
    border-color:#cbd5e1!important;
  }
  html[data-theme="light"] .rec-box,
  html[data-theme="light"] .ap-box{
    background:#fff7ed!important;
    border-color:#fdba74!important;
    color:#0f172a!important;
  }
  html[data-theme="light"] .timer-bubble.v65-pill-timer{
    background:rgba(255,255,255,.96)!important;
    color:#0f172a!important;
    border-color:#ea580c!important;
    box-shadow:0 8px 24px rgba(15,23,42,.18)!important;
  }
  html[data-theme="light"] .warmup-phase-card,
  html[data-theme="light"] .cd64-timer,
  html[data-theme="light"] .cd64-st{
    background:#f8fafc!important;
    border-color:#dbe2ea!important;
    color:#0f172a!important;
  }
  html[data-theme="light"] .v65-bar{background:#e2e8f0!important}
  html[data-theme="light"] .v65-pct{color:#0f172a!important}
  html[data-theme="light"] .v65-ov,
  html[data-theme="light"] .swap-sheet,
  html[data-theme="light"] .more-sheet{background:rgba(15,23,42,.45)!important}
  `;

  const st = document.createElement('style'); st.id = 'v67-css'; st.textContent = css; document.head.appendChild(st);

  // aplicar tema de inmediato + re-chequear cada minuto y al volver a la pestaña
  applyTheme();
  initLightSensor();
  setInterval(() => { if (getMode() === 'auto') applyTheme(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && getMode() === 'auto') applyTheme(); });

  const boot = () => { mountThemeControls(); observeGymSheet(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
