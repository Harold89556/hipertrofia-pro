/* v64: Primero pesas, después cardio suave. Calentamiento de 5 min, cardio suave al final del día (duración según tu fase),
   aviso amable si arrancás el cardio antes de terminar las pesas, «¿Por qué?» plegable y voz al terminar las pesas. */
(function () {
  const TT = {
    es: {
      title: '🚶 Cardio suave · después de las pesas', week: 'Semana {d}/{n}', today: 'Hoy ✓ {m} min',
      planLine: 'Tu plan · {ph}: {cardio}.', how: '{min} min a ritmo de charla: caminata inclinada, bici o elíptica. Tenés que poder hablar sin ahogarte.',
      hr: 'Zona 2 aprox.: {lo}-{hi} lpm (60-70 % de tu FC máx. estimada de {mx}, por tus {age} años).',
      wDone: '✓ Pesas terminadas: es el momento del cardio suave.', wLeft: '🏋️ Pesas: {d}/{n} ejercicios. El cardio va después.',
      start: '▶ Iniciar {min} min', pause: '⏸ Pausar', resume: '▶ Seguir', finish: '✓ Terminar', reset: '↺', done: '✓ Cardio suave registrado: {m} min.',
      finished: '¡Cardio suave completo!', inRoutine: 'Hoy tu rutina ya trae «{ex}» como último ejercicio: hacelo ahí, después de las pesas.',
      tip: 'Primero pesas, después cardio suave: llegás con el glucógeno lleno y levantás más.',
      whyT: '¿Por qué primero pesas?', why: [
        'Una sesión de pesas puede bajar el glucógeno del músculo más de un tercio. Si antes hacés 30 min de cinta, podés llegar con el tanque cerca de la mitad y levantar menos.',
        'Las pesas suben la adrenalina, que ayuda a sacar grasa del tejido adiposo hacia la sangre. Por eso el cardio suave de después usa algo más de grasa: en un estudio, hacer pesas antes de 1 h de bici quemó más grasa que solo la bici.',
        'Para calentar alcanzan 5 minutos de cardio suave, no 30. Después de las pesas, cardio suave a ritmo de charla.'],
      deficit: 'Ojo: para bajar grasa manda el déficit (gastás más de lo que comés). El orden pesas → cardio suma, pero no reemplaza la dieta. Este cardio no cambia tu objetivo de calorías ni la compensación de excesos.',
      kcal: 'Tu objetivo de hoy: {k} kcal · {ph}.', toDiet: '🍽️ Ver mi objetivo en Dieta', wuTip: '5 min de cardio suave alcanzan para calentar.'
    },
    en: {
      title: '🚶 Easy cardio · after weights', week: 'Week {d}/{n}', today: 'Today ✓ {m} min',
      planLine: 'Your plan · {ph}: {cardio}.', how: '{min} min at a conversational pace: incline walk, bike or elliptical. You should be able to talk without gasping.',
      hr: 'Zone 2 approx.: {lo}-{hi} bpm (60-70% of your estimated max HR of {mx}, based on your age, {age}).',
      wDone: '✓ Weights done: time for easy cardio.', wLeft: '🏋️ Weights: {d}/{n} exercises. Cardio comes after.',
      start: '▶ Start {min} min', pause: '⏸ Pause', resume: '▶ Resume', finish: '✓ Finish', reset: '↺', done: '✓ Easy cardio logged: {m} min.',
      finished: 'Easy cardio complete!', inRoutine: 'Today your routine already ends with "{ex}": do it there, after the weights.',
      tip: 'Weights first, then easy cardio: you start with full glycogen and lift more.',
      whyT: 'Why weights first?', why: [
        'A weights session can lower muscle glycogen by more than a third. If you do 30 min on the treadmill first, you may start with the tank close to half and lift less.',
        'Weights raise adrenaline, which helps move fat from fat tissue into the blood. That is why easy cardio afterwards uses a bit more fat: in one study, weights before 1 h of cycling burned more fat than cycling alone.',
        '5 minutes of easy cardio is enough to warm up, not 30. After weights, easy cardio at a conversational pace.'],
      deficit: 'Note: for fat loss the deficit rules (you burn more than you eat). Weights → cardio helps, but it doesn\'t replace the diet. This cardio doesn\'t change your calorie target or the overeating compensation.',
      kcal: 'Your target today: {k} kcal · {ph}.', toDiet: '🍽️ See my target in Diet', wuTip: '5 min of easy cardio is enough to warm up.'
    },
    pt: {
      title: '🚶 Cardio leve · depois da musculação', week: 'Semana {d}/{n}', today: 'Hoje ✓ {m} min',
      planLine: 'Seu plano · {ph}: {cardio}.', how: '{min} min em ritmo de conversa: caminhada inclinada, bike ou elíptico. Dá para falar sem ficar sem fôlego.',
      hr: 'Zona 2 aprox.: {lo}-{hi} bpm (60-70 % da sua FC máx. estimada de {mx}, pelos seus {age} anos).',
      wDone: '✓ Musculação concluída: hora do cardio leve.', wLeft: '🏋️ Musculação: {d}/{n} exercícios. O cardio vem depois.',
      start: '▶ Iniciar {min} min', pause: '⏸ Pausar', resume: '▶ Continuar', finish: '✓ Terminar', reset: '↺', done: '✓ Cardio leve registrado: {m} min.',
      finished: 'Cardio leve concluído!', inRoutine: 'Hoje sua rotina já termina com "{ex}": faça ali, depois da musculação.',
      tip: 'Primeiro musculação, depois cardio leve: você chega com o glicogênio cheio e levanta mais.',
      whyT: 'Por que musculação primeiro?', why: [
        'Uma sessão de musculação pode baixar o glicogênio do músculo em mais de um terço. Se antes você faz 30 min de esteira, pode chegar com o tanque perto da metade e levantar menos.',
        'A musculação aumenta a adrenalina, que ajuda a levar gordura do tecido adiposo para o sangue. Por isso o cardio leve depois usa um pouco mais de gordura: num estudo, musculação antes de 1 h de bike queimou mais gordura que só a bike.',
        'Para aquecer bastam 5 minutos de cardio leve, não 30. Depois da musculação, cardio leve em ritmo de conversa.'],
      deficit: 'Atenção: para perder gordura manda o déficit (você gasta mais do que come). A ordem musculação → cardio ajuda, mas não substitui a dieta. Este cardio não muda sua meta de calorias nem a compensação de excessos.',
      kcal: 'Sua meta de hoje: {k} kcal · {ph}.', toDiet: '🍽️ Ver minha meta na Dieta', wuTip: '5 min de cardio leve bastam para aquecer.'
    }
  };
  const VOICE = { es: 'Pesas terminadas. Ahora cardio suave.', en: 'Weights done. Now easy cardio.', pt: 'Musculação concluída. Agora cardio leve.' };
  const LG = () => (typeof LANG !== 'undefined' && TT[LANG] ? LANG : 'es');
  const T = (k, o) => { let s = TT[LG()][k] != null ? TT[LG()][k] : TT.es[k]; if (typeof s !== 'string') return s; if (o) Object.keys(o).forEach(x => { s = s.split('{' + x + '}').join(o[x]); }); return s; };
  window.hpT64 = T;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = v => { try { return fmtN(v); } catch (e) { return String(v); } };
  const user = () => (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null;
  const todayISO = () => { try { return getTodayISO(); } catch (e) { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } };
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const CS = {
    get(k, d) { if (!user()) return d; try { const v = cloudStore.getItem(k + '_' + user()); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { if (!user() || !window._hpCloudLoaded) return; try { cloudStore.setItem(k + '_' + user(), JSON.stringify(v)); } catch (e) { console.warn(e); } }
  };
  const CARDIO_RX = /cardio|caminata|caminadora|bici|elíptica|eliptica|liss/i;
  const isCardio = n => CARDIO_RX.test(String(n || ''));
  const selDk = () => { const s = $('select-day'); return s ? s.value : ''; };

  // ---------- plan de cardio: sale del objetivo de tu fase (Dieta), no se inventa ----------
  function plan() {
    let u = {}, tg = null; try { u = getUsersDB()[user()] || {}; tg = computeTargets(u); } catch (e) {}
    const txt = String((tg && tg.cardio) || '');
    let n = 3, min = 20;
    const m = /(\d+)(?:\s*[-–]\s*(\d+))?\s*[×x]\s*(\d+)(?:\s*[-–]\s*\d+)?\s*min/i.exec(txt);
    if (m) { n = +(m[2] || m[1]); min = +m[3]; }
    let ph = ''; try { const s = getSettings(); ph = s.phase && PHASES[s.phase] ? tc(PHASES[s.phase].label) : ''; } catch (e) {}
    let age = null; try { age = u.birthdate ? calculateAge(u.birthdate) : parseFloat(u.age); } catch (e) {}
    if (!(age > 10 && age < 100)) age = null;
    return { n, min, txt, ph, kcal: tg && tg.kcal, age };
  }
  function hr(age) { if (!age) return null; const mx = 220 - Math.round(age); return { mx, lo: Math.round(mx * 0.6), hi: Math.round(mx * 0.7), age: Math.round(age) }; }

  // ---------- registro (nube): {log: {fecha: minutos}} ----------
  const getLog = () => CS.get('hp_cardio', { log: {} }) || { log: {} };
  function weekCount(st) {
    const d = new Date(todayISO() + 'T12:00:00'); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow);
    const from = iso(d); const to = todayISO();
    return Object.keys(st.log || {}).filter(k => k >= from && k <= to && +st.log[k] >= 10).length; // cuenta como sesión desde 10 min
  }
  // ---------- estado de las pesas de hoy (lo que se ve en la pantalla) ----------
  function weights() {
    const box = $('exercises-container'); if (!box) return { n: 0, d: 0, cardioEx: '' };
    let n = 0, d = 0, cardioEx = '';
    box.querySelectorAll('.exercise-card[id^="card_"]').forEach(c => {
      const nm = (c.querySelector('.exercise-title') || {}).textContent || '';
      const m = /^card_(.+)_(\d+)$/.exec(c.id); let raw = '';
      try { const ex = getProgramForUser(getUsersDB()[user()] || {})[m[1]].exercises[+m[2]]; raw = ex.origName || ex.name; } catch (e) {}
      if (isCardio(raw || nm)) { cardioEx = cardioEx || (raw ? (typeof exName === 'function' ? exName(raw) : raw) : nm.trim()); return; }
      if (c.classList.contains('sore-skip')) return;
      n++;
      const rows = c.querySelectorAll('.set-row'), dn = c.querySelectorAll('.set-row.completed-row').length;
      if (c.classList.contains('card-completed') || (rows.length && dn === rows.length)) d++;
    });
    return { n, d, cardioEx };
  }
  function trainingDay() {
    const dk = selDk(); if (!dk) return false;
    try { const day = getProgramForUser(getUsersDB()[user()] || {})[dk]; if (!day || day.recovery || !day.exercises || !day.exercises.length) return false; return day.exercises.some(e => !isCardio(e.origName || e.name)); } catch (e) { return false; }
  }
  window.hpWeightsDone = function () { const w = weights(); return w.n > 0 && w.d >= w.n; };

  // ---------- cronómetro del cardio (hora de fin absoluta: sobrevive a salir de la app) ----------
  const RK = 'hp_cardio_run';
  const run = () => { try { return JSON.parse(localStorage.getItem(RK) || 'null'); } catch (e) { return null; } };
  const setRun = r => { try { r ? localStorage.setItem(RK, JSON.stringify(r)) : localStorage.removeItem(RK); } catch (e) {} };
  const left = r => r ? Math.max(0, Math.round(((r.paused != null ? r.paused : r.end - Date.now())) / 1000)) : 0;
  const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  let tickI = null;
  function tick() {
    const r = run(); const el = $('cd64-time');
    if (!r || r.date !== todayISO()) { clearInterval(tickI); tickI = null; return; }
    const s = left(r); if (el) el.textContent = mmss(s);
    if (s <= 0 && r.paused == null && !r.beeped) { r.beeped = 1; setRun(r); try { playBeep(); } catch (e) {} if (typeof showToast === 'function') showToast('✅ ' + T('finished')); finish(true); }
  }
  function startTick() { if (!tickI) tickI = setInterval(tick, 500); tick(); }
  function tipIfEarly() {
    if (!trainingDay()) return;
    const w = weights(); if (w.n && w.d < w.n && typeof showToast === 'function') showToast('💡 ' + T('tip'));
  }
  function start() {
    const p = plan(); let r = run();
    tipIfEarly();
    if (r && r.date === todayISO() && r.paused != null) { r.end = Date.now() + r.paused; delete r.paused; setRun(r); }
    else if (!r || r.date !== todayISO()) { r = { date: todayISO(), start: Date.now(), end: Date.now() + p.min * 60000, min: p.min }; setRun(r); }
    startTick(); render();
  }
  function pause() { const r = run(); if (!r) return; r.paused = Math.max(0, r.end - Date.now()); setRun(r); render(); }
  function finish(auto) {
    const r = run(); let m = 0;
    if (r && r.date === todayISO()) { const tot = r.min * 60, rem = left(r); m = Math.max(1, Math.round((tot - rem) / 60)); }
    else m = plan().min;
    const st = getLog(); st.log = st.log || {}; st.log[todayISO()] = Math.max(+st.log[todayISO()] || 0, m); CS.set('hp_cardio', st);
    setRun(null); clearInterval(tickI); tickI = null;
    if (!auto && typeof showToast === 'function') showToast(T('done', { m }));
    render();
  }

  // ---------- tarjeta «Cardio suave» después de las pesas ----------
  function render() {
    const tab = $('workout-tab'), box = $('exercises-container'); if (!tab || !box) return;
    let c = $('cardio-card');
    const show = !!user() && trainingDay();
    if (!show) { if (c) c.style.display = 'none'; return; }
    if (!c) {
      c = document.createElement('div'); c.className = 'exercise-card cardio-card'; c.id = 'cardio-card';
      c.innerHTML = '<h2></h2><div class="cd64-body"></div>';
    }
    if (box.nextElementSibling !== c && !(box.nextElementSibling && box.nextElementSibling.classList.contains('ux-ph') && box.nextElementSibling.nextElementSibling === c)) { if (!c.classList.contains('ux-pnl')) box.insertAdjacentElement('afterend', c); }
    c.style.display = '';
    const h2 = c.querySelector(':scope > h2'); if (h2 && h2.textContent !== T('title')) h2.textContent = T('title');
    const p = plan(), H = hr(p.age), st = getLog(), wk = weekCount(st), w = weights(), r = run(), tdy = +((st.log || {})[todayISO()] || 0);
    const running = r && r.date === todayISO();
    let html = '';
    if (w.cardioEx) html += `<p class="cd64-info">${esc(T('inRoutine', { ex: w.cardioEx }))}</p>`;
    else {
      html += `<p class="cd64-st ${w.n && w.d >= w.n ? 'ok' : ''}">${esc(w.n && w.d >= w.n ? T('wDone') : T('wLeft', { d: w.d, n: w.n }))}</p>`;
      html += `<p class="cd64-how">${esc(T('how', { min: p.min }))}</p>`;
      if (H) html += `<p class="cd64-hr">❤️ ${esc(T('hr', H))}</p>`;
      if (tdy) html += `<p class="cd64-ok">${esc(T('done', { m: tdy }))}</p>`;
      html += `<div class="cd64-timer"><div id="cd64-time" class="cd64-time">${mmss(running ? left(r) : p.min * 60)}</div><div class="cd64-btns">
        ${running && r.paused == null ? `<button type="button" class="btn-3d btn-small btn-secondary" data-cd64="pause">${esc(T('pause'))}</button>` : `<button type="button" class="btn-3d btn-small" data-cd64="start">${esc(running ? T('resume') : T('start', { min: p.min }))}</button>`}
        <button type="button" class="btn-3d btn-small btn-secondary" data-cd64="finish">${esc(T('finish'))}</button></div></div>`;
    }
    if (p.txt) html += `<p class="pc-note">${esc(T('planLine', { ph: p.ph || '—', cardio: p.txt }))}</p>`;
    html += `<details class="cd64-why"><summary>${esc(T('whyT'))}</summary>${T('why').map(x => `<p>${esc(x)}</p>`).join('')}<p class="cd64-def">⚖️ ${esc(T('deficit'))}${p.kcal ? ' ' + esc(T('kcal', { k: N(p.kcal), ph: p.ph || '—' })) : ''}</p><button type="button" class="btn-3d btn-small btn-secondary" data-cd64="diet">${esc(T('toDiet'))}</button></details>`;
    const body = c.querySelector('.cd64-body'); if (body._h !== html) { const open = body.querySelector('details[open]'); body.innerHTML = html; body._h = html; if (open) { const d = body.querySelector('details'); if (d) d.open = true; } }
    if (running) startTick();
    c.dataset.week = wk; c.dataset.n = p.n;
  }
  window.hpCardioMeta = function () {
    const c = $('cardio-card'); if (!c) return {};
    const p = plan(), st = getLog(), tdy = +((st.log || {})[todayISO()] || 0), w = weights();
    return { meta: w.cardioEx ? '' : (tdy ? T('today', { m: tdy }) : `${p.min} min`) + ' · ' + T('week', { d: weekCount(st), n: p.n }), badge: tdy >= 10 ? '✓' : '', bcls: tdy >= 10 ? 'ok' : '' };
  };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-cd64]'); if (!b) return;
    const a = b.dataset.cd64;
    if (a === 'start') start(); else if (a === 'pause') pause(); else if (a === 'finish') finish(false);
    else if (a === 'diet') { try { if (window.uxBack && window.uxDepth && window.uxDepth()) window.uxBack(); } catch (x) {} setTimeout(() => { try { const btn = document.querySelector("[onclick*='diet-tab']"); switchTab('diet-tab', btn || document.createElement('button')); } catch (x) {} }, 350); }
  });

  // ---------- calentamiento: 5 min como máximo ----------
  function capWarmup() {
    try { if (typeof warmupTimerRunning !== 'undefined' && !warmupTimerRunning && !warmupTimerStartedOnce && warmupTimerSeconds > 300) { warmupTimerSeconds = 300; updateWarmupTimerDisplay(); } } catch (e) {}
    const d = $('warmup-timer-display'); if (d && d.textContent === '08:00') d.textContent = '05:00';
  }

  // ---------- aviso amable si registrás cardio antes de terminar las pesas ----------
  const prevCSW = window.completeSetWorkflow;
  if (typeof prevCSW === 'function') window.completeSetWorkflow = function (dk, i, s) {
    try {
      const ex = getProgramForUser(getUsersDB()[user()] || {})[dk].exercises[+i];
      if (ex && isCardio(ex.origName || ex.name) && trainingDay()) {
        const exs = getProgramForUser(getUsersDB()[user()] || {})[dk].exercises; const w = weights();
        if (exs.some(e => !isCardio(e.origName || e.name)) && w.n && w.d < w.n && typeof showToast === 'function') setTimeout(() => showToast('💡 ' + T('tip')), 50);
      }
    } catch (e) {}
    const r = prevCSW.apply(this, arguments);
    setTimeout(render, 80);
    return r;
  };
  // ---------- voz al terminar la última serie de pesas (MP3 de edge-tts por la ruta de Web Audio) ----------
  window.hpCardioVoice = function (lastSet) {
    try {
      if (!trainingDay()) return null;
      const w = weights(); if (w.cardioEx) return null;
      if (!(w.n && w.d >= w.n - (lastSet ? 1 : 0))) return null;
      const st = getLog(); if ((st.log || {})[todayISO()]) return null;
      return VOICE[LG()] || VOICE.es;
    } catch (e) { return null; }
  };

  const prevLWD = window.loadWorkoutDay;
  if (typeof prevLWD === 'function') window.loadWorkoutDay = function () {
    const r = prevLWD.apply(this, arguments);
    try { capWarmup(); render(); } catch (e) { console.warn('v64', e); }
    return r;
  };
  const prevSL = window.setLang;
  if (typeof prevSL === 'function') window.setLang = function () { const r = prevSL.apply(this, arguments); try { const b = $('cardio-card'); if (b) { const x = b.querySelector('.cd64-body'); if (x) x._h = ''; } render(); } catch (e) {} return r; };

  const CSS = `
  .cardio-card .cd64-body p{margin:8px 0;font-size:.9rem;line-height:1.45;color:#d4d4d8}
  .cardio-card .cd64-st{padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.05)}
  .cardio-card .cd64-st.ok,.cardio-card .cd64-ok{color:var(--success,#10b981)!important}
  .cardio-card .cd64-info{padding:8px 10px;border-radius:10px;background:rgba(59,130,246,.1)}
  .cardio-card .cd64-timer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04)}
  .cardio-card .cd64-time{font-size:1.6rem;font-weight:800;font-variant-numeric:tabular-nums;color:var(--orange-light,#fb923c)}
  .cardio-card .cd64-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
  .cardio-card .cd64-why{margin-top:10px}
  .cardio-card .cd64-why summary{cursor:pointer;color:var(--orange-light,#fb923c);font-weight:600;font-size:.9rem}
  .cardio-card .cd64-def{padding:8px 10px;border-radius:10px;background:rgba(245,158,11,.1)}`;
  const st = document.createElement('style'); st.id = 'v64-css'; st.textContent = CSS; document.head.appendChild(st);
  // si el cardio estaba corriendo al salir de la app, sigue con el tiempo correcto
  const boot = setInterval(() => { if (user() && window._hpCloudLoaded && $('select-day')) { clearInterval(boot); try { capWarmup(); render(); const r = run(); if (r && r.date === todayISO()) startTick(); else if (r) setRun(null); } catch (e) {} } }, 400);
})();
