/* v69 · Hipertrofia Pro — Cardio libre en cualquier día: calculadora manual (ACSM / Compendio MET)
   y GPS en vivo con mapa (Leaflet + OpenStreetMap, carga diferida), calorías en tiempo real con tu peso. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const L = () => { try { return LANG === 'en' || LANG === 'pt' ? LANG : 'es'; } catch (e) { return 'es'; } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const user = () => { try { return currentUser || null; } catch (e) { return null; } };
  const today = () => window.hpLocalISO ? window.hpLocalISO() : new Date().toISOString().slice(0, 10);
  const toast = m => { try { showToast(m); } catch (e) {} };
  const fmt = (v, d) => { const s = (+v || 0).toFixed(d == null ? 1 : d); return L() === 'en' ? s : s.replace('.', ','); };

  const TX = {
    es: { card: '🗺️ Cardio libre · Calorías y GPS', cardSub: 'Caminata, trote o bici en cualquier día', cardToday: '🔥 Hoy: {k} kcal · {n} sesión(es)',
      title: '🗺️ Cardio libre', tMan: '✍️ Manual', tGps: '📍 GPS en vivo', close: 'Cerrar',
      act: 'Actividad', a_walk: '🚶 Caminata', a_incl: '⛰️ Caminata inclinada', a_run: '🏃 Trote / Carrera', a_bike: '🚴 Bicicleta', a_ell: '🚲 Bici fija / Elíptica',
      time: 'Tiempo (min)', speed: 'Velocidad (km/h)', dist: 'Distancia (km)', incl: 'Inclinación (%)',
      est: 'Calorías estimadas', wUsed: 'Con tu peso: {w} kg', save: '💾 Guardar cardio', saved: '✓ Cardio guardado: +{k} kcal', inv: 'Cargá tiempo y velocidad válidos.',
      tip: '💡 Hoy entrenás: idealmente hacé el cardio después de las pesas (no es obligatorio).',
      how: 'ℹ️ ¿Cómo se calcula?', howTxt: 'Caminata y trote: fórmulas ACSM de consumo de oxígeno (velocidad + inclinación). Bici y elíptica: tablas MET del Compendio de Actividad Física. Todo multiplicado por tu peso real. Es una estimación (±15 %).',
      list: 'Sesiones registradas hoy', none: 'Todavía no registraste cardio hoy.', del: 'Eliminar', delAsk: '¿Eliminar esta sesión?', total: 'Total hoy: {k} kcal',
      gStart: '▶ Iniciar GPS', gPause: '⏸ Pausar', gResume: '▶ Reanudar', gFinish: '✓ Finalizar y guardar', gDiscard: '✕ Descartar', gDiscardAsk: '¿Descartar este recorrido?',
      mTime: 'Tiempo', mDist: 'Distancia', mSpd: 'Vel. actual', mAvg: 'Vel. prom.', mPace: 'Ritmo', mKcal: 'Calorías',
      gIdle: 'Elegí la actividad y tocá Iniciar GPS al aire libre.', gWait: 'Buscando señal GPS…', gWaitBg: 'Buscando señal GPS (segundo plano activo)…', gOn: 'GPS activo · precisión {a} m', gOnBg: 'GPS en segundo plano · precisión {a} m', gPaused: 'En pausa',
      gDenied: 'No hay permiso de ubicación. Activá Ubicación en los ajustes de la app o navegador para usar el GPS.', gNoGeo: 'Este dispositivo no tiene GPS disponible.', gErr: 'Señal GPS débil, seguimos intentando…',
      mapErr: 'No se pudo cargar el mapa (¿sin internet?). El GPS sigue midiendo y dibujamos tu ruta igual.',
      awake: 'ℹ️ Pantalla', awakeTxt: 'Mantenemos la pantalla encendida mientras grabás (si el navegador lo permite). En la web/PWA, si bloqueás la pantalla el teléfono puede pausar el GPS: dejala encendida o usá la app.', awakeTxtBg: 'En esta app el GPS sigue registrando en segundo plano aunque apagues la pantalla o cambies a otra app (verás una notificación fija mientras graba).',
      gSaved: '✓ Recorrido guardado: {d} km · +{k} kcal', gShort: 'Recorrido muy corto para guardar.',
      diet: '🔥 Cardio hoy: +{k} kcal quemadas', dietSub: 'Informativo: no cambia tu objetivo de calorías.', src_m: 'Manual', src_g: 'GPS' },
    en: { card: '🗺️ Free cardio · Calories & GPS', cardSub: 'Walk, jog or ride on any day', cardToday: '🔥 Today: {k} kcal · {n} session(s)',
      title: '🗺️ Free cardio', tMan: '✍️ Manual', tGps: '📍 Live GPS', close: 'Close',
      act: 'Activity', a_walk: '🚶 Walk', a_incl: '⛰️ Incline walk', a_run: '🏃 Jog / Run', a_bike: '🚴 Cycling', a_ell: '🚲 Stationary bike / Elliptical',
      time: 'Time (min)', speed: 'Speed (km/h)', dist: 'Distance (km)', incl: 'Incline (%)',
      est: 'Estimated calories', wUsed: 'Using your weight: {w} kg', save: '💾 Save cardio', saved: '✓ Cardio saved: +{k} kcal', inv: 'Enter a valid time and speed.',
      tip: '💡 Training day: ideally do cardio after weights (not required).',
      how: 'ℹ️ How is it calculated?', howTxt: 'Walking and running: ACSM oxygen-cost equations (speed + incline). Cycling and elliptical: Compendium of Physical Activities MET tables. All multiplied by your real body weight. It is an estimate (±15%).',
      list: 'Sessions logged today', none: 'No cardio logged today yet.', del: 'Delete', delAsk: 'Delete this session?', total: 'Today total: {k} kcal',
      gStart: '▶ Start GPS', gPause: '⏸ Pause', gResume: '▶ Resume', gFinish: '✓ Finish & save', gDiscard: '✕ Discard', gDiscardAsk: 'Discard this route?',
      mTime: 'Time', mDist: 'Distance', mSpd: 'Speed', mAvg: 'Avg speed', mPace: 'Pace', mKcal: 'Calories',
      gIdle: 'Pick an activity and tap Start GPS outdoors.', gWait: 'Searching GPS signal…', gWaitBg: 'Searching GPS signal (background active)…', gOn: 'GPS active · accuracy {a} m', gOnBg: 'Background GPS active · accuracy {a} m', gPaused: 'Paused',
      gDenied: 'Location permission denied. Enable Location in your app or browser settings to use GPS.', gNoGeo: 'GPS is not available on this device.', gErr: 'Weak GPS signal, still trying…',
      mapErr: 'The map could not load (offline?). GPS keeps measuring and your route is still drawn.',
      awake: 'ℹ️ Screen', awakeTxt: 'We keep the screen on while recording (when the browser allows it). In web/PWA mode, locking the screen may pause GPS: keep it on or use the app.', awakeTxtBg: 'In this app, GPS keeps recording in the background even if you lock the screen or switch apps (a persistent notification shows while recording).',
      gSaved: '✓ Route saved: {d} km · +{k} kcal', gShort: 'Route too short to save.',
      diet: '🔥 Cardio today: +{k} kcal burned', dietSub: 'Info only: your calorie target does not change.', src_m: 'Manual', src_g: 'GPS' },
    pt: { card: '🗺️ Cardio livre · Calorias e GPS', cardSub: 'Caminhada, corrida ou bike em qualquer dia', cardToday: '🔥 Hoje: {k} kcal · {n} sessão(ões)',
      title: '🗺️ Cardio livre', tMan: '✍️ Manual', tGps: '📍 GPS ao vivo', close: 'Fechar',
      act: 'Atividade', a_walk: '🚶 Caminhada', a_incl: '⛰️ Caminhada inclinada', a_run: '🏃 Trote / Corrida', a_bike: '🚴 Bicicleta', a_ell: '🚲 Bike ergométrica / Elíptico',
      time: 'Tempo (min)', speed: 'Velocidade (km/h)', dist: 'Distância (km)', incl: 'Inclinação (%)',
      est: 'Calorias estimadas', wUsed: 'Com seu peso: {w} kg', save: '💾 Salvar cardio', saved: '✓ Cardio salvo: +{k} kcal', inv: 'Informe tempo e velocidade válidos.',
      tip: '💡 Dia de treino: o ideal é fazer o cardio depois da musculação (não é obrigatório).',
      how: 'ℹ️ Como é calculado?', howTxt: 'Caminhada e corrida: equações ACSM de consumo de oxigênio (velocidade + inclinação). Bike e elíptico: tabelas MET do Compêndio de Atividades Físicas. Tudo multiplicado pelo seu peso real. É uma estimativa (±15%).',
      list: 'Sessões registradas hoje', none: 'Nenhum cardio registrado hoje.', del: 'Excluir', delAsk: 'Excluir esta sessão?', total: 'Total hoje: {k} kcal',
      gStart: '▶ Iniciar GPS', gPause: '⏸ Pausar', gResume: '▶ Retomar', gFinish: '✓ Finalizar e salvar', gDiscard: '✕ Descartar', gDiscardAsk: 'Descartar este percurso?',
      mTime: 'Tempo', mDist: 'Distância', mSpd: 'Vel. atual', mAvg: 'Vel. média', mPace: 'Ritmo', mKcal: 'Calorias',
      gIdle: 'Escolha a atividade e toque em Iniciar GPS ao ar livre.', gWait: 'Procurando sinal de GPS…', gWaitBg: 'Procurando sinal de GPS (segundo plano ativo)…', gOn: 'GPS ativo · precisão {a} m', gOnBg: 'GPS em segundo plano · precisão {a} m', gPaused: 'Pausado',
      gDenied: 'Sem permissão de localização. Ative a Localização nos ajustes do app ou navegador para usar o GPS.', gNoGeo: 'GPS indisponível neste aparelho.', gErr: 'Sinal de GPS fraco, tentando…',
      mapErr: 'Não foi possível carregar o mapa (sem internet?). O GPS continua medindo e a rota é desenhada.',
      awake: 'ℹ️ Tela', awakeTxt: 'Mantemos a tela ligada enquanto grava (se o navegador permitir). Na web/PWA, bloquear a tela pode pausar o GPS: deixe-a ligada ou use o app.', awakeTxtBg: 'Neste app o GPS continua registrando em segundo plano mesmo com a tela bloqueada ou em outro app (uma notificação fixa aparece enquanto grava).',
      gSaved: '✓ Percurso salvo: {d} km · +{k} kcal', gShort: 'Percurso muito curto para salvar.',
      diet: '🔥 Cardio hoje: +{k} kcal queimadas', dietSub: 'Informativo: não muda sua meta de calorias.', src_m: 'Manual', src_g: 'GPS' }
  };
  const T = (k, o) => { let v = (TX[L()] || TX.es)[k]; if (v == null) v = TX.es[k] || k; return o ? v.replace(/\{(\w+)\}/g, (m, x) => o[x] != null ? o[x] : m) : v; };

  // ---------- peso y calorías ----------
  function bodyKg() {
    let w = 0;
    try { if (typeof hpBodyKg === 'function') w = +hpBodyKg() || 0; } catch (e) {}
    if (!(w > 0)) { try { w = parseFloat((getUsersDB()[user()] || {}).weight) || 0; } catch (e) {} }
    return w > 25 && w < 350 ? w : 75;
  }
  // kcal por minuto (bruto) según actividad, velocidad km/h e inclinación %
  function kcalPerMin(act, kmh, grade, kg) {
    const v = Math.max(0, kmh) * 1000 / 60, g = Math.max(0, grade || 0) / 100;
    let vo2;
    if (act === 'bike') {
      const met = kmh < 0.5 ? 0 : kmh < 16 ? 4 : kmh < 19.3 ? 6.8 : kmh < 22.5 ? 8 : kmh < 25.7 ? 10 : 12;
      return met * 3.5 * kg / 200;
    }
    if (act === 'ell') { const met = kmh <= 0 ? 5 : kmh < 12 ? 5 : kmh < 18 ? 6.8 : 8.8; return met * 3.5 * kg / 200; }
    if (kmh < 0.5) return 0;
    const running = act === 'run' ? kmh >= 6.5 : kmh >= 8;
    vo2 = running ? 3.5 + 0.2 * v + 0.9 * v * g : 3.5 + 0.1 * v + 1.8 * v * g;
    return vo2 * kg / 1000 * 5;
  }
  window.hpCardioKcalPerMin = kcalPerMin;

  // ---------- almacenamiento ----------
  const LS = 'hp_cardio_v69';
  function load() {
    try { const r = JSON.parse(localStorage.getItem(LS) || 'null'); if (r && (!user() || r.email === user())) return r; } catch (e) {}
    try { if (user()) { const c = JSON.parse(cloudStore.getItem(`hp_cardio_extra_${user()}`) || 'null'); if (c) return c; } } catch (e) {}
    return { email: user() || '', days: {} };
  }
  function store(st, cloud) {
    st.email = user() || ''; st.at = new Date().toISOString();
    const ks = Object.keys(st.days || {}).sort(); if (ks.length > 120) ks.slice(0, ks.length - 120).forEach(k => delete st.days[k]);
    try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) {}
    if (cloud) { try { if (user() && window._hpCloudLoaded) cloudStore.setItem(`hp_cardio_extra_${user()}`, JSON.stringify(st)); } catch (e) {} }
  }
  const todayList = () => (load().days || {})[today()] || [];
  const todayKcal = () => Math.round(todayList().reduce((a, s) => a + (+s.kcal || 0), 0));
  window.hpCardioTodayKcal = todayKcal;
  function addSession(s) {
    const st = load(); st.days = st.days || {}; (st.days[today()] = st.days[today()] || []).push(s); store(st, true); refreshAll();
  }
  function delSession(id) {
    const st = load(); const d = today(); st.days[d] = (st.days[d] || []).filter(x => x.id !== id); store(st, true); refreshAll();
  }
  const actLabel = a => T('a_' + a);

  // ---------- tarjeta en Rutina (todos los días) ----------
  function renderCard() {
    const tab = $('workout-tab'); if (!tab) return;
    let c = $('v69-card');
    if (!user()) { if (c) c.style.display = 'none'; return; }
    if (!c) {
      c = document.createElement('button'); c.type = 'button'; c.id = 'v69-card'; c.className = 'exercise-card v69-card';
      c.addEventListener('click', () => openPanel());
      const ds = tab.querySelector('.day-selector'); if (ds) ds.insertAdjacentElement('afterend', c); else tab.appendChild(c);
    }
    c.style.display = '';
    const n = todayList().length;
    const html = `<span class="v69-ci">🗺️</span><span class="v69-ct"><b>${esc(T('card').replace(/^🗺️\s*/, ''))}</b><small>${esc(n ? T('cardToday', { k: todayKcal(), n }) : T('cardSub'))}</small></span><span class="v69-cx">▸</span>`;
    if (c.innerHTML !== html) c.innerHTML = html;
  }
  // ---------- línea informativa en Dieta ----------
  function renderDiet() {
    const tab = $('diet-tab'); if (!tab) return;
    let b = $('v69-diet');
    const k = user() ? todayKcal() : 0;
    if (!k) { if (b) b.style.display = 'none'; return; }
    if (!b) { b = document.createElement('div'); b.id = 'v69-diet'; b.className = 'v69-diet'; const ug = tab.querySelector('.ux-goals'); if (ug) ug.insertAdjacentElement('afterend', b); else tab.prepend(b); }
    b.style.display = '';
    b.innerHTML = `<b>${esc(T('diet', { k }))}</b><small>${esc(T('dietSub'))}</small>`;
  }

  // ---------- panel ----------
  let tab = 'man', man = { act: 'walk', min: 30, kmh: 5, km: 2.5, incl: 0 };
  function ov() {
    let o = $('v69-ov');
    if (!o) {
      o = document.createElement('div'); o.id = 'v69-ov'; o.className = 'v69-ov'; document.body.appendChild(o);
      o.addEventListener('click', onClick); o.addEventListener('input', onInput); o.addEventListener('change', onInput);
    }
    return o;
  }
  function openPanel() {
    if (hasNativeGps()) {
      try {
        const raw = window.AndroidTimerBridge.getNativeGpsState();
        const st = raw ? JSON.parse(raw) : null;
        if (st && st.active) { tab = 'gps'; applyNativeState(st, false); }
      } catch (e) {}
    }
    const o = ov(); o.innerHTML = panelHTML(); o.style.display = 'flex'; document.body.classList.add('sheet-open');
    try { history.pushState({ v69: 1 }, ''); o._hist = true; } catch (e) {}
    if (tab === 'gps') { initMap(); updGps(); } else updMan();
  }
  function closePanel(fromPop) {
    const o = $('v69-ov'); if (!o || o.style.display === 'none') return;
    o.style.display = 'none'; document.body.classList.remove('sheet-open');
    if (o._hist && !fromPop) { o._hist = false; try { history.back(); } catch (e) {} } o._hist = false;
  }
  window.hpCardioOpen = openPanel;
  window.addEventListener('popstate', () => closePanel(true));

  const isTrainDay = () => { try { const s = $('select-day'); return s && s.value && s.value !== 'descanso' && !(window.hpWeightsDone && window.hpWeightsDone()); } catch (e) { return false; } };
  function panelHTML() {
    const acts = (tab === 'gps' ? ['walk', 'run', 'bike'] : ['walk', 'incl', 'run', 'bike', 'ell']);
    const curA = tab === 'gps' ? gps.act : man.act;
    const chips = acts.map(a => `<button type="button" class="v69-chip${a === curA ? ' on' : ''}" data-v69act="${a}" ${tab === 'gps' && gps.state !== 'idle' ? 'disabled' : ''}>${esc(actLabel(a))}</button>`).join('');
    const body = tab === 'man' ? `
      <div class="v69-grid">
        <label>${esc(T('time'))}<input type="number" inputmode="decimal" min="1" max="600" step="1" id="v69-min" value="${man.min}"></label>
        <label>${esc(T('speed'))}<input type="number" inputmode="decimal" min="0.5" max="60" step="0.1" id="v69-kmh" value="${man.kmh}"></label>
        <label>${esc(T('dist'))}<input type="number" inputmode="decimal" min="0" max="300" step="0.01" id="v69-km" value="${man.km}"></label>
        <label class="v69-incl"${man.act === 'walk' || man.act === 'incl' || man.act === 'run' ? '' : ' style="display:none"'}>${esc(T('incl'))}<input type="number" inputmode="decimal" min="0" max="20" step="0.5" id="v69-incl" value="${man.incl}"></label>
      </div>
      <div class="v69-res"><small>${esc(T('est'))}</small><b id="v69-kcal">0 kcal</b><small id="v69-w">${esc(T('wUsed', { w: fmt(bodyKg(), 1) }))}</small></div>
      ${isTrainDay() ? `<p class="v69-tip">${esc(T('tip'))}</p>` : ''}
      <button type="button" class="btn-3d v69-save" data-v69="save">${esc(T('save'))}</button>
      <details class="v69-how"><summary>${esc(T('how'))}</summary><p>${esc(T('howTxt'))}</p></details>` : `
      <div id="v69-map" class="v69-map"></div>
      <p class="v69-gst" id="v69-gst">${esc(gpsStatus())}</p>
      <div class="v69-mets">
        <div><small>${esc(T('mTime'))}</small><b id="v69-gt">00:00</b></div>
        <div><small>${esc(T('mDist'))}</small><b id="v69-gd">0,00 km</b></div>
        <div><small>${esc(T('mKcal'))}</small><b id="v69-gk">0 kcal</b></div>
        <div><small>${esc(T('mSpd'))}</small><b id="v69-gs">0,0 km/h</b></div>
        <div><small>${esc(T('mAvg'))}</small><b id="v69-ga">0,0 km/h</b></div>
        <div><small>${esc(T('mPace'))}</small><b id="v69-gp">--:-- /km</b></div>
      </div>
      <div class="v69-gbtns" id="v69-gbtns">${gpsBtns()}</div>
      <details class="v69-how"><summary>${esc(T('awake'))}</summary><p>${esc(hasNativeGps() ? T('awakeTxtBg') : T('awakeTxt'))}</p></details>`;
    const list = todayList();
    const rows = list.length ? list.map(s => `<li><span><b>${esc(actLabel(s.act))}</b><small>${esc(s.src === 'gps' ? T('src_g') : T('src_m'))} · ${s.min} min · ${fmt(s.km, 2)} km · ${fmt(s.kmh, 1)} km/h</small></span><b class="v69-lk">${Math.round(s.kcal)} kcal</b><button type="button" class="v69-del" data-v69del="${esc(s.id)}" aria-label="${esc(T('del'))}">🗑️</button></li>`).join('') : `<li class="v69-none">${esc(T('none'))}</li>`;
    return `<div class="v69-pnl" role="dialog" aria-modal="true" aria-labelledby="v69-h">
      <div class="v69-head"><h3 id="v69-h">${esc(T('title'))}</h3><button type="button" class="v69-x" data-v69="close" aria-label="${esc(T('close'))}">✕</button></div>
      <div class="v69-tabs"><button type="button" class="${tab === 'man' ? 'on' : ''}" data-v69tab="man">${esc(T('tMan'))}</button><button type="button" class="${tab === 'gps' ? 'on' : ''}" data-v69tab="gps">${esc(T('tGps'))}</button></div>
      <div class="v69-body"><div class="v69-lbl">${esc(T('act'))}</div><div class="v69-chips">${chips}</div>${body}
        <h4 class="v69-lh">${esc(T('list'))}${list.length ? ` · <span>${esc(T('total', { k: todayKcal() }))}</span>` : ''}</h4><ul class="v69-list" id="v69-list">${rows}</ul>
      </div></div>`;
  }
  function rerender() { const o = $('v69-ov'); if (!o || o.style.display === 'none') return; const sc = o.querySelector('.v69-body') ? o.querySelector('.v69-body').scrollTop : 0; o.innerHTML = panelHTML(); const b = o.querySelector('.v69-body'); if (b) b.scrollTop = sc; if (tab === 'gps') { initMap(); updGps(); } else updMan(); }
  function refreshAll() { renderCard(); renderDiet(); rerender(); }

  function manKcal() { const a = man.act === 'incl' ? 'walk' : man.act; return kcalPerMin(a, man.kmh, man.act === 'bike' || man.act === 'ell' ? 0 : man.incl, bodyKg()) * man.min; }
  function updMan() { const k = $('v69-kcal'); if (k) k.textContent = Math.round(manKcal()) + ' kcal'; }
  function onInput(e) {
    const id = e.target && e.target.id; if (!id || !/^v69-(min|kmh|km|incl)$/.test(id)) return;
    const v = parseFloat(String(e.target.value).replace(',', '.'));
    if (id === 'v69-min') { man.min = v > 0 ? v : 0; if (man.kmh > 0) { man.km = +(man.kmh * man.min / 60).toFixed(2); const d = $('v69-km'); if (d) d.value = man.km; } }
    if (id === 'v69-kmh') { man.kmh = v > 0 ? v : 0; man.km = +(man.kmh * man.min / 60).toFixed(2); const d = $('v69-km'); if (d) d.value = man.km; }
    if (id === 'v69-km') { man.km = v >= 0 ? v : 0; if (man.min > 0) { man.kmh = +(man.km / (man.min / 60)).toFixed(1); const s = $('v69-kmh'); if (s) s.value = man.kmh; } }
    if (id === 'v69-incl') man.incl = v >= 0 ? Math.min(20, v) : 0;
    updMan();
  }
  const DEF = { walk: [5, 0], incl: [5, 8], run: [9, 0], bike: [18, 0], ell: [10, 0] };

  function onClick(e) {
    const o = $('v69-ov'); if (e.target === o) { closePanel(); return; }
    const t = e.target.closest && e.target.closest('[data-v69tab],[data-v69act],[data-v69],[data-v69del]'); if (!t) return;
    if (t.dataset.v69tab) { tab = t.dataset.v69tab; rerender(); return; }
    if (t.dataset.v69act) {
      if (tab === 'gps') { if (gps.state === 'idle') gps.act = t.dataset.v69act; }
      else { man.act = t.dataset.v69act; const d = DEF[man.act]; man.kmh = d[0]; man.incl = d[1]; man.km = +(man.kmh * man.min / 60).toFixed(2); }
      rerender(); return;
    }
    if (t.dataset.v69del) { if (confirm(T('delAsk'))) delSession(t.dataset.v69del); return; }
    const a = t.dataset.v69;
    if (a === 'close') closePanel();
    else if (a === 'save') {
      if (!(man.min > 0) || !(man.kmh > 0)) { toast(T('inv')); return; }
      const k = Math.round(manKcal());
      addSession({ id: 'c' + Date.now().toString(36), src: 'man', act: man.act, min: Math.round(man.min), kmh: +man.kmh, km: +(+man.km).toFixed(2), incl: man.incl || 0, kcal: k, kg: bodyKg(), at: new Date().toISOString() });
      toast(T('saved', { k }));
    }
    else if (a === 'gstart') gpsStart();
    else if (a === 'gpause') gpsPause();
    else if (a === 'gresume') gpsResume();
    else if (a === 'gfinish') gpsFinish();
    else if (a === 'gdiscard') { if (confirm(T('gDiscardAsk'))) gpsReset(); }
  }

  // ---------- GPS ----------
  function hasNativeGps() { return !!(window.AndroidTimerBridge && typeof window.AndroidTimerBridge.startNativeGps === 'function'); }
  const gps = { act: 'walk', state: 'idle', native: false, pts: [], dist: 0, kcal: 0, ms: 0, t0: 0, spd: 0, acc: null, watch: null, tick: null, err: '', last: null, wake: null };
  function gpsStatus() {
    if (gps.err) return gps.err;
    if (gps.state === 'idle') return T('gIdle');
    if (gps.state === 'paused') return T('gPaused');
    if (gps.native || hasNativeGps()) return gps.acc == null ? T('gWaitBg') : T('gOnBg', { a: Math.round(gps.acc) });
    return gps.acc == null ? T('gWait') : T('gOn', { a: Math.round(gps.acc) });
  }
  function calcNativeKcal(act, rawPts, distM, elapsedMs) {
    const kg = bodyKg();
    if (Array.isArray(rawPts) && rawPts.length >= 2) {
      let tot = 0;
      for (let i = 1; i < rawPts.length; i++) {
        const a = rawPts[i - 1], b = rawPts[i];
        const d = hav([a[0], a[1]], [b[0], b[1]]);
        const dt = Math.max(0.5, ((b[2] || 0) - (a[2] || 0)) / 1000);
        if (dt > 120) continue;
        const kmh = (d / dt) * 3.6;
        if (kmh > 0.3 && kmh <= 100) tot += kcalPerMin(act, kmh, 0, kg) * (dt / 60);
      }
      if (tot > 0) return tot;
    }
    const min = (elapsedMs || 0) / 60000;
    if (min > 0 && distM > 0) {
      const avgKmh = (distM / 1000) / (min / 60);
      return kcalPerMin(act, avgKmh, 0, kg) * min;
    }
    return 0;
  }
  function applyNativeState(jsonOrObj, redraw) {
    let st = null;
    try { st = typeof jsonOrObj === 'string' ? JSON.parse(jsonOrObj) : jsonOrObj; } catch (e) { return; }
    if (!st || !st.active) return;
    const prevState = gps.state;
    gps.native = true;
    gps.err = '';
    if (st.activity) gps.act = st.activity;
    gps.state = st.paused ? 'paused' : 'run';
    gps.ms = Math.max(0, +st.elapsedMs || 0);
    gps.t0 = st.paused ? 0 : Date.now();
    gps.dist = Math.max(0, +st.distanceM || 0);
    gps.spd = Math.max(0, +st.speedKmh || 0);
    gps.acc = st.acc != null ? +st.acc : null;
    const rawPts = Array.isArray(st.points) ? st.points : [];
    gps.pts = rawPts.map(p => [p[0], p[1]]);
    gps.kcal = calcNativeKcal(gps.act, rawPts, gps.dist, gps.ms);
    if (gps.state === 'run' && !gps.tick) gps.tick = setInterval(updGps, 1000);
    if (gps.state !== 'run' && gps.tick) { clearInterval(gps.tick); gps.tick = null; }
    if (redraw && prevState === 'idle' && $('v69-ov') && $('v69-ov').style.display !== 'none') rerender();
    else updGps();
  }
  window.hpOnNativeGpsUpdate = j => applyNativeState(j, false);
  window.hpOnNativeGpsSync = j => applyNativeState(j, true);
  window.hpOnNativeGpsDenied = () => { gps.native = false; onErr({ code: 1 }); };
  function gpsBtns() {
    if (gps.state === 'idle') return `<button type="button" class="btn-3d" data-v69="gstart">${esc(T('gStart'))}</button>`;
    return `${gps.state === 'run' ? `<button type="button" class="btn-3d btn-secondary" data-v69="gpause">${esc(T('gPause'))}</button>` : `<button type="button" class="btn-3d btn-secondary" data-v69="gresume">${esc(T('gResume'))}</button>`}
      <button type="button" class="btn-3d" data-v69="gfinish">${esc(T('gFinish'))}</button>
      <button type="button" class="btn-3d btn-secondary v69-disc" data-v69="gdiscard">${esc(T('gDiscard'))}</button>`;
  }
  const elapsed = () => gps.ms + (gps.state === 'run' && gps.t0 ? Date.now() - gps.t0 : 0);
  const mmss = ms => { const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(x).padStart(2, '0'); };
  function hav(a, b) { const R = 6371000, r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r; const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
  window.hpHaversine = hav;
  function updGps() {
    const set = (id, v) => { const e = $(id); if (e && e.textContent !== v) e.textContent = v; };
    const ms = elapsed(), km = gps.dist / 1000, avg = ms > 0 ? km / (ms / 3600000) : 0;
    set('v69-gt', mmss(ms)); set('v69-gd', fmt(km, 2) + ' km'); set('v69-gk', Math.round(gps.kcal) + ' kcal');
    set('v69-gs', fmt(gps.spd, 1) + ' km/h'); set('v69-ga', fmt(avg, 1) + ' km/h');
    const pace = avg > 0.5 ? 60 / avg : 0; set('v69-gp', pace ? Math.floor(pace) + ':' + String(Math.round((pace % 1) * 60) % 60).padStart(2, '0') + ' /km' : '--:-- /km');
    set('v69-gst', gpsStatus());
    const b = $('v69-gbtns'); if (b && b.dataset.st !== gps.state) { b.innerHTML = gpsBtns(); b.dataset.st = gps.state; }
    drawRoute();
  }
  function onPos(p) {
    if (gps.state !== 'run') return;
    const c = p.coords, pt = [c.latitude, c.longitude], t = p.timestamp || Date.now();
    gps.acc = c.accuracy; gps.err = '';
    if (c.accuracy > 50) { updGps(); return; }
    if (!gps.last) { gps.last = { pt, t }; gps.pts.push(pt); updGps(); return; }
    const d = hav(gps.last.pt, pt), dt = Math.max(0.001, (t - gps.last.t) / 1000), kmh = d / dt * 3.6;
    if (d < 4) { if (dt > 10) gps.spd = 0; updGps(); return; }
    if (kmh > 70) { updGps(); return; }
    gps.dist += d; gps.spd = (c.speed != null && c.speed >= 0 && isFinite(c.speed)) ? c.speed * 3.6 : kmh;
    gps.kcal += kcalPerMin(gps.act, kmh, 0, bodyKg()) * (dt / 60);
    gps.last = { pt, t }; gps.pts.push(pt);
    updGps();
  }
  function onErr(er) { gps.err = er && er.code === 1 ? T('gDenied') : T('gErr'); if (er && er.code === 1) { stopWatch(); gps.state = gps.pts.length ? 'paused' : 'idle'; if (gps.state === 'paused' && gps.t0) { gps.ms += Date.now() - gps.t0; gps.t0 = 0; } toast(T('gDenied')); } updGps(); }
  function startWatch() {
    if (!('geolocation' in navigator)) { gps.err = T('gNoGeo'); gps.state = 'idle'; updGps(); return false; }
    gps.watch = navigator.geolocation.watchPosition(onPos, onErr, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
    if (!gps.tick) gps.tick = setInterval(updGps, 1000);
    wakeOn(); return true;
  }
  function stopWatch() { try { if (gps.watch != null) navigator.geolocation.clearWatch(gps.watch); } catch (e) {} gps.watch = null; if (gps.tick) { clearInterval(gps.tick); gps.tick = null; } wakeOff(); }
  async function wakeOn() { try { if ('wakeLock' in navigator && !gps.wake) { gps.wake = await navigator.wakeLock.request('screen'); gps.wake.addEventListener && gps.wake.addEventListener('release', () => { gps.wake = null; }); } } catch (e) {} }
  function wakeOff() { try { if (gps.wake) gps.wake.release(); } catch (e) {} gps.wake = null; }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      if (gps.state === 'run') wakeOn();
      if (hasNativeGps()) { try { applyNativeState(window.AndroidTimerBridge.getNativeGpsState(), true); } catch (e) {} }
    }
  });
  function gpsStart() {
    stopWatch(); gps.err = ''; gps.state = 'run'; gps.t0 = Date.now(); gps.ms = 0; gps.pts = []; gps.dist = 0; gps.kcal = 0; gps.last = null; gps.acc = null; gps.spd = 0;
    if (hasNativeGps()) {
      gps.native = true;
      rerender();
      if (!gps.tick) gps.tick = setInterval(updGps, 1000);
      try { window.AndroidTimerBridge.startNativeGps(gps.act); } catch (e) { gps.native = false; startWatch(); }
      return;
    }
    gps.native = false;
    rerender(); startWatch();
  }
  function gpsPause() {
    if (gps.state !== 'run') return;
    gps.ms += Date.now() - gps.t0; gps.t0 = 0; gps.state = 'paused'; gps.spd = 0; gps.last = null;
    if (gps.native && hasNativeGps()) {
      if (gps.tick) { clearInterval(gps.tick); gps.tick = null; }
      try { window.AndroidTimerBridge.pauseNativeGps(); } catch (e) {}
      updGps(); return;
    }
    stopWatch(); updGps();
  }
  function gpsResume() {
    if (gps.state !== 'paused') return;
    gps.err = ''; gps.state = 'run'; gps.t0 = Date.now(); gps.last = null;
    if (gps.native && hasNativeGps()) {
      if (!gps.tick) gps.tick = setInterval(updGps, 1000);
      try { window.AndroidTimerBridge.resumeNativeGps(); } catch (e) {}
      updGps(); return;
    }
    startWatch(); updGps();
  }
  function gpsReset() {
    stopWatch();
    if (gps.native && hasNativeGps()) { try { window.AndroidTimerBridge.stopNativeGps(); } catch (e) {} }
    Object.assign(gps, { state: 'idle', native: false, pts: [], dist: 0, kcal: 0, ms: 0, t0: 0, spd: 0, acc: null, err: '', last: null });
    rerender();
  }
  function gpsFinish() {
    if (gps.native && hasNativeGps()) {
      try { applyNativeState(window.AndroidTimerBridge.getNativeGpsState(), false); } catch (e) {}
    }
    const ms = elapsed(), km = gps.dist / 1000;
    if (km < 0.02 || ms < 15000) { toast(T('gShort')); return; }
    const step = Math.max(1, Math.ceil(gps.pts.length / 60));
    const route = gps.pts.filter((p, i) => i % step === 0 || i === gps.pts.length - 1).map(p => [+p[0].toFixed(5), +p[1].toFixed(5)]);
    const min = ms / 60000, s = { id: 'g' + Date.now().toString(36), src: 'gps', act: gps.act, min: Math.max(1, Math.round(min)), km: +km.toFixed(2), kmh: +(km / (min / 60)).toFixed(1), kcal: Math.round(gps.kcal), kg: bodyKg(), route, at: new Date().toISOString() };
    stopWatch();
    if (gps.native && hasNativeGps()) { try { window.AndroidTimerBridge.stopNativeGps(); } catch (e) {} }
    Object.assign(gps, { state: 'idle', native: false, pts: [], dist: 0, kcal: 0, ms: 0, t0: 0, spd: 0, acc: null, err: '', last: null });
    addSession(s); toast(T('gSaved', { d: fmt(s.km, 2), k: s.kcal }));
  }

  // ---------- mapa (Leaflet diferido + respaldo en canvas) ----------
  let leafletP = null, map = null, line = null, mStart = null, mCur = null, mapFailed = false;
  function loadLeaflet() {
    if (window.L && window.L.map) return Promise.resolve(window.L);
    if (leafletP) return leafletP;
    leafletP = new Promise((res, rej) => {
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(css);
      const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.async = true;
      s.onload = () => window.L && window.L.map ? res(window.L) : rej(new Error('leaflet'));
      s.onerror = () => { leafletP = null; rej(new Error('leaflet')); };
      setTimeout(() => rej(new Error('timeout')), 12000);
      document.head.appendChild(s);
    });
    return leafletP;
  }
  function initMap() {
    const el = $('v69-map'); if (!el) return;
    map = null; line = null; mStart = null; mCur = null;
    loadLeaflet().then(Lf => {
      const el2 = $('v69-map'); if (!el2 || el2._lf) return; el2._lf = 1;
      const c0 = gps.pts.length ? gps.pts[gps.pts.length - 1] : [-25.2637, -57.5759];
      map = Lf.map(el2, { zoomControl: true, attributionControl: true }).setView(c0, gps.pts.length ? 16 : 13);
      const tl = Lf.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
      let tErr = 0; tl.on('tileerror', () => { if (++tErr === 4) { const n = document.createElement('div'); n.className = 'v69-merr'; n.textContent = T('mapErr'); el2.appendChild(n); } });
      line = Lf.polyline(gps.pts, { color: '#f97316', weight: 5, opacity: .95 }).addTo(map);
      setTimeout(() => { try { map.invalidateSize(); } catch (e) {} }, 120);
      drawRoute();
    }).catch(() => { mapFailed = true; const e2 = $('v69-map'); if (e2) { e2.innerHTML = `<canvas class="v69-cv"></canvas><div class="v69-merr">${esc(T('mapErr'))}</div>`; } drawRoute(); });
  }
  function drawRoute() {
    const pts = gps.pts;
    if (map && line && window.L) {
      line.setLatLngs(pts);
      if (pts.length) {
        if (!mStart) mStart = window.L.circleMarker(pts[0], { radius: 7, color: '#fff', weight: 2, fillColor: '#10b981', fillOpacity: 1 }).addTo(map); else mStart.setLatLng(pts[0]);
        const cur = pts[pts.length - 1];
        if (!mCur) mCur = window.L.circleMarker(cur, { radius: 8, color: '#fff', weight: 3, fillColor: '#f97316', fillOpacity: 1 }).addTo(map); else mCur.setLatLng(cur);
        try { map.panTo(cur, { animate: true }); if (map.getZoom() < 15) map.setZoom(16); } catch (e) {}
      }
      return;
    }
    const cv = document.querySelector('#v69-map canvas.v69-cv'); if (!cv) return;
    const w = cv.clientWidth || 340, h = cv.clientHeight || 220; cv.width = w; cv.height = h;
    const g = cv.getContext('2d'); g.clearRect(0, 0, w, h); if (pts.length < 1) return;
    let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity; pts.forEach(p => { a = Math.min(a, p[0]); b = Math.max(b, p[0]); c = Math.min(c, p[1]); d = Math.max(d, p[1]); });
    const sp = Math.max(b - a, d - c, 1e-4), X = p => 16 + (p[1] - c) / sp * (w - 32), Y = p => h - 16 - (p[0] - a) / sp * (h - 32);
    g.strokeStyle = '#f97316'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p))); g.stroke();
    g.fillStyle = '#10b981'; g.beginPath(); g.arc(X(pts[0]), Y(pts[0]), 6, 0, 7); g.fill();
    const e = pts[pts.length - 1]; g.fillStyle = '#f97316'; g.beginPath(); g.arc(X(e), Y(e), 7, 0, 7); g.fill();
  }

  // ---------- hooks ----------
  const prevLWD = window.loadWorkoutDay;
  if (typeof prevLWD === 'function') window.loadWorkoutDay = function () { const r = prevLWD.apply(this, arguments); setTimeout(renderCard, 60); return r; };
  const prevSL = window.setLang;
  if (typeof prevSL === 'function') window.setLang = function () { const r = prevSL.apply(this, arguments); setTimeout(refreshAll, 80); return r; };
  const prevST = window.switchTab;
  if (typeof prevST === 'function') window.switchTab = function () { const r = prevST.apply(this, arguments); setTimeout(() => { renderDiet(); renderCard(); }, 60); return r; };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
  setInterval(() => { if (user()) { renderCard(); renderDiet(); } }, 4000);
  setTimeout(() => { try { renderCard(); renderDiet(); } catch (e) {} }, 400);

  // ---------- estilos (oscuro + claro) ----------
  const css = `
  .v69-card{display:flex!important;align-items:center;gap:12px;width:100%;text-align:left;cursor:pointer;color:inherit;font:inherit;padding:12px 14px!important;border:1px solid rgba(249,115,22,.35)!important;background:linear-gradient(135deg,rgba(249,115,22,.12),rgba(16,185,129,.07))!important}
  .v69-ci{font-size:1.5rem;flex:none}.v69-ct{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.v69-ct b{font-size:.95rem}.v69-ct small{font-size:.78rem;color:var(--text-muted,#a1a1aa)}
  .v69-cx{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.06);color:var(--text-muted,#a1a1aa)}
  .v69-diet{margin:0 0 10px;padding:9px 12px;border-radius:12px;border:1px solid rgba(249,115,22,.35);background:rgba(249,115,22,.1);display:flex;flex-direction:column;gap:2px}
  .v69-diet b{font-size:.9rem;color:#fdba74}.v69-diet small{font-size:.72rem;color:var(--text-muted,#a1a1aa)}
  .v69-ov{position:fixed;inset:0;z-index:10060;display:none;background:var(--bg,#09090b)}
  .v69-pnl{display:flex;flex-direction:column;width:100%;height:100%;max-width:560px;margin:0 auto;color:var(--text,#fafafa)}
  .v69-head{display:flex;align-items:center;justify-content:space-between;padding:max(12px,env(safe-area-inset-top)) 16px 8px}
  .v69-head h3{margin:0;font-size:1.15rem}.v69-x{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:inherit;font-size:1rem;cursor:pointer}
  .v69-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:0 16px 8px}
  .v69-tabs button{padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;font-weight:700;cursor:pointer}
  .v69-tabs button.on{background:var(--accent,#f97316);border-color:var(--accent,#f97316);color:#fff}
  .v69-body{flex:1;overflow:auto;padding:4px 16px calc(24px + env(safe-area-inset-bottom))}
  .v69-lbl{font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:var(--text-muted,#a1a1aa);margin:4px 0 6px}
  .v69-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
  .v69-chip{padding:7px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;font-size:.82rem;font-weight:600;cursor:pointer}
  .v69-chip.on{background:rgba(249,115,22,.18);border-color:var(--accent,#f97316);color:#fdba74}.v69-chip:disabled{opacity:.55}
  .v69-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .v69-grid label{display:flex;flex-direction:column;gap:4px;font-size:.78rem;font-weight:700;color:var(--text-muted,#a1a1aa)}
  .v69-grid input{padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:var(--text,#fafafa);font-size:16px;font-weight:700}
  .v69-res{margin:12px 0 8px;padding:12px;border-radius:14px;text-align:center;background:rgba(249,115,22,.1);border:1px solid rgba(249,115,22,.35);display:flex;flex-direction:column;gap:2px}
  .v69-res b{font-size:1.9rem;color:#fb923c;font-variant-numeric:tabular-nums}.v69-res small{font-size:.76rem;color:var(--text-muted,#a1a1aa)}
  .v69-tip{font-size:.8rem;margin:6px 0;padding:8px 10px;border-radius:10px;background:rgba(59,130,246,.12);border:1px solid rgba(59,130,246,.3);color:#bfdbfe}
  .v69-save{width:100%;margin-top:4px}
  .v69-how{margin:10px 0 4px;font-size:.82rem}.v69-how summary{cursor:pointer;color:var(--text-muted,#a1a1aa);font-weight:700}.v69-how p{margin:6px 0 0;line-height:1.4;color:var(--text-muted,#a1a1aa)}
  .v69-map{position:relative;height:240px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.14);background:#18181b;z-index:0}
  .v69-cv{width:100%;height:100%;display:block}
  .v69-merr{position:absolute;left:8px;right:8px;bottom:8px;z-index:500;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.72);color:#fff;font-size:.72rem}
  .v69-gst{font-size:.78rem;color:var(--text-muted,#a1a1aa);margin:6px 2px}
  .v69-mets{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 10px}
  .v69-mets div{padding:8px 4px;border-radius:12px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:2px}
  .v69-mets small{font-size:.68rem;color:var(--text-muted,#a1a1aa);font-weight:700}.v69-mets b{font-size:1.02rem;font-variant-numeric:tabular-nums}
  .v69-mets div:nth-child(2) b,.v69-mets div:nth-child(3) b{color:#fb923c;font-size:1.15rem}
  .v69-gbtns{display:flex;flex-wrap:wrap;gap:6px}.v69-gbtns .btn-3d{flex:1;min-width:120px}.v69-disc{flex:0 0 100%!important}
  .v69-lh{margin:16px 0 6px;font-size:.88rem}.v69-lh span{color:#fb923c}
  .v69-list{list-style:none;margin:0;padding:0;display:grid;gap:6px}
  .v69-list li{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}
  .v69-list li>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.v69-list li small{font-size:.72rem;color:var(--text-muted,#a1a1aa)}
  .v69-lk{color:#fb923c;white-space:nowrap}.v69-del{border:none;background:none;cursor:pointer;font-size:1rem}.v69-none{justify-content:center;color:var(--text-muted,#a1a1aa);font-size:.82rem}
  html[data-theme="light"] .v69-ov{background:#f4f6f9}
  html[data-theme="light"] .v69-pnl{color:#0f172a}
  html[data-theme="light"] .v69-x,html[data-theme="light"] .v69-tabs button,html[data-theme="light"] .v69-chip,html[data-theme="light"] .v69-cx{background:#fff;border-color:rgba(15,23,42,.14);color:#0f172a}
  html[data-theme="light"] .v69-tabs button.on{background:#ea580c;border-color:#ea580c;color:#fff}
  html[data-theme="light"] .v69-chip.on{background:rgba(234,88,12,.12);border-color:#ea580c;color:#9a3412}
  html[data-theme="light"] .v69-grid input{background:#fff;border-color:rgba(15,23,42,.18);color:#0f172a}
  html[data-theme="light"] .v69-grid label,html[data-theme="light"] .v69-lbl,html[data-theme="light"] .v69-res small,html[data-theme="light"] .v69-how summary,html[data-theme="light"] .v69-how p,html[data-theme="light"] .v69-gst,html[data-theme="light"] .v69-mets small,html[data-theme="light"] .v69-list li small,html[data-theme="light"] .v69-ct small,html[data-theme="light"] .v69-diet small{color:#475569}
  html[data-theme="light"] .v69-res{background:rgba(234,88,12,.08);border-color:rgba(234,88,12,.3)}
  html[data-theme="light"] .v69-res b,html[data-theme="light"] .v69-lk,html[data-theme="light"] .v69-lh span,html[data-theme="light"] .v69-mets div:nth-child(2) b,html[data-theme="light"] .v69-mets div:nth-child(3) b{color:#c2410c}
  html[data-theme="light"] .v69-mets div,html[data-theme="light"] .v69-list li{background:#fff;border-color:rgba(15,23,42,.1)}
  html[data-theme="light"] .v69-map{background:#e2e8f0;border-color:rgba(15,23,42,.14)}
  html[data-theme="light"] .v69-tip{background:rgba(37,99,235,.08);color:#1e40af;border-color:rgba(37,99,235,.3)}
  html[data-theme="light"] .v69-diet{background:rgba(234,88,12,.08);border-color:rgba(234,88,12,.3)}
  html[data-theme="light"] .v69-diet b{color:#c2410c}
  html[data-theme="light"] .v69-card{background:linear-gradient(135deg,rgba(234,88,12,.08),rgba(5,150,105,.05)),#fff!important;border-color:rgba(234,88,12,.35)!important}
  `;
  const st = document.createElement('style'); st.id = 'v69-css'; st.textContent = css; document.head.appendChild(st);
})();
