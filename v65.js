/* v65 · Hipertrofia Pro
   PDE-15 descanso compacto y arrastrable · PDE-16 días de entrenamiento a elección (Lun–Dom)
   PDE-17 qué hacer si no pudiste entrenar un día · PDE-18 progreso del cálculo con IA
   (PDE-14, la voz en la unidad elegida, está en v63.js → hpU.lbOf) */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const L = () => { try { return LANG === 'en' || LANG === 'pt' ? LANG : 'es'; } catch (e) { return 'es'; } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const user = () => { try { return currentUser || null; } catch (e) { return null; } };
  const TX = {
    es: {
      sd: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], fd: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
      daysBtn: '📅 Días: {d}', daysT: '📅 Tus días de entrenamiento', daysSub: 'Tocá los días que vas a entrenar. Los demás quedan de descanso.',
      week: 'Así queda tu semana', rest: 'Descanso', save: 'Guardar', cancel: 'Cancelar', usual: 'Volver a mis días de siempre ({d})', pick1: 'Elegí al menos 1 día.',
      n1: '1 día: cuerpo completo. Sirve para mantener; para ganar músculo conviene entrenar 2 o más días.', n2: '2 días: cuerpo completo dos veces. Es lo mínimo recomendado para seguir creciendo.',
      nCons: 'Con días seguidos, el orden se arma para no repetir el mismo músculo dos días seguidos.', nKeep: 'Tus ejercicios fijos de estos días se guardan: si volvés a estos días, vuelven igual.',
      saved: 'Listo: entrenás {d}', back: 'Volviste a tus días de siempre',
      missBtn: '🚫 No pude entrenar hoy', missAsk: '¿Marcar hoy como día sin entrenar? Te sugiero cómo recuperarlo.',
      missT: '🗓️ Entreno perdido', missLead: '{day} {date} tocaba {name} y no hay series registradas. Elegí cómo seguir (sin hacer una sesión doble):',
      missLeadToday: 'Hoy tocaba {name}. Elegí cómo seguir (sin hacer una sesión doble):',
      move: '➡️ Pasarlo al {day}', moveToday: '➡️ Hacerlo hoy', moveD: 'Hacés esa sesión completa en un día libre. {g} llega con al menos 48 h de descanso a su próxima sesión.', moveDn: 'Hacés esa sesión completa en un día libre. {g} llegan con al menos 48 h de descanso a su próxima sesión.', allG: 'Cada músculo', mergeT0: '🔀 Sumar lo clave a otro día', shiftD1: 'Cada sesión pasa un día más tarde: {list}.', shiftNo: 'Sirve solo si el día perdido fue ayer u hoy; para días anteriores conviene seguir normal.',
      merge: '🔀 Sumar lo clave a {days}', mergeD: '{ex}: {n} series en total, repartidas. Ese día y el siguiente no trabajan los mismos músculos.',
      mergeNo: 'No hay un día cercano sin estos músculos que respete 48 h de descanso.', mergeNoFB: 'Con cuerpo completo todos los días trabajan los mismos músculos, así que no conviene sumar.',
      shift: '⏭️ Correr la semana un día', shiftD: 'Cada sesión pasa {k} día(s) más tarde: {list}.', shiftDrop: '{x} no entra esta semana y se salta.',
      skip: '✅ Seguir normal', skipD: 'Un solo día no te hace perder músculo: lo que cuenta es el volumen de la semana.',
      rec: 'Sugerido', why: '¿Por qué?', whyTxt: 'Un entreno perdido no frena tu progreso: el músculo responde al volumen semanal y a la constancia de varias semanas, no a una sola sesión. Juntar dos sesiones en una sube la fatiga y baja la calidad de las series. Si recuperás, hacelo con pocas series duras de los ejercicios clave y dejando unas 48 h entre sesiones del mismo músculo.',
      chosen: 'Elegiste: {o}', undo: 'Deshacer', dietRest: '🍽️ Dieta: el {day} queda con metas de día de descanso.', dietTrain: '🍽️ Dieta: el {day} queda con metas de entrenamiento.',
      todayIs: 'Hoy hacés la sesión del {day} ({name}).', mergedNote: '🔀 Recuperado del {day}: series reducidas.', mergedAt: '{day}: {ex}',
      metaOpen: '{day} · elegí qué hacer', metaDone: '✓ {o}', dropped: 'Se salta: {x}', toastMiss: 'Abajo tenés opciones para recuperarlo',
      tClose: 'Cerrar descanso', tAdd: 'Sumar 30 segundos', tMove: 'Arrastrá para mover el descanso',
      aiT: '✨ Calculando con IA', ai1: 'Analizando…', ai2: 'Calculando macros…', ai3: 'Listo', aiErr: 'No se pudo calcular', aiRetry: 'Reintentar', aiClose: 'Cerrar',
      g: { pecho: 'pecho', espalda: 'espalda', hombros: 'hombros', biceps: 'bíceps', triceps: 'tríceps', cuads: 'cuádriceps', femorales: 'femorales', gluteos: 'glúteos' }, gAnd: ' y '
    },
    en: {
      sd: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], fd: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      daysBtn: '📅 Days: {d}', daysT: '📅 Your training days', daysSub: 'Tap the days you will train. The others are rest days.',
      week: 'Your week', rest: 'Rest', save: 'Save', cancel: 'Cancel', usual: 'Back to my usual days ({d})', pick1: 'Pick at least 1 day.',
      n1: '1 day: full body. Good for maintaining; to build muscle, train 2 or more days.', n2: '2 days: full body twice. The minimum recommended to keep growing.',
      nCons: 'With back-to-back days, the order avoids training the same muscle two days in a row.', nKeep: 'Your fixed exercises for these days are saved: switch back and they return unchanged.',
      saved: 'Done: you train {d}', back: 'Back to your usual days',
      missBtn: "🚫 Couldn't train today", missAsk: 'Mark today as a missed workout? I will suggest how to make it up.',
      missT: '🗓️ Missed workout', missLead: '{day} {date} was {name} and no sets were logged. Choose how to continue (no double session):',
      missLeadToday: 'Today was {name}. Choose how to continue (no double session):',
      move: '➡️ Move it to {day}', moveToday: '➡️ Do it today', moveD: 'Do the full session on a free day. {g} still gets at least 48 h before its next session.', moveDn: 'Do the full session on a free day. {g} still get at least 48 h before their next session.', allG: 'Every muscle', mergeT0: '🔀 Add the key lifts to another day', shiftD1: 'Each session moves one day later: {list}.', shiftNo: 'Only works if the missed day was yesterday or today; for older days, carry on.',
      merge: '🔀 Add the key lifts to {days}', mergeD: '{ex}: {n} sets in total, split up. That day and the next do not train the same muscles.',
      mergeNo: 'No nearby day avoids these muscles while keeping 48 h of rest.', mergeNoFB: 'With full body, every session trains the same muscles, so adding is not a good idea.',
      shift: '⏭️ Push the week back a day', shiftD: 'Each session moves {k} day(s) later: {list}.', shiftDrop: '{x} does not fit this week and is skipped.',
      skip: '✅ Carry on', skipD: 'One day will not cost you muscle: weekly volume matters more.',
      rec: 'Suggested', why: 'Why?', whyTxt: 'One missed workout does not stall progress: muscle responds to weekly volume and consistency over weeks, not to a single session. Cramming two sessions into one raises fatigue and lowers set quality. If you make it up, use a few hard sets of the key lifts and leave about 48 h between sessions for the same muscle.',
      chosen: 'You chose: {o}', undo: 'Undo', dietRest: '🍽️ Diet: {day} uses rest-day targets.', dietTrain: '🍽️ Diet: {day} uses training-day targets.',
      todayIs: "Today you do {day}'s session ({name}).", mergedNote: '🔀 Made up from {day}: reduced sets.', mergedAt: '{day}: {ex}',
      metaOpen: '{day} · choose what to do', metaDone: '✓ {o}', dropped: 'Skipped: {x}', toastMiss: 'Options to make it up are below',
      tClose: 'Close rest timer', tAdd: 'Add 30 seconds', tMove: 'Drag to move the rest timer',
      aiT: '✨ Calculating with AI', ai1: 'Analyzing…', ai2: 'Calculating macros…', ai3: 'Done', aiErr: 'Could not calculate', aiRetry: 'Retry', aiClose: 'Close',
      g: { pecho: 'chest', espalda: 'back', hombros: 'shoulders', biceps: 'biceps', triceps: 'triceps', cuads: 'quads', femorales: 'hamstrings', gluteos: 'glutes' }, gAnd: ' and '
    },
    pt: {
      sd: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'], fd: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
      daysBtn: '📅 Dias: {d}', daysT: '📅 Seus dias de treino', daysSub: 'Toque os dias em que vai treinar. Os outros ficam de descanso.',
      week: 'Sua semana', rest: 'Descanso', save: 'Salvar', cancel: 'Cancelar', usual: 'Voltar aos meus dias de sempre ({d})', pick1: 'Escolha pelo menos 1 dia.',
      n1: '1 dia: corpo inteiro. Serve para manter; para ganhar músculo, treine 2 dias ou mais.', n2: '2 dias: corpo inteiro duas vezes. É o mínimo recomendado para continuar crescendo.',
      nCons: 'Com dias seguidos, a ordem evita repetir o mesmo músculo dois dias seguidos.', nKeep: 'Seus exercícios fixos destes dias ficam salvos: se voltar a estes dias, voltam iguais.',
      saved: 'Pronto: você treina {d}', back: 'Você voltou aos seus dias de sempre',
      missBtn: '🚫 Não pude treinar hoje', missAsk: 'Marcar hoje como dia sem treino? Eu sugiro como recuperar.',
      missT: '🗓️ Treino perdido', missLead: '{day} {date} era {name} e não há séries registradas. Escolha como seguir (sem sessão dupla):',
      missLeadToday: 'Hoje era {name}. Escolha como seguir (sem sessão dupla):',
      move: '➡️ Passar para {day}', moveToday: '➡️ Fazer hoje', moveD: 'Você faz a sessão completa num dia livre. {g} ainda tem pelo menos 48 h antes da próxima sessão.', moveDn: 'Você faz a sessão completa num dia livre. {g} ainda têm pelo menos 48 h antes da próxima sessão.', allG: 'Cada músculo', mergeT0: '🔀 Somar o principal a outro dia', shiftD1: 'Cada sessão passa um dia mais tarde: {list}.', shiftNo: 'Só serve se o dia perdido foi ontem ou hoje; para dias anteriores, siga normal.',
      merge: '🔀 Somar o principal a {days}', mergeD: '{ex}: {n} séries no total, divididas. Esse dia e o seguinte não treinam os mesmos músculos.',
      mergeNo: 'Não há um dia próximo sem esses músculos que respeite 48 h de descanso.', mergeNoFB: 'No corpo inteiro todas as sessões treinam os mesmos músculos, então não convém somar.',
      shift: '⏭️ Atrasar a semana um dia', shiftD: 'Cada sessão passa {k} dia(s) mais tarde: {list}.', shiftDrop: '{x} não cabe nesta semana e fica de fora.',
      skip: '✅ Seguir normal', skipD: 'Um só dia não faz você perder músculo: o que conta é o volume da semana.',
      rec: 'Sugerido', why: 'Por quê?', whyTxt: 'Um treino perdido não trava seu progresso: o músculo responde ao volume semanal e à constância ao longo das semanas, não a uma sessão. Juntar duas sessões numa só aumenta a fadiga e piora a qualidade das séries. Se for recuperar, faça poucas séries duras dos exercícios principais e deixe cerca de 48 h entre sessões do mesmo músculo.',
      chosen: 'Você escolheu: {o}', undo: 'Desfazer', dietRest: '🍽️ Dieta: {day} fica com metas de dia de descanso.', dietTrain: '🍽️ Dieta: {day} fica com metas de treino.',
      todayIs: 'Hoje você faz a sessão de {day} ({name}).', mergedNote: '🔀 Recuperado de {day}: séries reduzidas.', mergedAt: '{day}: {ex}',
      metaOpen: '{day} · escolha o que fazer', metaDone: '✓ {o}', dropped: 'Fica de fora: {x}', toastMiss: 'Abaixo há opções para recuperar',
      tClose: 'Fechar descanso', tAdd: 'Somar 30 segundos', tMove: 'Arraste para mover o descanso',
      aiT: '✨ Calculando com IA', ai1: 'Analisando…', ai2: 'Calculando macros…', ai3: 'Pronto', aiErr: 'Não foi possível calcular', aiRetry: 'Tentar de novo', aiClose: 'Fechar',
      g: { pecho: 'peito', espalda: 'costas', hombros: 'ombros', biceps: 'bíceps', triceps: 'tríceps', cuads: 'quadríceps', femorales: 'posteriores', gluteos: 'glúteos' }, gAnd: ' e '
    }
  };
  const T = (k, o) => { const v = (TX[L()] || TX.es)[k]; if (typeof v !== 'string') return v; return o ? v.replace(/\{(\w+)\}/g, (m, x) => o[x] != null ? o[x] : m) : v; };
  const toast = m => { try { showToast(m); } catch (e) {} };
  const tcx = s => { try { return tc(s); } catch (e) { return s; } };

  // ---------- fechas (hora local) ----------
  const dOf = s => new Date(s + 'T12:00:00');
  const isoOf = d => { try { return hpLocalISO(d); } catch (e) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } };
  const today = () => { try { return getTodayISO(); } catch (e) { return isoOf(new Date()); } };
  const add = (s, n) => { const d = dOf(s); d.setDate(d.getDate() + n); return isoOf(d); };
  const diff = (a, b) => Math.round((dOf(b) - dOf(a)) / 864e5);
  const wIdx = s => (dOf(s).getDay() + 6) % 7;
  const dkOf = s => WEEKDAYS[wIdx(s)];
  const wkOf = s => { try { return getISOWeek(dOf(s)); } catch (e) { return ''; } };
  const sd = dk => T('sd')[WEEKDAYS.indexOf(dk)] || dk, fd = dk => T('fd')[WEEKDAYS.indexOf(dk)] || dk;
  const dm = s => { const d = dOf(s); return d.getDate() + '/' + (d.getMonth() + 1); };

  // =====================================================================
  // PDE-16 · DÍAS DE ENTRENAMIENTO A ELECCIÓN
  // =====================================================================
  Object.keys(SPLITS).forEach(k => { if (!SPLITS[k][1]) SPLITS[k][1] = ['FB']; if (!SPLITS[k][2]) SPLITS[k][2] = ['FB', 'FB']; });
  const DEF = n => (FREQ_SCHEDULE[n] || []).slice();
  const isCustom = s => !!(s && s.days && s.days.length);
  const curDays = s => { s = s || getSettings(); return isCustom(s) ? s.days.slice() : DEF(s.frequency); };
  const sigFor = s => { const u = getUsersDB()[user()] || {}; return [planKey(u.goal), s.frequency, s.phase].join('|') + (isCustom(s) ? '|' + s.days.join(',') : ''); };
  const IGN = { abs: 1, calves: 1, forearms: 1 };
  const tMus = ty => ((DAY_TYPES[ty] || {}).m || []).filter(m => !IGN[m]);
  function adjCost(order, days, musOf) {
    if (days.length < 2) return 0; const ix = days.map(d => WEEKDAYS.indexOf(d)); let c = 0;
    for (let i = 0; i < days.length; i++) { const j = (i + 1) % days.length; if ((ix[j] - ix[i] + 7) % 7 !== 1) continue; const a = musOf(order[i]), b = musOf(order[j]); c += a.filter(m => b.includes(m)).length; }
    return c;
  }
  function perms(a) { if (a.length <= 1) return [a.slice()]; const out = [], seen = new Set(); a.forEach((x, i) => { if (seen.has(x)) return; seen.add(x); perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => out.push([x].concat(p))); }); return out; }
  // reparto de los días elegidos: el mismo músculo no se repite en días seguidos (si se puede)
  function bestTypes(split, days) {
    const n = days.length, base = SPLITS[split][Math.min(n, 6)].slice();
    const cands = [base]; if (n === 3) cands.push(['U', 'L', 'FB'], ['PUSH', 'PULL', 'LEGS']); if (n === 2) cands.push(['U', 'L']);
    let best = base, bs = Infinity;
    cands.forEach((c, ci) => perms(c).forEach((p, pi) => { const sc = adjCost(p, days, tMus) * 1000 + ci * 100 + Math.min(pi, 99); if (sc < bs) { bs = sc; best = p; } }));
    return best;
  }
  const exMus = d => ((d && d.exercises) || []).map(e => e.muscle).filter(m => m && !IGN[m]);
  const relabel = (title, dk) => String(title || '').replace(/^[^:]*:/, () => { try { return upper(tcx(WEEKDAY_LABEL[dk])) + ':'; } catch (e) { return WEEKDAY_LABEL[dk] + ':'; } });
  const prevBP = window.buildProgram;
  window.buildProgram = function (u, s) {
    if (!isCustom(s)) return prevBP.apply(this, arguments);
    const days = WEEKDAYS.filter(d => s.days.includes(d)), n = days.length, goal = planKey((u || {}).goal), cp = CATEGORY_PLAN[goal];
    const s2 = Object.assign({}, s, { frequency: n });
    if (goal === 'open' && n === 5 && typeof buildOpen5 === 'function') { // Open: Empuje/Tirón/Piernas/Superior/Inferior en el orden de tus días
      const r = prevBP.call(this, u, s2), O5 = WEEKDAYS.slice(0, 5);
      let rot = 0, bc = Infinity; for (let k = 0; k < 5; k++) { const order = days.map((_, j) => O5[(j - k + 5) % 5]); const c = adjCost(order, days, ok => exMus(r.program[ok])); if (c < bc) { bc = c; rot = k; } }
      const prog = {}, sched = O5.map((_, i) => days[(i + rot) % 5]);
      O5.forEach((ok, i) => { const d = r.program[ok]; if (d) prog[sched[i]] = Object.assign({}, d, { title: relabel(d.title, sched[i]) }); });
      return Object.assign({}, r, { program: prog, schedule: sched, custom: true });
    }
    const split = cp.split, k = Math.min(n, 6), keepS = FREQ_SCHEDULE[n], keepT = SPLITS[split][k];
    try { FREQ_SCHEDULE[n] = days; SPLITS[split][k] = bestTypes(split, days); const r = prevBP.call(this, u, s2); r.schedule = days.slice(); r.custom = true; return r; }
    finally { FREQ_SCHEDULE[n] = keepS; SPLITS[split][k] = keepT; }
  };
  // ejercicios fijos por día: al cambiar de días se archivan y al volver se recuperan tal cual
  const ARK = () => `hp_daylocks_${user()}`;
  const arch = () => { try { return JSON.parse(cloudStore.getItem(ARK()) || '{}') || {}; } catch (e) { return {}; } };
  const prevDL = window.hpDayLock;
  if (typeof prevDL === 'function') window.hpDayLock = function () {
    try {
      if (window._hpCloudLoaded && user()) {
        const lk = getDayLock(), sig = hpLockSig();
        if (lk.sig && lk.sig !== sig) {
          const A = arch(); if (lk.days && Object.keys(lk.days).length) A[lk.sig] = { days: lk.days, cycle: lk.cycle, at: lk.at || new Date().toISOString() };
          const bk = A[sig]; if (bk && bk.days) saveDayLock(Object.assign({}, lk, { sig, days: bk.days, cycle: bk.cycle || lk.cycle }));
          Object.keys(A).sort((a, b) => String(A[b].at).localeCompare(String(A[a].at))).slice(8).forEach(k => delete A[k]);
          cloudStore.setItem(ARK(), JSON.stringify(A));
        }
      }
    } catch (e) { console.warn('v65 lock', e); }
    return prevDL.apply(this, arguments);
  };
  // las series de esta semana registradas con otros días no aparecen en la rutina nueva (no se borran)
  function sigAt(lg, t) { const e = lg.find(x => x.at > t); return e ? e.from : null; }
  const prevGS = window.getSavedSetData;
  if (typeof prevGS === 'function') window.getSavedSetData = function (dk, i, sn) {
    const r = prevGS.apply(this, arguments);
    try {
      if (r && (r.weight !== '' || r.reps !== '' || r.completed)) {
        const lg = (getSettings().daysLog || []); if (lg.length) {
          const raw = JSON.parse(cloudStore.getItem(`gym_log_${user()}_${dk}_${i}_${sn}`) || 'null');
          const sg = raw && raw.date ? sigAt(lg, raw.date) : null; if (sg && sg !== hpLockSig()) return { weight: '', reps: '', completed: false };
        }
      }
    } catch (e) {}
    return r;
  };
  function applyDays(days, quiet) {
    const s = getSettings(); days = WEEKDAYS.filter(d => days.includes(d)); const n = days.length; if (!n) return;
    const before = sigFor(s);
    if (s.freqBase == null && !isCustom(s)) s.freqBase = s.frequency; // tus días de siempre (para volver con un toque)
    const def = DEF(n), same = def.length === n && def.every((d, i) => d === days[i]);
    s.frequency = n; if (same) delete s.days; else s.days = days;
    s.daysAt = new Date().toISOString();
    const after = sigFor(s); if (after !== before) s.daysLog = (s.daysLog || []).concat([{ at: s.daysAt, from: before, to: after }]).slice(-12);
    if (!isCustom(s) && s.freqBase === n) delete s.freqBase;
    saveSettings(s);
    try { localStorage.setItem('hp_days_v65', JSON.stringify({ email: user(), days: isCustom(s) ? s.days : null, n, at: s.daysAt })); } catch (e) {}
    window.hpMissVer = (window.hpMissVer || 0) + 1;
    try { refreshAll(); } catch (e) { console.warn(e); }
    if (!quiet) toast(T('saved', { d: days.map(sd).join(' · ') }));
  }
  window.hpApplyDays = applyDays;
  // copia local: si el guardado en la nube no llegó (sin señal), se reaplica al abrir
  let reconciled = false;
  function reconcile() {
    if (reconciled || !window._hpCloudLoaded || !user()) return; reconciled = true;
    try {
      const m = JSON.parse(localStorage.getItem('hp_days_v65') || 'null'); const s = getSettings();
      if (m && m.email === user() && m.at && (!s.daysAt || m.at > s.daysAt)) { const want = m.days || DEF(m.n); if (want.length && want.join() !== curDays(s).join()) applyDays(want, true); }
    } catch (e) {}
  }
  // --- hoja de días ---
  let sel = null;
  function previewProg(days) {
    const u = getUsersDB()[user()] || {}, s = Object.assign({}, getSettings(), { frequency: days.length });
    const def = DEF(days.length); if (def.join() === days.join()) delete s.days; else s.days = days;
    try { return window.buildProgram(u, s).program; } catch (e) { return {}; }
  }
  function sheetHTML() {
    const s = getSettings(), days = WEEKDAYS.filter(d => sel.includes(d));
    const pills = WEEKDAYS.map(d => `<button type="button" class="v65-dp${sel.includes(d) ? ' on' : ''}" aria-pressed="${sel.includes(d)}" data-v65d="${d}">${esc(sd(d))}</button>`).join('');
    let pv = ''; if (days.length) { const pr = previewProg(days); pv = WEEKDAYS.map(d => `<li class="${pr[d] && !pr[d].recovery ? '' : 'v65-rest'}"><b>${esc(sd(d))}</b><span>${esc(pr[d] ? (pr[d].recovery ? T('rest') + ' · ' + pr[d].short : pr[d].short) : T('rest'))}</span></li>`).join(''); }
    const ix = days.map(d => WEEKDAYS.indexOf(d)), cons = ix.some((x, i) => ix.includes((x + 1) % 7) && days.length > 1 && days.length < 7);
    const notes = [days.length === 1 ? T('n1') : '', days.length === 2 ? T('n2') : '', cons && days.length <= 6 ? T('nCons') : ''].filter(Boolean);
    const usual = s.freqBase != null && (isCustom(s) || s.freqBase !== s.frequency) ? DEF(s.freqBase) : null;
    return `<div class="v65-box" role="dialog" aria-modal="true" aria-labelledby="v65-dt"><h3 id="v65-dt">${esc(T('daysT'))}</h3><p class="v65-sub">${esc(T('daysSub'))}</p>
      <div class="v65-dps">${pills}</div>
      ${days.length ? `<p class="v65-wk">${esc(T('week'))}</p><ul class="v65-pv">${pv}</ul>` : `<p class="v65-warn">${esc(T('pick1'))}</p>`}
      ${notes.length ? `<details class="v65-notes"><summary>ℹ️ ${esc(T('why'))}</summary>${notes.concat([T('nKeep')]).map(x => `<p>${esc(x)}</p>`).join('')}</details>` : ''}
      ${usual && usual.length ? `<button type="button" class="v65-link" data-v65a="usual">${esc(T('usual', { d: usual.map(sd).join(' · ') }))}</button>` : ''}
      <div class="v65-btns"><button type="button" class="btn-3d btn-secondary btn-small" data-v65a="cancel">${esc(T('cancel'))}</button><button type="button" class="btn-3d btn-small" data-v65a="save" ${days.length ? '' : 'disabled'}>${esc(T('save'))}</button></div></div>`;
  }
  function openSheet() {
    sel = curDays(); let ov = $('v65-sheet');
    if (!ov) { ov = document.createElement('div'); ov.id = 'v65-sheet'; ov.className = 'v65-ov'; document.body.appendChild(ov); ov.addEventListener('click', e => { if (e.target === ov) closeSheet(); }); }
    ov.innerHTML = sheetHTML(); ov.style.display = 'flex'; document.body.classList.add('sheet-open');
    try { history.pushState({ v65: 'days' }, ''); ov._hist = true; } catch (e) {}
    const f = ov.querySelector('.v65-dp'); if (f) f.focus();
  }
  function closeSheet(fromPop) { const ov = $('v65-sheet'); if (!ov || ov.style.display === 'none') return; ov.style.display = 'none'; document.body.classList.remove('sheet-open'); if (ov._hist && !fromPop) { ov._hist = false; try { history.back(); } catch (e) {} } ov._hist = false; }
  window.addEventListener('popstate', () => closeSheet(true));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheet(); closeAi(); } });
  document.addEventListener('click', e => {
    const p = e.target.closest && e.target.closest('[data-v65d]');
    if (p) { const d = p.dataset.v65d; sel = sel.includes(d) ? sel.filter(x => x !== d) : sel.concat([d]); const ov = $('v65-sheet'); ov.innerHTML = sheetHTML(); const b = ov.querySelector(`[data-v65d="${d}"]`); if (b) b.focus(); return; }
    const a = e.target.closest && e.target.closest('[data-v65a]'); if (!a) return;
    const act = a.dataset.v65a;
    if (act === 'days') openSheet();
    else if (act === 'cancel') closeSheet();
    else if (act === 'save') { const d = sel.slice(); closeSheet(); if (d.join() !== curDays().join() || d.length !== curDays().length) applyDays(d); }
    else if (act === 'usual') { const s = getSettings(); closeSheet(); applyDays(DEF(s.freqBase || s.frequency), true); toast(T('back')); }
    else if (act === 'missToday') markToday();
  });

  // =====================================================================
  // PDE-17 · NO PUDE ENTRENAR: CÓMO RECUPERARLO
  // =====================================================================
  const FAM = { chest: 'push', upper_chest: 'push', front_delt: 'push', side_delt: 'push', triceps: 'push', lats: 'pull', midback: 'pull', rear_delt: 'pull', biceps: 'pull', quads: 'legs', hams: 'legs', glutes: 'legs', abductors: 'legs' };
  const GRP = { chest: 'pecho', upper_chest: 'pecho', lats: 'espalda', midback: 'espalda', front_delt: 'hombros', side_delt: 'hombros', rear_delt: 'hombros', biceps: 'biceps', triceps: 'triceps', quads: 'cuads', hams: 'femorales', glutes: 'gluteos', abductors: 'gluteos' };
  const MK = () => `hp_missed_${user()}`;
  const mGet = () => { try { const v = JSON.parse(cloudStore.getItem(MK()) || '{}') || {}; v.items = v.items || {}; v.manual = v.manual || {}; return v; } catch (e) { return { items: {}, manual: {} }; } };
  function mSet(v) {
    const lim = add(today(), -14); Object.keys(v.items).forEach(k => { if (k < lim) delete v.items[k]; }); Object.keys(v.manual).forEach(k => { if (k < lim) delete v.manual[k]; });
    if (!window._hpCloudLoaded) return; cloudStore.setItem(MK(), JSON.stringify(v)); window.hpMissVer = (window.hpMissVer || 0) + 1;
  }
  const plan = () => { try { return getPlan(); } catch (e) { return { program: {} }; } };
  const isTrainDk = (pr, dk) => !!(dk && pr[dk] && !pr[dk].recovery && (pr[dk].exercises || []).length);
  function baseDk(iso, pr) { pr = pr || plan().program; const lg = getSettings().daysLog || []; const sg = lg.length ? sigAt(lg, new Date(iso + 'T23:59:59').toISOString()) : null; if (sg && sg !== hpLockSig()) return null; /* ese día tenías otros días de entrenamiento */ const dk = dkOf(iso); return isTrainDk(pr, dk) ? dk : null; }
  // calendario efectivo: el plan base + lo que elegiste para los días perdidos (solo esos días)
  function effMap(skipM) {
    const st = mGet(), map = {}, pr = plan().program;
    Object.keys(st.items).sort().forEach(M => {
      if (M === skipM) return; const r = st.items[M]; if (!r || !r.opt) return;
      map[M] = null;
      if (r.opt === 'move' && r.moveTo && isTrainDk(pr, r.dk)) map[r.moveTo] = r.dk;
      if (r.opt === 'shift' && r.shift) Object.keys(r.shift).forEach(x => { const v = r.shift[x]; map[x] = v && isTrainDk(pr, v) ? v : null; });
    });
    return map;
  }
  function effDk(iso, map, pr) { map = map || effMap(); pr = pr || plan().program; if (Object.prototype.hasOwnProperty.call(map, iso)) return map[iso]; const dk = dkOf(iso); return isTrainDk(pr, dk) ? dk : null; }
  window.hpEffDay = iso => effDk(iso || today());
  function trainedSet() {
    const out = new Set(); const u = user(); if (!u) return out;
    try { (JSON.parse(cloudStore.getItem(`gym_workout_history_${u}`) || '[]') || []).forEach(r => { if (r && r.date) out.add(String(r.date).slice(0, 10)); }); } catch (e) {}
    try { const pre = `gym_log_${u}_`; for (const [k, v] of dataCache) { if (!k.startsWith(pre)) continue; try { const o = typeof v === 'string' ? JSON.parse(v) : v; if (o && o.date) out.add(isoOf(new Date(o.date))); } catch (e) {} } } catch (e) {}
    return out;
  }
  function soreSt() { try { return JSON.parse(cloudStore.getItem(`hp_sore_${user()}`) || '{}') || {}; } catch (e) { return {}; } }
  const soreHandled = iso => { const r = (soreSt().d || {})[iso]; return !!(r && (r.act === 'move' || r.act === 'active')); };
  const soreBlocks = (groups, iso) => { const st = soreSt(); return groups.some(g => { const r = (st.rest || {})[g]; const m = ((st.d || {})[iso] || {}).m || {}; return (r && r.until >= iso && r.from < iso) || m[g] === 2; }); };
  const famOf = (pr, dk) => { const s = new Set(); ((pr[dk] || {}).exercises || []).forEach(e => { if (!e.finisher && !e.merged && FAM[e.muscle]) s.add(FAM[e.muscle]); }); return s; };
  const grpOf = (pr, dk) => { const s = []; ((pr[dk] || {}).exercises || []).forEach(e => { const g = GRP[e.muscle]; if (g && !e.finisher && !s.includes(g)) s.push(g); }); return s; };
  const ovl = (a, b) => [...a].some(x => b.has(x));
  function detect() {
    if (!user() || !window._hpCloudLoaded) return null;
    const td = today(), st = mGet(), pr = plan().program, tr = trainedSet();
    if (st.manual[td] && !tr.has(td)) { const dk = effDk(td, effMap(td), pr); if (dk) return { M: td, dk, manual: true }; }
    let last = null; for (let i = 0; i <= 21; i++) { const x = add(td, -i); if (tr.has(x)) { last = x; break; } }
    if (!last) return null; // sin historial reciente: no molestamos
    for (let i = 1; i <= 7; i++) {
      const x = add(td, -i); if (x <= last) break; if (soreHandled(x) || st.manual[x]) continue;
      const map = effMap(x); const dk = Object.prototype.hasOwnProperty.call(map, x) ? map[x] : baseDk(x, pr);
      if (dk && isTrainDk(pr, dk)) return { M: x, dk };
    }
    return null;
  }
  // opciones con evidencia: mover a un día libre, sumar lo clave (series reducidas), correr la semana o seguir
  function options(m) {
    const td = today(), pr = plan().program, map = effMap(m.M), famM = famOf(pr, m.dk), gM = grpOf(pr, m.dk);
    map[m.M] = null;
    const start = m.M >= td ? add(td, 1) : td;
    const eff = x => effDk(x, map, pr);
    const hits = x => { const d = eff(x); return !!d && ovl(famOf(pr, d), famM); };
    // mover
    let moveTo = null;
    for (let r = start, i = 0; i < 7; i++, r = add(r, 1)) {
      if (eff(r)) continue;
      let P = null; for (let j = 1; j <= 7; j++) { const x = add(r, -j); if (x !== m.M && hits(x)) { P = x; break; } }
      let N = null; for (let j = 1; j <= 10; j++) { const x = add(r, j); if (hits(x)) { N = x; break; } }
      if ((!P || diff(P, r) >= 2) && (!N || diff(r, N) >= 2) && !soreBlocks(gM, r)) { moveTo = r; break; }
    }
    // sumar lo clave
    const tg = [];
    for (let x = start, i = 0; i < 7 && tg.length < 2; i++, x = add(x, 1)) {
      const d = eff(x); if (!d || ovl(famOf(pr, d), famM) || famM.size === 0) continue;
      if (hits(add(x, -1)) || hits(add(x, 1))) continue; if (soreBlocks(gM, x)) continue; tg.push(x);
    }
    let picks = [];
    if (tg.length) {
      let src = []; try { src = (prevGPU(getUsersDB()[user()]) || {})[m.dk].exercises || []; } catch (e) { src = (pr[m.dk] || {}).exercises || []; }
      const cand = src.filter(e => !e.finisher && !e.merged && !/cardio|liss/i.test(e.origName || e.name) && GRP[e.muscle]).map((e, i) => ({ e, i })).sort((a, b) => ((b.e.baseMultiplier || 0) - (a.e.baseMultiplier || 0)) || (a.i - b.i));
      const used = new Set(); cand.forEach(c => { const g = GRP[c.e.muscle]; if (picks.length < 3 && !used.has(g)) { used.add(g); picks.push(c.e); } });
    }
    const per = picks.length >= 3 ? 2 : picks.length === 2 ? 3 : 4;
    const merge = {}; picks.forEach((e, i) => { const x = tg.length > 1 ? tg[i % 2] : tg[0]; const c = Object.assign({}, e); delete c.group; delete c.ss; delete c.soreSkip; c.sets = per; c.target = String(e.target || '').replace(/^\s*\d+/, per); c.merged = m.M; c.mergedDk = m.dk; (merge[x] = merge[x] || []).push(c); });
    // correr la semana
    const k = Math.max(1, diff(m.M, start)), end = add(start, 6 - wIdx(start)), shift = {}, moves = [], drop = [];
    const ses = []; for (let x = m.M; x <= end; x = add(x, 1)) { const d = x === m.M ? m.dk : eff(x); if (d) ses.push([x, d]); }
    ses.forEach(([x]) => { shift[x] = null; });
    ses.forEach(([x, d]) => { const y = add(x, k); if (y <= end) { shift[y] = d; moves.push([d, y]); } else drop.push(d); });
    const rec = moveTo ? 'move' : (Object.keys(merge).length ? 'merge' : 'skip');
    return { moveTo, merge, picks, per, shift, moves, drop, k, rec, gM };
  }
  const gList = gs => { const G = T('g'); const a = gs.map(g => G[g] || g); return a.length > 1 ? a.slice(0, -1).join(', ') + T('gAnd') + a[a.length - 1] : (a[0] || ''); };
  const exN = e => tcx(e.name);
  function choose(m, opt) {
    const o = options(m), st = mGet(), r = { dk: m.dk, opt, at: new Date().toISOString() };
    if (opt === 'move') { if (!o.moveTo) return; r.moveTo = o.moveTo; }
    if (opt === 'merge') { if (!Object.keys(o.merge).length) return; r.merge = o.merge; }
    if (opt === 'shift') { if (o.k > 1) return; r.shift = o.shift; r.drop = o.drop; }
    st.items[m.M] = r; mSet(st); after();
  }
  function undo(M) { const st = mGet(); delete st.items[M]; mSet(st); after(); }
  function markToday() {
    const td = today(); if (!effDk(td)) return;
    if (!confirm(T('missAsk'))) return;
    const st = mGet(); st.manual[td] = 1; mSet(st); after(); toast(T('toastMiss'));
    setTimeout(() => { const c = $('miss-card'); if (c) { const h = c.querySelector('.ux-h'); if (h && !c.classList.contains('ux-open')) h.click(); else c.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }, 300);
  }
  function after() { window.hpMissVer = (window.hpMissVer || 0) + 1; try { refreshAll(); } catch (e) { console.warn(e); } render(); }
  function optLabel(r) { if (!r) return ''; if (r.opt === 'move') return r.moveTo === today() ? T('moveToday') : T('move', { day: fd(dkOf(r.moveTo)) }); if (r.opt === 'merge') return T('merge', { days: Object.keys(r.merge || {}).map(x => fd(dkOf(x))).join(' + ') }); return T(r.opt); }
  function relevant(M, r) { const td = today(); const ds = [M, isoOf(new Date(r.at))].concat(r.moveTo ? [r.moveTo] : [], Object.keys(r.merge || {}), Object.keys(r.shift || {})); return ds.some(x => x >= td); }
  function cardState() {
    const m = detect(); const st = mGet();
    if (m && st.items[m.M]) return { m, r: st.items[m.M] };
    if (m) return { m };
    const td = today(); const M = Object.keys(st.items).sort().reverse().find(k => st.items[k] && relevant(k, st.items[k]));
    return M ? { m: { M, dk: st.items[M].dk, manual: M === td }, r: st.items[M] } : null;
  }
  function bodyHTML(cs) {
    const { m, r } = cs, pr = plan().program, name = (pr[m.dk] || {}).short || fd(m.dk), td = today();
    let h = '';
    const tdk = effDk(td); const map = effMap();
    if (Object.prototype.hasOwnProperty.call(map, td) && tdk && tdk !== dkOf(td)) h += `<p class="ms-today">📌 ${esc(T('todayIs', { day: fd(tdk), name: (pr[tdk] || {}).short || '' }))}</p>`;
    if (r) {
      h += `<p class="ms-done">✓ ${esc(T('chosen', { o: optLabel(r) }))}</p>`;
      if (r.opt === 'merge') h += '<ul class="ms-list">' + Object.keys(r.merge).map(x => `<li>${esc(T('mergedAt', { day: fd(dkOf(x)), ex: r.merge[x].map(e => exN(e) + ' ' + e.sets + '×').join(', ') }))}</li>`).join('') + '</ul>';
      if (r.opt === 'shift') { const o = Object.keys(r.shift).filter(x => r.shift[x]).sort(); h += `<p class="ms-sub">${esc(o.map(x => (pr[r.shift[x]] || {}).short + ' → ' + sd(dkOf(x))).join(' · '))}</p>`; if ((r.drop || []).length) h += `<p class="ms-sub">${esc(T('dropped', { x: r.drop.map(d => (pr[d] || {}).short).join(', ') }))}</p>`; }
      h += `<p class="ms-sub">${esc(T('dietRest', { day: fd(dkOf(m.M)) + ' ' + dm(m.M) }))}</p>`;
      if (r.opt === 'move') h += `<p class="ms-sub">${esc(T('dietTrain', { day: fd(dkOf(r.moveTo)) + ' ' + dm(r.moveTo) }))}</p>`;
      h += `<button type="button" class="btn-3d btn-secondary btn-small" data-ms="undo" data-m="${m.M}">↩️ ${esc(T('undo'))}</button>`;
      return h;
    }
    const o = options(m);
    h += `<p class="ms-lead">${esc(m.M === td ? T('missLeadToday', { name }) : T('missLead', { day: fd(dkOf(m.M)), date: dm(m.M), name }))}</p>`;
    const opt = (id, ttl, desc, dis) => `<button type="button" class="ms-opt${o.rec === id ? ' rec' : ''}" data-ms="${id}" data-m="${m.M}" ${dis ? 'disabled aria-disabled="true"' : ''}><b>${esc(ttl)}${o.rec === id ? ` <span class="ms-badge">${esc(T('rec'))}</span>` : ''}</b><small>${esc(desc)}</small></button>`;
    if (o.moveTo) h += opt('move', o.moveTo === td ? T('moveToday') : T('move', { day: fd(dkOf(o.moveTo)) }), (o.gM.length > 3 || o.gM.length < 2 ? T('moveD', { g: o.gM.length > 3 ? T('allG') : gList(o.gM).replace(/^./, c => c.toUpperCase()) }) : T('moveDn', { g: gList(o.gM).replace(/^./, c => c.toUpperCase()) })));
    const mk = Object.keys(o.merge);
    h += opt('merge', mk.length ? T('merge', { days: mk.map(x => fd(dkOf(x))).join(' + ') }) : T('mergeT0'), mk.length ? T('mergeD', { ex: o.picks.map(exN).join(', '), n: o.picks.length * o.per }) : T(famOf(pr, m.dk).size >= 3 ? 'mergeNoFB' : 'mergeNo'), !mk.length);
    h += o.k > 1 ? opt('shift', T('shift'), T('shiftNo'), true) : opt('shift', T('shift'), T('shiftD1', { k: o.k, list: o.moves.map(([d, y]) => ((pr[d] || {}).short || fd(d)) + ' → ' + sd(dkOf(y))).join(', ') }) + (o.drop.length ? ' ' + T('shiftDrop', { x: o.drop.map(d => (pr[d] || {}).short).join(', ') }) : ''));
    h += opt('skip', T('skip'), T('skipD'));
    h += `<details class="ms-why"><summary>${esc(T('why'))}</summary><p>${esc(T('whyTxt'))}</p></details>`;
    return h;
  }
  window.hpMissMeta = function () {
    const cs = cardState(); if (!cs) return {};
    return cs.r ? { meta: T('metaDone', { o: optLabel(cs.r) }), badge: '✓', bcls: 'ok' } : { meta: T('metaOpen', { day: fd(dkOf(cs.m.M)) }), badge: '!', bcls: 'warn' };
  };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-ms]'); if (!b || b.disabled) return;
    const a = b.dataset.ms, M = b.dataset.m;
    if (a === 'undo') return undo(M);
    const cs = cardState(); if (!cs || cs.m.M !== M) return;
    choose(cs.m, a);
  });
  function render() {
    const tab = $('workout-tab'), ds = tab && tab.querySelector(':scope > .day-selector'); if (!tab || !ds || !user()) return;
    // fila: días + «no pude entrenar hoy»
    let row = $('v65-row'); if (!row) { row = document.createElement('div'); row.id = 'v65-row'; row.className = 'v65-row'; ds.insertAdjacentElement('afterend', row); }
    const td = today(), tr = trainedSet(), st = mGet(), tdk = effDk(td);
    const showMiss = !!tdk && !tr.has(td) && !st.manual[td] && !st.items[td];
    const html = `<button type="button" class="v65-pill" data-v65a="days" id="v65-days-btn">${esc(T('daysBtn', { d: curDays().map(sd).join(' · ') }))}</button>${showMiss ? `<button type="button" class="v65-pill v65-ghost" data-v65a="missToday" id="v65-miss-btn">${esc(T('missBtn'))}</button>` : ''}`;
    if (row._h !== html) { row.innerHTML = html; row._h = html; }
    // tarjeta
    const cs = cardState(); let c = $('miss-card');
    if (!cs) { if (c) c.style.display = 'none'; return; }
    if (!c) { c = document.createElement('div'); c.className = 'exercise-card miss-card'; c.id = 'miss-card'; c.innerHTML = '<h2></h2><div class="ms-body"></div>'; }
    if (!c.parentNode || (!c.classList.contains('ux-pnl') && c.nextElementSibling !== ds && !(c.nextElementSibling && c.nextElementSibling.classList.contains('ux-ph')))) { if (!c.classList.contains('ux-pnl')) ds.insertAdjacentElement('beforebegin', c); }
    c.style.display = '';
    const h2 = c.querySelector(':scope > h2'); if (h2 && h2.textContent !== T('missT')) h2.textContent = T('missT');
    const body = c.querySelector('.ms-body'), bh = bodyHTML(cs) + '<!--' + L() + '-->';
    if (body._h !== bh) { const op = !!body.querySelector('details[open]'); body.innerHTML = bh; body._h = bh; if (op) { const d = body.querySelector('details'); if (d) d.open = true; } }
  }
  window.hpV65Render = render;
  // el calendario efectivo manda en: día que se carga hoy, metas de dieta (descanso/entreno) y topes de compensación v62
  const prevDet = window.detectAndSetDay;
  if (typeof prevDet === 'function') window.detectAndSetDay = function () {
    const r = prevDet.apply(this, arguments);
    try {
      const td = today(), map = effMap();
      if (Object.prototype.hasOwnProperty.call(map, td)) { const dk = map[td], s = $('select-day'), key = dk && plan().program[dk] ? dk : 'descanso'; if (s && s.value !== key && Array.from(s.options).some(o => o.value === key)) { s.value = key; loadWorkoutDay(key); } }
    } catch (e) { console.warn('v65 day', e); }
    try { reconcile(); render(); } catch (e) { console.warn('v65 render', e); }
    return r;
  };
  const prevRest = window.hpIsRestDay;
  if (typeof prevRest === 'function') window.hpIsRestDay = function (d) {
    try { if (user() && window._hpCloudLoaded) { const iso = isoOf(d || new Date()), map = effMap(); if (Object.prototype.hasOwnProperty.call(map, iso)) return !map[iso]; } } catch (e) {}
    return prevRest.apply(this, arguments);
  };
  const prevKind = window.hpDayKind;
  if (typeof prevKind === 'function') window.hpDayKind = function (ds) {
    try { if (user() && window._hpCloudLoaded) { const map = effMap(); if (Object.prototype.hasOwnProperty.call(map, ds)) { const dk = map[ds]; if (!dk) return 'rest'; return prevKind.call(this, add('2000-01-03', WEEKDAYS.indexOf(dk))); } } } catch (e) {}
    return prevKind.apply(this, arguments);
  };
  // «sumar lo clave»: se agrega solo la semana de ese día, antes de los remates; el plan base y los ejercicios fijos no se tocan
  const prevGPU = window.getProgramForUser;
  window.getProgramForUser = function () {
    const p = prevGPU.apply(this, arguments);
    try {
      if (!user() || !window._hpCloudLoaded) return p;
      const st = mGet(), td = today(), wk = wkOf(td), addTo = {}; const M = Object.keys(st.items);
      if (!M.length) return p; const map = effMap();
      M.forEach(k => { const r = st.items[k]; if (!r || r.opt !== 'merge' || !r.merge) return; Object.keys(r.merge).forEach(x => { if (x < td || wkOf(x) !== wk) return; const dk = effDk(x, map); if (dk) (addTo[dk] = addTo[dk] || []).push(...r.merge[x]); }); });
      if (!Object.keys(addTo).length) return p;
      const out = Object.assign({}, p);
      Object.keys(addTo).forEach(dk => {
        const d = out[dk]; if (!d || !d.exercises) return; const exs = d.exercises.slice();
        let ins = addTo[dk].filter(x => !exs.some(e => e.name === x.name)).map(x => Object.assign({}, x, { note: T('mergedNote', { day: fd(x.mergedDk || dkOf(x.merged)) }) + (x.note ? ' ' + x.note : '') }));
        if (!ins.length) return;
        try { if (window.hpSoreAdjustDay) ins = window.hpSoreAdjustDay(dk, { exercises: ins }).exercises.filter(e => !e.soreSkip); } catch (e) {}
        let at = exs.findIndex(e => e.finisher || /cardio|liss/i.test(e.origName || e.name)); if (at < 0) at = exs.length;
        // si ya registraste series de los remates esta semana, va al final para no mover esos registros
        try { const wkk = getISOWeek(); for (let i = at; i < exs.length; i++) for (let s = 1; s <= 6; s++) { const v = JSON.parse(cloudStore.getItem(`gym_log_${user()}_${dk}_${i}_${s}`) || 'null'); if (v && v.weekKey === wkk) at = exs.length; } } catch (e) {}
        exs.splice(at, 0, ...ins); out[dk] = Object.assign({}, d, { exercises: exs });
      });
      return out;
    } catch (e) { console.warn('v65 merge', e); return p; }
  };
  const prevLWD = window.loadWorkoutDay;
  if (typeof prevLWD === 'function') window.loadWorkoutDay = function () { const r = prevLWD.apply(this, arguments); try { render(); } catch (e) {} return r; };
  const prevRPC = window.renderPlanControls;
  if (typeof prevRPC === 'function') window.renderPlanControls = function () {
    const r = prevRPC.apply(this, arguments);
    try { const box = $('plan-controls'); if (box && user() && !box.querySelector('#v65-plan-days')) { const ch = box.querySelector('.chips'); const b = document.createElement('button'); b.type = 'button'; b.id = 'v65-plan-days'; b.className = 'v65-pill'; b.dataset.v65a = 'days'; b.textContent = T('daysBtn', { d: curDays().map(sd).join(' · ') }); (ch || box).insertAdjacentElement(ch ? 'afterend' : 'beforeend', b); } } catch (e) {}
    return r;
  };
  const prevSL = window.setLang;
  if (typeof prevSL === 'function') window.setLang = function () { const r = prevSL.apply(this, arguments); try { const row = $('v65-row'); if (row) row._h = ''; render(); timerLabels(); } catch (e) {} return r; };

  // =====================================================================
  // PDE-15 · DESCANSO: PÍLDORA COMPACTA Y ARRASTRABLE
  // =====================================================================
  const POSK = 'hp_timer_pos';
  let drag = null, suppress = 0, nudged = false;
  const tb = () => $('timer-bubble');
  const vis = el => el && getComputedStyle(el).display !== 'none';
  function bnavH() { const b = document.querySelector('.bnav'); return b && getComputedStyle(b).display !== 'none' ? b.getBoundingClientRect().height : 0; }
  function place(x, y) {
    const el = tb(); if (!el) return; const w = el.offsetWidth || 200, h = el.offsetHeight || 48, vw = window.innerWidth, vh = window.innerHeight;
    x = Math.max(6, Math.min(vw - w - 6, x)); y = Math.max(6, Math.min(vh - h - 6, y));
    el.style.left = Math.round(x) + 'px'; el.style.top = Math.round(y) + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto';
  }
  function defPos() { const el = tb(), h = el.offsetHeight || 48; return { x: 12, y: window.innerHeight - bnavH() - h - 14 }; }
  function applyPos() {
    const el = tb(); if (!el || !vis(el)) return; let p = null;
    try { p = JSON.parse(localStorage.getItem(POSK) || 'null'); } catch (e) {}
    const w = el.offsetWidth || 200, h = el.offsetHeight || 48;
    if (p && p.fx != null) place(p.fx * (window.innerWidth - w), p.fy * (window.innerHeight - h)); else { const d = defPos(); place(d.x, d.y); }
  }
  function savePos() { const el = tb(); if (!el) return; const r = el.getBoundingClientRect(); const fx = r.left / Math.max(1, window.innerWidth - r.width), fy = r.top / Math.max(1, window.innerHeight - r.height); try { localStorage.setItem(POSK, JSON.stringify({ fx: Math.max(0, Math.min(1, fx)), fy: Math.max(0, Math.min(1, fy)) })); } catch (e) {} }
  function timerLabels() {
    const el = tb(); if (!el) return;
    const add30 = el.querySelector('[onclick^="addTimerTime"]'), cl = el.querySelector('[onclick^="resetTimer"]');
    if (add30) { if (add30.textContent !== '+30') add30.textContent = '+30'; add30.setAttribute('aria-label', T('tAdd')); add30.classList.add('v65-tb'); }
    if (cl) { cl.removeAttribute('data-i18n'); if (cl.textContent !== '✕') cl.textContent = '✕'; cl.setAttribute('aria-label', T('tClose')); cl.classList.add('v65-tb'); }
    el.setAttribute('aria-label', T('tMove')); el.setAttribute('role', 'group');
  }
  function initTimer() {
    const el = tb(); if (!el || el._v65) return; el._v65 = 1; el.classList.add('v65-pill-timer'); timerLabels();
    el.addEventListener('pointerdown', e => { if (e.button > 0) return; const r = el.getBoundingClientRect(); drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, l: r.left, t: r.top, moved: false }; });
    window.addEventListener('pointermove', e => { // en la ventana: con mouse el puntero sale de la píldora antes de capturarlo
      if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (!drag.moved) { if (Math.hypot(dx, dy) < 6) return; drag.moved = true; try { el.setPointerCapture(e.pointerId); } catch (x) {} el.classList.add('v65-drag'); }
      e.preventDefault(); place(drag.l + dx, drag.t + dy);
    });
    const end = e => { if (!drag || e.pointerId !== drag.id) return; const mv = drag.moved; drag = null; el.classList.remove('v65-drag'); if (mv) { nudged = false; savePos(); suppress = Date.now(); } };
    window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    el.addEventListener('click', e => { if (Date.now() - suppress < 150) { e.stopPropagation(); e.preventDefault(); } }, true);
    let shown = vis(el);
    new MutationObserver(() => { const v = vis(el); if (v && !shown) { timerLabels(); requestAnimationFrame(applyPos); } shown = v; }).observe(el, { attributes: true, attributeFilter: ['style'] });
    if (shown) applyPos();
    window.addEventListener('resize', () => { if (vis(el)) applyPos(); });
    // si estás escribiendo en un campo que queda debajo, el descanso se corre a la otra mitad (sin guardar)
    document.addEventListener('focusin', e => {
      const t = e.target; if (!vis(el) || !t || !t.matches || !t.matches('input, select, textarea')) return;
      setTimeout(() => { const a = t.getBoundingClientRect(), b = el.getBoundingClientRect(); if (a.bottom > b.top - 4 && a.top < b.bottom + 4 && a.right > b.left && a.left < b.right) { nudged = true; const up = a.top + a.height / 2 > window.innerHeight / 2; place(b.left, up ? 64 : window.innerHeight - bnavH() - b.height - 14); } }, 350);
    });
    document.addEventListener('focusout', () => { if (nudged) setTimeout(() => { if (nudged && !(document.activeElement && document.activeElement.matches && document.activeElement.matches('input, select, textarea'))) { nudged = false; applyPos(); } }, 400); });
  }

  // =====================================================================
  // PDE-18 · CALCULAR CON IA: PROGRESO 1 % → 100 %
  // =====================================================================
  let aiTok = null, aiIv = null;
  function aiModal() {
    let m = $('v65-ai'); if (m) return m;
    m = document.createElement('div'); m.id = 'v65-ai'; m.className = 'v65-ov v65-ai'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'v65-ai-t');
    m.innerHTML = `<div class="v65-box v65-aibox"><h3 id="v65-ai-t"></h3><div class="v65-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="1"><i></i></div><div class="v65-airow"><span class="v65-step" aria-live="polite"></span><b class="v65-pct">1%</b></div><div class="v65-btns v65-aibtns"></div></div>`;
    document.body.appendChild(m); return m;
  }
  function aiSet(p, step, err) {
    const m = aiModal(); p = Math.max(1, Math.min(100, Math.round(p)));
    m.querySelector('#v65-ai-t').textContent = T('aiT'); m.querySelector('.v65-bar i').style.width = p + '%'; m.querySelector('.v65-bar').setAttribute('aria-valuenow', p);
    m.querySelector('.v65-pct').textContent = err ? '' : p + '%'; m.querySelector('.v65-step').textContent = step; m.classList.toggle('err', !!err);
  }
  function closeAi() { const m = $('v65-ai'); if (m) m.style.display = 'none'; clearInterval(aiIv); aiIv = null; }
  const prevAI = window.dlAiParse;
  if (typeof prevAI === 'function') window.dlAiParse = async function (img) {
    const tok = {}; aiTok = tok; let done = false, shown = false; const t0 = Date.now(); clearInterval(aiIv);
    const tick = () => { const t = Date.now() - t0, p = 1 + 91 * (1 - Math.exp(-t / 3500)); aiSet(p, p < 30 ? T('ai1') : T('ai2')); };
    const show = () => { const m = aiModal(); m.querySelector('.v65-aibtns').innerHTML = ''; m.style.display = 'flex'; shown = true; tick(); aiIv = setInterval(tick, 90); };
    const tm = setTimeout(() => { if (!done && aiTok === tok) show(); }, 250);
    let thrown = null;
    try { await prevAI.apply(this, arguments); } catch (e) { thrown = e; }
    done = true; clearTimeout(tm); if (aiTok !== tok) return;
    clearInterval(aiIv); aiIv = null;
    let failed = !!thrown; try { failed = failed || !!(dlDraft && dlDraft.error); } catch (e) {}
    const busy = (() => { try { return !dlDraft || dlDraft.loading; } catch (e) { return false; } })();
    if (failed) {
      const m = aiModal(); if (!shown) { m.style.display = 'flex'; shown = true; }
      let msg = ''; try { msg = (dlDraft && dlDraft.error) || ''; } catch (e) {}
      aiSet(100, msg || T('aiErr'), true); m.querySelector('#v65-ai-t').textContent = '⚠️ ' + T('aiErr');
      m.querySelector('.v65-aibtns').innerHTML = `<button type="button" class="btn-3d btn-secondary btn-small" id="v65-ai-close">${esc(T('aiClose'))}</button><button type="button" class="btn-3d btn-small" id="v65-ai-retry">${esc(T('aiRetry'))}</button>`;
      $('v65-ai-close').onclick = closeAi; $('v65-ai-retry').onclick = () => { closeAi(); window.dlAiParse(img); };
      $('v65-ai-retry').focus();
      if (thrown) throw thrown; return;
    }
    if (shown && !busy) { aiSet(100, T('ai3')); setTimeout(() => { if (aiTok === tok) closeAi(); }, 650); }
    else if (shown) closeAi();
  };

  // =====================================================================
  // estilos
  // =====================================================================
  const css = `
  .timer-bubble.v65-pill-timer{display:none;align-items:center;gap:6px;padding:5px 6px 5px 12px;border-radius:999px;text-align:left;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;box-shadow:0 6px 20px rgba(0,0,0,.55);max-width:calc(100vw - 12px)}
  .timer-bubble.v65-pill-timer[style*="block"]{display:flex!important}
  .timer-bubble.v65-pill-timer.v65-drag{cursor:grabbing;opacity:.92;box-shadow:0 10px 28px rgba(0,0,0,.7)}
  .timer-bubble.v65-pill-timer .timer-status{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .timer-bubble.v65-pill-timer .timer-display{font-size:1.3rem;line-height:1;min-width:3.6ch}
  .timer-bubble.v65-pill-timer > div:not(.timer-status):not(.timer-display){display:flex;gap:4px;margin:0!important}
  .timer-bubble.v65-pill-timer .v65-tb,.timer-bubble.v65-pill-timer .voice-tg{min-width:36px;min-height:36px;padding:4px 9px!important;font-size:.85rem!important;border-radius:999px!important;margin:0!important;line-height:1}
  .timer-bubble.v65-pill-timer .voice-tg{font-size:0!important;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);color:inherit}
  .timer-bubble.v65-pill-timer .voice-tg::before{content:'🔇';font-size:.95rem}
  .timer-bubble.v65-pill-timer .voice-tg[aria-pressed="true"]::before{content:'🔊'}
  body:has(.timer-bubble[style*="block"]) .coach-fab{bottom:calc(18px + env(safe-area-inset-bottom))}
  body.has-bnav:has(.timer-bubble[style*="block"]) .coach-fab{bottom:calc(80px + env(safe-area-inset-bottom))}
  body:has(.timer-bubble[style*="block"]) #workout-tab{padding-bottom:110px!important}
  .v65-row{display:flex;flex-wrap:wrap;gap:8px;margin:-4px 0 12px}
  .v65-pill{appearance:none;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:var(--text,#f4f4f5);border-radius:999px;padding:8px 14px;font-size:.88rem;font-weight:600;min-height:40px;cursor:pointer}
  .v65-pill.v65-ghost{background:transparent;color:var(--text-muted,#a1a1aa)}
  #plan-controls .v65-pill{margin:10px 0 2px}
  .v65-ov{position:fixed;inset:0;z-index:10050;background:rgba(0,0,0,.72);display:none;align-items:flex-end;justify-content:center;padding:12px}
  .v65-box{width:100%;max-width:440px;max-height:88vh;overflow:auto;background:var(--surface-elevated,#18181b);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:18px 16px}
  .v65-box h3{margin:0 0 4px;font-size:1.1rem}
  .v65-sub{margin:0 0 12px;color:var(--text-muted,#a1a1aa);font-size:.9rem}
  .v65-dps{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
  .v65-dp{min-height:44px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:transparent;color:inherit;font-weight:700;font-size:.85rem;padding:0;cursor:pointer}
  .v65-dp.on{background:var(--accent,#f97316);border-color:var(--accent,#f97316);color:#111}
  .v65-wk{margin:14px 0 6px;font-weight:700;font-size:.9rem}
  .v65-pv{list-style:none;margin:0;padding:0;display:grid;gap:4px}
  .v65-pv li{display:flex;gap:10px;font-size:.88rem;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.04)}
  .v65-pv li b{min-width:2.6em}
  .v65-pv li.v65-rest{opacity:.55}
  .v65-warn{color:#fbbf24;margin:12px 0 0}
  .v65-notes{margin-top:10px;font-size:.86rem;color:var(--text-muted,#a1a1aa)} .v65-notes p{margin:6px 0}
  .v65-link{display:block;margin:12px 0 0;background:none;border:none;color:var(--accent,#f97316);text-decoration:underline;font-size:.88rem;padding:6px 0;cursor:pointer;text-align:left}
  .v65-btns{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}
  .miss-card .ms-lead{margin:4px 0 10px;font-size:.92rem;line-height:1.4}
  .miss-card .ms-opt{display:block;width:100%;text-align:left;margin:0 0 8px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:inherit;cursor:pointer}
  .miss-card .ms-opt.rec{border-color:var(--accent,#f97316);background:rgba(249,115,22,.08)}
  .miss-card .ms-opt b{display:block;font-size:.95rem} .miss-card .ms-opt small{display:block;margin-top:3px;color:var(--text-muted,#a1a1aa);font-size:.82rem;line-height:1.35}
  .miss-card .ms-opt[disabled]{opacity:.5;cursor:not-allowed}
  .miss-card .ms-badge{font-size:.7rem;padding:2px 7px;border-radius:999px;background:var(--accent,#f97316);color:#111;vertical-align:middle;margin-left:4px}
  .miss-card .ms-done{color:var(--success,#10b981);font-weight:700;margin:4px 0 8px}
  .miss-card .ms-sub,.miss-card .ms-list{font-size:.86rem;color:var(--text-muted,#a1a1aa);margin:4px 0 8px}
  .miss-card .ms-today{padding:8px 10px;border-radius:10px;background:rgba(59,130,246,.12);font-size:.9rem;margin:4px 0 10px}
  .miss-card .ms-why{margin-top:6px;font-size:.86rem} .miss-card .ms-why p{color:var(--text-muted,#a1a1aa);line-height:1.45}
  .ux-bd.warn{background:#f59e0b;color:#111}
  .v65-ai{align-items:center;z-index:10060}
  .v65-aibox{max-width:340px}
  .v65-bar{height:10px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden;margin:14px 0 8px}
  .v65-bar i{display:block;height:100%;width:1%;background:linear-gradient(90deg,var(--accent,#f97316),#fbbf24);border-radius:999px;transition:width .2s linear}
  .v65-ai.err .v65-bar i{background:#ef4444}
  .v65-airow{display:flex;justify-content:space-between;gap:10px;font-size:.9rem;color:var(--text-muted,#a1a1aa)} .v65-pct{color:var(--text,#f4f4f5);font-variant-numeric:tabular-nums}
  .v65-aibtns:empty{display:none}
  @media (prefers-reduced-motion:reduce){.v65-bar i{transition:none}}`;
  const st = document.createElement('style'); st.id = 'v65-css'; st.textContent = css; document.head.appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTimer); else initTimer();
  // por si la nube cargó antes que este archivo
  setTimeout(() => { try { if (user() && window._hpCloudLoaded) { reconcile(); render(); } } catch (e) {} }, 0);
})();
