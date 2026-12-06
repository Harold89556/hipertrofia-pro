/* Hipertrofia Pro · v63
   - El descanso y la pantalla abierta siguen donde estaban al volver a la app (aunque Android la cierre en segundo plano).
   - Chequeo de dolor muscular por músculo antes de entrenar: ajusta la sesión, la mueve o da descanso activo.
   - Límites de carga (500 kg tren inferior / 200 kg torso, de a 5 kg) y unidad kg / lb.
   - Abdomen y antebrazos al final de los días que tienen lugar (sin tocar los ejercicios fijos del ciclo). */
(function () {
  'use strict';
  const LG = () => (typeof LANG !== 'undefined' && (LANG === 'en' || LANG === 'pt')) ? LANG : 'es';
  const TT = {
    es: {
      lim: 'Máximo {m} en {z}. Se carga de a {s}.', zLo: 'tren inferior', zUp: 'torso superior', unit: 'Unidad de peso', unitHint: 'Los kilos se guardan igual; solo cambia cómo los ves y cómo te los dice la voz.', uTip: 'Tocá para cambiar kg / lb',
      sTitle: '🩹 Dolor muscular hoy', sSub: 'Antes de entrenar · 10 segundos', sHow: 'Leve = rigidez que se va con el calentamiento. Fuerte = duele al tocar o al estirar, perdés fuerza o molesta la articulación o el tendón.',
      s0: 'Nada', s1: 'Leve', s2: 'Fuerte', sOk: 'Sin dolor: sesión normal', sNone: 'Elegí cómo llega cada músculo',
      sAdj: '🩹 Sesión ajustada solo por hoy para {m}: carga ~12 % más baja, RIR 2-3, bajadas controladas sin excéntricas pesadas; los básicos con barra o mancuernas pasan a máquina o unilateral. Tus ejercicios fijos del ciclo no cambian.',
      sStrong: '⛔ {m}: dolor fuerte o articular. Ese músculo necesita 24-48 h más de descanso (hasta el {d}).', sWhat: '¿Qué hacemos hoy?',
      sMove: '📅 Pasar la sesión a mañana', sActive: '🚶 Descanso activo hoy (cardio suave + movilidad)', sSkip: '✂️ Entrenar lo demás y saltear {m}', sUndo: '↩️ Volver a la sesión normal',
      sRestTill: 'en descanso hasta el {d}', sSkipped: '🩹 Salteado hoy: {m} con dolor fuerte', sSkipBadge: 'Salteado',
      sMoved: '📅 Sesión pasada a mañana ({d}). Hoy: descanso activo.', sMovedIn: '📅 Hoy toca la sesión que pasaste desde ayer: {s}.', sMovedOrig: 'Tu sesión de hoy ({s}) la podés hacer el próximo día libre desde el selector de día.',
      sActT: '🚶 Descanso activo de hoy', sActL: ['Cardio suave 20-30 min (caminata inclinada o bici, podés hablar sin ahogarte)', 'Movilidad 10 min: cadera, columna torácica y hombros', 'Rodillo o estiramientos suaves en la zona dolorida, sin forzar'], sActN: 'Mañana volvés a revisar cómo llega el músculo.',
      sPumpQ: '🔁 {m} llega con dolor al 2.º estímulo de la semana ({d}) {n} veces seguidas. No es falta de aguante: el volumen o el fallo de la primera sesión es demasiado para repetirlo a las 72 h.',
      sPumpBtn: 'Pasar el {d} a variante de bombeo', sPumpOn: '🔁 {d}: variante de bombeo (máquinas, 10-15 reps, RIR 2, sin llegar al fallo absoluto, ~15 % menos de carga). El día pesado de la semana sigue igual.', sPumpOff: 'Volver al {d} normal', sPumpDis: 'Ahora no',
      sWhyT: '¿Por qué? Lo que hacen los campeones Open', sWhy: ['El consenso entre los Mr. Olympia Open es no entrenar un músculo que al tercer día sigue con agujetas intensas o dolor agudo: el músculo crece fuera del gimnasio, y volver a castigarlo antes de tiempo frena la hipertrofia y sube el riesgo de lesión.', 'Dorian Yates (6 veces Mr. Olympia) dejaba 5 a 7 días entre estímulos del mismo músculo y descansaba si el dolor seguía. Lee Haney (8 veces) resumía: «estimular, no aniquilar»; dolor al tercer día = te pasaste de volumen o intensidad. Jay Cutler y Phil Heath entrenaban cada grupo grande cada 5-7 días y movían la rotación si un músculo seguía fatigado o inflamado.', 'El criterio práctico de los preparadores (como Hany Rambod): molestia leve que se va al calentar → se entrena con ajustes (bombeo, máquinas, unilateral, sin cargas máximas ni excéntricas pesadas). Dolor profundo al tacto, pérdida de fuerza o molestia en articulación o tendón → 24-48 h más de descanso.', 'Si llegás con dolor al segundo estímulo semanal de forma sistemática, es un problema de programación: día 1 pesado (tensión mecánica) y día 2 de bombeo, máquinas y reps controladas sin llegar al fallo absoluto.'],
      sCoach: 'Dolor muscular hoy: {x}', sCoachN: 'sin dolor reportado', sLvl: ['nada', 'leve', 'fuerte'],
      g: { pecho: 'Pecho', espalda: 'Espalda', hombros: 'Hombros', biceps: 'Bíceps', triceps: 'Tríceps', cuads: 'Cuádriceps', femorales: 'Femorales', gluteos: 'Glúteos', gemelos: 'Gemelos', abdomen: 'Abdomen', antebrazos: 'Antebrazos' },
      soreWhy: 'ajustado por dolor leve (−12 %, RIR 2-3)', pumpChip: '🔁 Variante de bombeo: RIR 2, sin fallo absoluto', fin: 'Final', finAbs: 'Abdomen al final', finFa: 'Antebrazos al final'
    },
    en: {
      lim: 'Max {m} for {z}. Loads go up in steps of {s}.', zLo: 'lower body', zUp: 'upper body', unit: 'Weight unit', unitHint: 'Your loads are stored the same way; this only changes how you see them and how the voice says them.', uTip: 'Tap to switch kg / lb',
      sTitle: '🩹 Muscle soreness today', sSub: 'Before training · 10 seconds', sHow: 'Mild = stiffness that goes away with the warm-up. Strong = hurts to touch or stretch, strength loss, or joint/tendon discomfort.',
      s0: 'None', s1: 'Mild', s2: 'Strong', sOk: 'No soreness: normal session', sNone: 'Pick how each muscle feels',
      sAdj: '🩹 Session adjusted for today only for {m}: ~12% lighter load, RIR 2-3, controlled lowering with no heavy eccentrics; barbell and dumbbell compounds switch to a machine or single-side version. Your fixed cycle exercises don\'t change.',
      sStrong: '⛔ {m}: strong or joint pain. That muscle needs 24-48 h more rest (until {d}).', sWhat: 'What do we do today?',
      sMove: '📅 Move the session to tomorrow', sActive: '🚶 Active rest today (easy cardio + mobility)', sSkip: '✂️ Train the rest and skip {m}', sUndo: '↩️ Back to the normal session',
      sRestTill: 'resting until {d}', sSkipped: '🩹 Skipped today: {m} has strong soreness', sSkipBadge: 'Skipped',
      sMoved: '📅 Session moved to tomorrow ({d}). Today: active rest.', sMovedIn: '📅 Today is the session you moved from yesterday: {s}.', sMovedOrig: 'You can do today\'s session ({s}) on your next free day from the day picker.',
      sActT: '🚶 Today\'s active rest', sActL: ['Easy cardio 20-30 min (incline walk or bike, you can talk comfortably)', '10 min mobility: hips, thoracic spine and shoulders', 'Foam roller or gentle stretching on the sore area, no forcing'], sActN: 'Tomorrow you check again how the muscle feels.',
      sPumpQ: '🔁 {m} is sore at its 2nd weekly session ({d}) {n} times in a row. It isn\'t a toughness problem: the volume or failure of the first session is too much to repeat 72 h later.',
      sPumpBtn: 'Switch {d} to the pump version', sPumpOn: '🔁 {d}: pump version (machines, 10-15 reps, RIR 2, not to absolute failure, ~15% lighter). The heavy day of the week stays the same.', sPumpOff: 'Back to normal {d}', sPumpDis: 'Not now',
      sWhyT: 'Why? What Open champions do', sWhy: ['The consensus among Mr. Olympia Open champions is not to train a muscle that still has intense soreness or sharp pain on day three: muscle grows outside the gym, and hitting it again too early slows hypertrophy and raises injury risk.', 'Dorian Yates (6x Mr. Olympia) left 5-7 days between sessions for the same muscle and rested if the soreness lasted. Lee Haney (8x) put it as "stimulate, don\'t annihilate": sore on day three = too much volume or intensity. Jay Cutler and Phil Heath trained each big group every 5-7 days and shifted the rotation when a muscle was still fatigued or inflamed.', 'The practical rule of coaches like Hany Rambod: mild discomfort that fades with the warm-up → train with adjustments (pump, machines, single-side, no max loads or heavy eccentrics). Deep pain to touch, strength loss or joint/tendon discomfort → 24-48 h more rest.', 'If you are systematically sore at the second weekly session, it is a programming problem: day 1 heavy (mechanical tension) and day 2 pump, machines and controlled reps short of absolute failure.'],
      sCoach: 'Muscle soreness today: {x}', sCoachN: 'no soreness reported', sLvl: ['none', 'mild', 'strong'],
      g: { pecho: 'Chest', espalda: 'Back', hombros: 'Shoulders', biceps: 'Biceps', triceps: 'Triceps', cuads: 'Quads', femorales: 'Hamstrings', gluteos: 'Glutes', gemelos: 'Calves', abdomen: 'Abs', antebrazos: 'Forearms' },
      soreWhy: 'adjusted for mild soreness (−12%, RIR 2-3)', pumpChip: '🔁 Pump version: RIR 2, not to absolute failure', fin: 'Finisher', finAbs: 'Abs finisher', finFa: 'Forearm finisher'
    },
    pt: {
      lim: 'Máximo {m} em {z}. A carga sobe de {s} em {s}.', zLo: 'membros inferiores', zUp: 'tronco superior', unit: 'Unidade de peso', unitHint: 'As cargas são salvas igual; só muda como você as vê e como a voz as diz.', uTip: 'Toque para trocar kg / lb',
      sTitle: '🩹 Dor muscular hoje', sSub: 'Antes de treinar · 10 segundos', sHow: 'Leve = rigidez que passa com o aquecimento. Forte = dói ao tocar ou alongar, perda de força ou incômodo na articulação ou no tendão.',
      s0: 'Nada', s1: 'Leve', s2: 'Forte', sOk: 'Sem dor: sessão normal', sNone: 'Escolha como está cada músculo',
      sAdj: '🩹 Sessão ajustada só hoje para {m}: carga ~12 % menor, RIR 2-3, descida controlada sem excêntricas pesadas; os básicos com barra ou halteres passam para máquina ou unilateral. Seus exercícios fixos do ciclo não mudam.',
      sStrong: '⛔ {m}: dor forte ou articular. Esse músculo precisa de 24-48 h a mais de descanso (até {d}).', sWhat: 'O que fazemos hoje?',
      sMove: '📅 Passar a sessão para amanhã', sActive: '🚶 Descanso ativo hoje (cardio leve + mobilidade)', sSkip: '✂️ Treinar o resto e pular {m}', sUndo: '↩️ Voltar à sessão normal',
      sRestTill: 'em descanso até {d}', sSkipped: '🩹 Pulado hoje: {m} com dor forte', sSkipBadge: 'Pulado',
      sMoved: '📅 Sessão passada para amanhã ({d}). Hoje: descanso ativo.', sMovedIn: '📅 Hoje é a sessão que você passou de ontem: {s}.', sMovedOrig: 'A sessão de hoje ({s}) você pode fazer no próximo dia livre pelo seletor de dia.',
      sActT: '🚶 Descanso ativo de hoje', sActL: ['Cardio leve 20-30 min (caminhada inclinada ou bike, dá para conversar)', 'Mobilidade 10 min: quadril, coluna torácica e ombros', 'Rolo ou alongamento leve na região dolorida, sem forçar'], sActN: 'Amanhã você confere de novo como está o músculo.',
      sPumpQ: '🔁 {m} chega com dor ao 2.º estímulo da semana ({d}) {n} vezes seguidas. Não é falta de resistência: o volume ou a falha da primeira sessão é demais para repetir 72 h depois.',
      sPumpBtn: 'Passar {d} para a variante de bombeamento', sPumpOn: '🔁 {d}: variante de bombeamento (máquinas, 10-15 reps, RIR 2, sem chegar à falha absoluta, ~15 % menos carga). O dia pesado da semana continua igual.', sPumpOff: 'Voltar ao {d} normal', sPumpDis: 'Agora não',
      sWhyT: 'Por quê? O que fazem os campeões Open', sWhy: ['O consenso entre os campeões do Mr. Olympia Open é não treinar um músculo que no terceiro dia ainda tem dor intensa ou aguda: o músculo cresce fora da academia, e voltar a castigá-lo antes da hora freia a hipertrofia e aumenta o risco de lesão.', 'Dorian Yates (6 vezes Mr. Olympia) deixava 5 a 7 dias entre estímulos do mesmo músculo e descansava se a dor continuasse. Lee Haney (8 vezes) resumia: "estimular, não aniquilar"; dor no terceiro dia = você exagerou no volume ou na intensidade. Jay Cutler e Phil Heath treinavam cada grupo grande a cada 5-7 dias e mudavam a rotação se um músculo seguia fatigado ou inflamado.', 'O critério prático dos preparadores (como Hany Rambod): incômodo leve que passa no aquecimento → treina com ajustes (bombeamento, máquinas, unilateral, sem cargas máximas nem excêntricas pesadas). Dor profunda ao toque, perda de força ou incômodo em articulação ou tendão → 24-48 h a mais de descanso.', 'Se você chega com dor ao segundo estímulo semanal de forma sistemática, é um problema de programação: dia 1 pesado (tensão mecânica) e dia 2 de bombeamento, máquinas e repetições controladas sem chegar à falha absoluta.'],
      sCoach: 'Dor muscular hoje: {x}', sCoachN: 'sem dor relatada', sLvl: ['nada', 'leve', 'forte'],
      g: { pecho: 'Peito', espalda: 'Costas', hombros: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', cuads: 'Quadríceps', femorales: 'Posteriores', gluteos: 'Glúteos', gemelos: 'Panturrilhas', abdomen: 'Abdômen', antebrazos: 'Antebraços' },
      soreWhy: 'ajustado por dor leve (−12 %, RIR 2-3)', pumpChip: '🔁 Variante de bombeamento: RIR 2, sem falha absoluta', fin: 'Final', finAbs: 'Abdômen no final', finFa: 'Antebraços no final'
    }
  };
  const T = (k, o) => { let s = (TT[LG()][k] != null ? TT[LG()][k] : TT.es[k]); if (typeof s !== 'string') return s; if (o) Object.keys(o).forEach(x => { s = s.split('{' + x + '}').join(o[x]); }); return s; };
  window.hpT63 = T;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = (v, d) => { try { return fmtN(v, d); } catch (e) { return String(v); } };
  const todayISO = () => { try { return getTodayISO(); } catch (e) { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } };
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fmtDay = iso => { try { return new Date(iso + 'T12:00:00').toLocaleDateString(locale(), LG() === 'en' ? { weekday: 'long', month: 'short', day: 'numeric' } : { weekday: 'long', day: 'numeric' }); } catch (e) { return iso; } };
  const user = () => (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null;
  const CS = {
    get(k, d) { if (!user()) return d; try { const v = cloudStore.getItem(k + '_' + user()); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { if (!user() || !window._hpCloudLoaded) return; try { cloudStore.setItem(k + '_' + user(), JSON.stringify(v)); } catch (e) { console.warn(e); } }
  };

  // =====================================================================
  // PDE-11 · LÍMITES DE CARGA Y UNIDADES
  // =====================================================================
  const LB = 2.20462;
  // v65: libras de una carga = el número exacto si la cargaste en libras (150 lb → 68,04 kg → 150), si no, de a 10 lb (el paso de carga)
  const lbOf = kg => { const x = (+kg || 0) * LB; const r = Math.round(x); return Math.abs(x - r) < 0.06 ? r : Math.round(x / 10) * 10; };
  const LOWER_M = ['quads', 'hams', 'glutes', 'calves', 'abductors'];
  const LOWER_RX = /sentadilla|prensa|peso muerto|hip thrust|zancada|b[uú]lgara|femoral|cu[aá]driceps|talones|gemelo|pantorrilla|gl[uú]teo|abducci|aducci|step-up|puente|pull-through|buenos d[ií]as|hiperextensi|n[oó]rdico|hack|p[eé]ndulo|squat|deadlift|leg press|calf/i;
  function isLower(name, muscle) { if (muscle) return LOWER_M.includes(muscle); return LOWER_RX.test(String(name || '')); }
  const U = {
    unit() { try { return localStorage.getItem('hp_unit') === 'lb' ? 'lb' : 'kg'; } catch (e) { return 'kg'; } },
    lb() { return U.unit() === 'lb'; },
    f() { return U.lb() ? LB : 1; },
    step() { return U.lb() ? 10 : 5; },
    lab() { return U.unit(); },
    limKg(name, muscle) { return isLower(name, muscle) ? 500 : 200; },
    limDisp(name, muscle) { const k = U.limKg(name, muscle); return U.lb() ? Math.floor(k * LB / 10) * 10 : k; },
    toKg(d) { d = +d; if (!(d > 0)) return 0; return U.lb() ? Math.round(d / LB * 100) / 100 : d; },
    toDisp(kg) { kg = +kg; if (!(kg > 0)) return 0; return U.lb() ? kg * LB : kg; },
    // valor para un campo de carga (en la unidad elegida, redondeado al paso)
    inStr(kg) { kg = +kg; if (!(kg > 0)) return ''; if (!U.lb()) return String(Math.round(kg * 100) / 100); return String(lbOf(kg)); },
    fmt(kg) { kg = +kg || 0; return U.lb() ? N(lbOf(kg)) + ' lb' : N(kg, kg % 1 ? 1 : 0) + ' kg'; },
    lbOf: kg => lbOf(kg),
    say(kg, l) { const v = U.lb() ? lbOf(kg) : kg; /* v65: la voz dice el mismo número que ves en pantalla */ const n = String(v).replace('.', l === 'en' ? '.' : ','); return n + (U.lb() ? (l === 'en' ? ' pounds' : ' libras') : (l === 'pt' ? ' quilos' : ' kilos')); },
    set(u) { try { localStorage.setItem('hp_unit', u === 'lb' ? 'lb' : 'kg'); } catch (e) {} CS.set('hp_unit', u === 'lb' ? 'lb' : 'kg'); refreshWorkout(); try { if (typeof renderWorkoutHistory === 'function') renderWorkoutHistory(); } catch (e) {} unitPrefs(); },
    isLower
  };
  window.hpU = U;
  // texto con «80 kg» → «176 lb» (solo en modo libras)
  const KGRX = /(\d{1,4}(?:[.,]\d{1,2})?)(\s*)kg\b/g;
  function convText(s) { if (!U.lb() || !s || s.indexOf('kg') < 0) return s; return s.replace(KGRX, (m, n) => { const v = parseFloat(n.replace(/\.(?=\d{3}\b)/, '').replace(',', '.')); return isFinite(v) ? N(lbOf(v)) + ' lb' : m; }); }
  window.hpConvText = convText;
  function convNode(root) {
    if (!root || !U.lb()) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.nodeValue.indexOf('kg') >= 0 && !(n.parentElement && n.parentElement.closest('input,textarea,script,style'))) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const ns = []; while (w.nextNode()) ns.push(w.currentNode);
    ns.forEach(n => { const v = convText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
  }
  window.hpConvNode = convNode;
  function exFor(dk, i) { try { return getProgramForUser(getUsersDB()[currentUser] || {})[dk].exercises[+i]; } catch (e) { return null; } }
  // campos de carga: paso 5 kg (10 lb), mínimo 0, máximo según zona; valores guardados (kg) → unidad elegida
  function decorateLoads() {
    const box = $('exercises-container'); if (!box) return;
    box.querySelectorAll('.exercise-card[id^="card_"]').forEach(card => {
      const m = /^card_(.+)_(\d+)$/.exec(card.id); if (!m) return; const ex = exFor(m[1], m[2]); if (!ex) return;
      const lim = U.limDisp(ex.name, ex.muscle); card.dataset.lim = String(U.limKg(ex.name, ex.muscle));
      card.querySelectorAll('input[id^="w_"]').forEach(inp => {
        if (inp.type === 'hidden') return;
        inp.step = String(U.step()); inp.min = '0'; inp.max = String(lim); inp.inputMode = 'numeric';
        if (!inp.dataset.bw) inp.placeholder = U.lab();
        if (U.lb() && inp.value !== '' && !inp.dataset.u63) { inp.value = U.inStr(parseFloat(String(inp.value).replace(',', '.'))); }
        inp.dataset.u63 = U.unit();
      });
      const th = card.querySelector('thead th:nth-child(2)');
      if (th && !card.querySelector('input[id^="w_"][type="hidden"]')) {
        const base = th.dataset.u63b || th.textContent.replace(/\s*\((kg|lb)\)\s*$/i, '').trim(); th.dataset.u63b = base;
        const html = `${esc(base)} <button type="button" class="u63-tg" title="${esc(T('uTip'))}" aria-label="${esc(T('uTip'))}">${U.lab().toUpperCase()} ⇄</button>`;
        if (th._h !== html) { th.innerHTML = html; th._h = html; }
      }
      card.querySelectorAll('.rec-box, .prev-ref, .ap-box, .bw-box').forEach(convNode);
    });
    ['wu-w-1', 'wu-w-2'].forEach(id => { const w = $(id); if (w) { w.step = String(U.step()); w.min = '0'; w.max = String(U.lb() ? 440 : 200); } });
  }
  window.hpDecorateLoads = decorateLoads;
  // al salir del campo: se ajusta al paso de 5 kg (10 lb) y al máximo de la zona
  function snapInput(inp, quiet) {
    if (!inp || inp.type === 'hidden') return;
    const raw = String(inp.value).replace(',', '.').trim(); if (raw === '') return;
    let v = parseFloat(raw); if (!isFinite(v) || v < 0) { inp.value = ''; return; }
    const card = inp.closest('.exercise-card'); const limKg = card && card.dataset.lim ? +card.dataset.lim : (/^wu-w-/.test(inp.id) ? 200 : 500);
    const lim = U.lb() ? Math.floor(limKg * LB / 10) * 10 : limKg, st = U.step();
    let nv = Math.round(v / st) * st; if (v > 0 && nv === 0) nv = st;
    if (nv > lim) { nv = lim; if (!quiet && typeof showToast === 'function') showToast('⚠️ ' + T('lim', { m: lim + ' ' + U.lab(), z: limKg >= 500 ? T('zLo') : T('zUp'), s: st + ' ' + U.lab() })); }
    if (String(nv) !== raw) { inp.value = String(nv); try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} }
  }
  document.addEventListener('change', e => { const t = e.target; if (t && t.matches && t.matches('#exercises-container input[id^="w_"], #wu-w-1, #wu-w-2')) snapInput(t); }, true);
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button[id^="btn_"]'); if (b) { const m = /^btn_(.+)_(\d+)_(\d+)$/.exec(b.id); if (m) snapInput($(`w_${m[1]}_${m[2]}_${m[3]}`)); return; }
    const u = e.target.closest && e.target.closest('.u63-tg, [data-u63set]'); if (u) { e.preventDefault(); e.stopPropagation(); U.set(u.dataset.u63set || (U.lb() ? 'kg' : 'lb')); }
  }, true);
  // guardar siempre en kg: la serie se marca con el valor convertido y después se vuelve a mostrar en la unidad elegida
  if (typeof window.completeSetWorkflow === 'function') {
    const prevCS = window.completeSetWorkflow;
    window.completeSetWorkflow = function (dk, i, s) {
      const w = $(`w_${dk}_${i}_${s}`); let disp = null;
      if (w && w.type !== 'hidden' && U.lb() && w.value !== '') { disp = w.value; w.value = String(U.toKg(parseFloat(String(disp).replace(',', '.')))); }
      try { return prevCS.apply(this, arguments); } finally { if (disp != null && w) w.value = disp; }
    };
  }
  // textos de cargas en Progreso / sugerencias en la unidad elegida
  ['hpSetTxt', 'getRecommendedWeight'].forEach(fn => { const o = window[fn]; if (typeof o === 'function') window[fn] = function () { const r = o.apply(this, arguments); return typeof r === 'string' ? convText(r) : r; }; });
  if (typeof window.renderWorkoutHistory === 'function') { const o = window.renderWorkoutHistory; window.renderWorkoutHistory = function () { const r = o.apply(this, arguments); try { convNode($('workout-history-tab')); } catch (e) {} return r; }; }
  // preferencia en «Alarmas y preferencias» (Dieta) y en Coach de voz
  function unitPrefs() {
    ['voice-card'].forEach(id => {
      const c = $(id); if (!c) return; let row = c.querySelector('.u63-pref');
      if (!row) { row = document.createElement('div'); row.className = 'u63-pref'; c.appendChild(row); }
      const html = `<span class="pc-label">⚖️ ${esc(T('unit'))}</span><div class="chips" role="group">${['kg', 'lb'].map(u => `<button type="button" class="chip${U.unit() === u ? ' on' : ''}" aria-pressed="${U.unit() === u}" data-u63set="${u}">${u}</button>`).join('')}</div><small class="pc-note">${esc(T('unitHint'))}</small>`;
      if (row._h !== html) { row.innerHTML = html; row._h = html; }
    });
  }
  window.hpUnitPrefs = unitPrefs;

  // =====================================================================
  // PDE-8 · DESCANSO Y PANTALLA QUE SOBREVIVEN AL SALIR DE LA APP
  // =====================================================================
  const RK = 'hp_rest_v63';
  let rest = null;
  const rsave = () => { try { if (rest) localStorage.setItem(RK, JSON.stringify(rest)); else localStorage.removeItem(RK); } catch (e) {} };
  function rtick() {
    if (!rest) return;
    const left = Math.max(0, Math.ceil((rest.end - Date.now()) / 1000));
    try { timerSeconds = left; updateTimerDisplay(); } catch (e) {}
    if (left <= 0 && !rest.done) {
      rest.done = true; try { clearInterval(timerInterval); } catch (e) {}
      try { setI18n($('timer-status'), 'timer.done'); } catch (e) {}
      if (!rest.beep) { rest.beep = true; try { playBeep(); } catch (e) {} }
      rsave();
    }
  }
  function rrun() { try { clearInterval(timerInterval); timerInterval = setInterval(rtick, 250); } catch (e) {} rtick(); }
  if (typeof window.startTimer === 'function') {
    const prevST = window.startTimer;
    window.startTimer = function (seconds, labelKey, vars) {
      const r = prevST.apply(this, arguments);
      rest = { end: Date.now() + (+seconds || 0) * 1000, lab: labelKey || 'timer.running', vars: vars || null, done: false, beep: false, sec: +seconds || 0 };
      rsave(); rrun(); return r;
    };
  }
  if (typeof window.addTimerTime === 'function') {
    const prevAT = window.addTimerTime;
    window.addTimerTime = function (sec) {
      if (!rest) return prevAT.apply(this, arguments);
      rest.end = Math.max(rest.end, Date.now()) + (+sec || 0) * 1000;
      if (rest.done) { rest.done = false; rest.beep = false; try { setI18n($('timer-status'), rest.lab, rest.vars); } catch (e) {} rrun(); }
      rsave(); rtick();
    };
  }
  if (typeof window.resetTimer === 'function') { const prevRT = window.resetTimer; window.resetTimer = function () { rest = null; rsave(); return prevRT.apply(this, arguments); }; }
  function restoreRest() {
    let o = null; try { o = JSON.parse(localStorage.getItem(RK) || 'null'); } catch (e) {}
    if (!o || !o.end) return;
    const now = Date.now();
    if (now - o.end > 30 * 60e3) { try { localStorage.removeItem(RK); } catch (e) {} return; }
    rest = o; const bub = $('timer-bubble'); if (bub) bub.style.display = 'block';
    try { setI18n($('timer-status'), o.done || now >= o.end ? 'timer.done' : o.lab, o.done || now >= o.end ? undefined : o.vars); } catch (e) {}
    if (now < o.end) rrun(); else { rtick(); }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) rtick(); else uiSave(); });
  window.addEventListener('pagehide', () => uiSave());
  // pestaña, día elegido y scroll
  const UK = 'hp_ui_v63';
  let uiRestored = false;
  function uiGet() { try { return JSON.parse(localStorage.getItem(UK) || '{}') || {}; } catch (e) { return {}; } }
  function uiSave() {
    if (!user() || !uiRestored) return;
    const o = uiGet(); const a = document.querySelector('.tab-content.active'); const tab = a ? a.id : 'workout-tab';
    o.at = Date.now(); o.u = user(); o.tab = tab; o.sc = o.sc || {};
    if (!document.documentElement.classList.contains('ux-lock')) o.sc[tab] = Math.round(window.scrollY);
    const sel = $('select-day'); if (sel) o.day = { d: todayISO(), v: sel.value };
    try { localStorage.setItem(UK, JSON.stringify(o)); } catch (e) {}
  }
  let scT = 0; window.addEventListener('scroll', () => { clearTimeout(scT); scT = setTimeout(uiSave, 300); }, { passive: true });
  function restoreUI() {
    const o = uiGet(); uiRestored = true;
    restoreRest();
    if (!o.at || o.u !== user() || Date.now() - o.at > 4 * 3600e3) return;
    const sel = $('select-day');
    if (o.day && o.day.d === todayISO() && sel && o.day.v && sel.value !== o.day.v && Array.from(sel.options).some(x => x.value === o.day.v)) { sel.value = o.day.v; try { loadWorkoutDay(o.day.v); } catch (e) {} }
    const cur = document.querySelector('.tab-content.active'); const st = history.state || {};
    if (o.tab && cur && cur.id !== o.tab && (!st.tab || st.tab === 'workout-tab') && document.querySelector(`.tab-btn[onclick*="'${o.tab}'"]`)) { try { switchTab(o.tab); } catch (e) {} }
    const y = o.sc && o.sc[o.tab || 'workout-tab'];
    if (y > 0) { [80, 500, 1200].forEach(ms => setTimeout(() => { const lock = document.documentElement.classList.contains('ux-lock'); window.scrollTo(0, y); if (lock) document.querySelectorAll('.ux-pnl').forEach(p => { if (p._uxScroll != null) p._uxScroll = y; }); }, ms)); }
  }
  window.hpRestoreUI = restoreUI;

  // =====================================================================
  // PDE-12 · ABDOMEN Y ANTEBRAZOS (al final de los días con lugar; no tocan los ejercicios fijos del ciclo)
  // =====================================================================
  const NEWEX = [
    ['Curl de Muñeca con Barra', 'Barbell Wrist Curl', 'Rosca de Punho com Barra'],
    ['Curl de Muñeca con Mancuernas', 'Dumbbell Wrist Curl', 'Rosca de Punho com Halteres'],
    ['Curl de Muñeca Invertido', 'Reverse Wrist Curl', 'Rosca de Punho Inversa'],
    ['Curl de Muñeca Invertido en Polea', 'Cable Reverse Wrist Curl', 'Rosca de Punho Inversa na Polia'],
    ['Curl de Muñeca para Antebrazos en Polea', 'Cable Wrist Curl', 'Rosca de Punho na Polia']
  ];
  const FIN_TXT = [
    ['Al final del entreno: flexioná la columna llevando las costillas hacia la cadera y exhalá todo el aire; sin tirar con los brazos.', 'At the end of the session: curl your spine bringing ribs toward hips and exhale fully; don\'t pull with your arms.', 'No fim do treino: flexione a coluna levando as costelas ao quadril e solte todo o ar; sem puxar com os braços.'],
    ['Antebrazos apoyados en el banco: solo se mueve la muñeca, recorrido completo y lento. Va al final para no cansar el agarre antes de los tirones.', 'Forearms resting on the bench: only the wrist moves, full and slow range. It goes last so your grip isn\'t tired before the pulls.', 'Antebraços apoiados no banco: só o punho se move, amplitude completa e lenta. Fica no fim para não cansar a pegada antes das puxadas.'],
    ['Abdomen apretado y espalda neutra: llegá solo hasta donde la zona lumbar no se hunde y volvé tirando con el abdomen.', 'Brace your abs with a neutral back: roll out only as far as your lower back stays flat and come back pulling with your abs.', 'Abdômen contraído e coluna neutra: vá só até onde a lombar não afunda e volte puxando com o abdômen.'],
    ['Palmas hacia abajo y antebrazos apoyados: subí con los extensores y bajá en 2 s. Fortalece el antebrazo y el agarre.', 'Palms down with forearms supported: lift with the extensors and lower in 2 s. Builds forearms and grip.', 'Palmas para baixo e antebraços apoiados: suba com os extensores e desça em 2 s. Fortalece antebraço e pegada.']
  ];
  const FIN = {
    lunes: [['Crunch en Polea Alta', 3, '12-15', 60, 'abs', 0]],
    martes: [['Curl de Muñeca con Barra', 3, '12-15', 60, 'forearms', 1]],
    miercoles: [['Rueda Abdominal', 3, '8-12', 60, 'abs', 2]],
    viernes: [['Curl de Muñeca Invertido', 3, '12-15', 60, 'forearms', 3]]
  };
  function installData() {
    try {
      ['en', 'pt'].forEach((L, li) => {
        if (!I18N[L]) return; I18N[L]._ex = I18N[L]._ex || {}; I18N[L]._c = I18N[L]._c || {};
        NEWEX.forEach(r => { if (!I18N[L]._ex[r[0]]) I18N[L]._ex[r[0]] = r[li + 1]; });
        FIN_TXT.forEach(r => { I18N[L]._c[r[0]] = r[li + 1]; });
        I18N[L]._c['Antebrazos'] = L === 'en' ? 'Forearms' : 'Antebraços';
      });
      if (typeof MUSCLE_LABEL !== 'undefined' && !MUSCLE_LABEL.forearms) MUSCLE_LABEL.forearms = 'Antebrazos';
      if (typeof HP_ALT !== 'undefined') {
        if (!HP_ALT.forearm_flex) HP_ALT.forearm_flex = [['Antebrazo · flexores', 'Forearm · flexors', 'Antebraço · flexores'], 'Curl de Muñeca con Barra', 'Curl de Muñeca con Mancuernas', 'Curl de Muñeca para Antebrazos en Polea'];
        if (!HP_ALT.forearm_ext) HP_ALT.forearm_ext = [['Antebrazo · extensores', 'Forearm · extensors', 'Antebraço · extensores'], 'Curl de Muñeca Invertido', 'Curl de Muñeca Invertido en Polea', 'Curl Inverso con Barra Z'];
        ['Plancha Abdominal', 'Vacío Abdominal'].forEach(n => { if (!HP_ALT.abs.includes(n)) HP_ALT.abs.push(n); });
        ['forearm_flex', 'forearm_ext'].forEach(g => HP_ALT[g].slice(1).forEach(n => { if (!HP_EX2ALT[n]) HP_EX2ALT[n] = g; }));
      }
      if (typeof HP_MULT !== 'undefined') Object.assign(HP_MULT, { 'Curl de Muñeca con Barra': 0.2, 'Curl de Muñeca con Mancuernas': 0.08, 'Curl de Muñeca Invertido': 0.12, 'Curl de Muñeca Invertido en Polea': 0.12, 'Curl de Muñeca para Antebrazos en Polea': 0.15, 'Crunch en Polea Alta': 0.4, 'Plancha Abdominal': 0, 'Vacío Abdominal': 0 });
    } catch (e) { console.warn('v63 data', e); }
  }
  installData();
  // volumen semanal (Tu plan semanal / coach) incluye Abdomen y Antebrazos
  if (typeof window.buildOpen5 === 'function') {
    const prevB = window.buildOpen5;
    window.buildOpen5 = function () { const r = prevB.apply(this, arguments); try { Object.keys(FIN).forEach(dk => FIN[dk].forEach(f => { if (r.program[dk] && !r.program[dk].exercises.some(e => e.name === f[0])) r.weekly[f[4]] = (r.weekly[f[4]] || 0) + f[1]; })); } catch (e) {} return r; };
    try { _programCache = null; } catch (e) {}
  }
  function finEx(dk, i, f, sw) {
    const rir = 'RIR 0-1 | ' + f[3] + 's';
    const ex = { name: f[0], origName: f[0], target: tgtTxt(f[1], f[2] + ' reps'), rest: rir, restSeconds: f[3], note: tc(FIN_TXT[f[5]][0]), sets: f[1], baseMultiplier: hpMult(f[0]), muscle: f[4], finisher: f[4] === 'abs' ? 'abs' : 'fa' };
    const to = sw && sw[slotKey(dk, i, f[0])];
    if (to && to !== f[0]) Object.assign(ex, { name: to, baseMultiplier: hpMult(to), swapped: true });
    return ex;
  }

  // =====================================================================
  // PDE-9 · DOLOR MUSCULAR (agujetas) QUE ADAPTA EL ENTRENAMIENTO
  // =====================================================================
  const GROUPS = { pecho: ['chest', 'upper_chest'], espalda: ['lats', 'midback'], hombros: ['front_delt', 'side_delt', 'rear_delt'], biceps: ['biceps'], triceps: ['triceps'], cuads: ['quads'], femorales: ['hams'], gluteos: ['glutes', 'abductors'], gemelos: ['calves'], abdomen: ['abs'], antebrazos: ['forearms'] };
  const M2G = {}; Object.keys(GROUPS).forEach(g => GROUPS[g].forEach(m => { M2G[m] = g; }));
  const gOf = ex => { if (!ex) return null; if (ex.muscle && M2G[ex.muscle]) return M2G[ex.muscle]; if (/encogimiento/i.test(ex.name)) return 'hombros'; return null; };
  const soreGet = () => CS.get('hp_sore', {}) || {};
  const soreSet = s => { const d = s.d || {}; Object.keys(d).sort().slice(0, -90).forEach(k => delete d[k]); CS.set('hp_sore', s); };
  const selDk = () => { const s = $('select-day'); return s ? s.value : ''; };
  function lvlFor(st, g, date) {
    const rec = (st.d || {})[date]; if (rec && rec.m && rec.m[g] != null) return { v: rec.m[g], auto: false };
    const r = (st.rest || {})[g]; if (r && r.until >= date && r.from < date) return { v: 2, auto: true, until: r.until };
    return { v: null, auto: false };
  }
  const HEAVY_RX = /con barra|barra z|con mancuernas|peso muerto|sentadilla libre|remo en t\b|remo en t \(|dominadas lastradas|hip thrust con barra|press militar sentado|press franc[eé]s/i;
  const NOT_HEAVY = /m[aá]quina|polea|multipower|smith|p[eé]ndulo|hack|prensa|cable/i;
  const SAFE_RX = /m[aá]quina|polea|multipower|smith|p[eé]ndulo|hack|prensa|unilateral|apoyo de pecho|cable/i;
  function isHeavy(n) { n = String(n || ''); return HEAVY_RX.test(n) && !NOT_HEAVY.test(n) && (hpMult(n) >= 0.45 || /peso muerto|sentadilla libre|press franc/i.test(n)); }
  function saferAlt(exs, i) {
    const ex = exs[i]; const g = HP_EX2ALT[ex.name] || HP_EX2ALT[ex.origName]; if (!g || !HP_ALT[g]) return null;
    const used = exs.map(e => e.name); const mates = hpGroupMates(exs, i); const lat = mates.length ? hpUni(exs[mates[0]].name) : null;
    return HP_ALT[g].slice(1).find(n => n !== ex.name && SAFE_RX.test(n) && !isHeavy(n) && !used.includes(n) && (lat == null || hpUni(n) === lat)) || null;
  }
  function pumpTarget(tgt) { return String(tgt || '').replace(/(\d+)\s*[-–]\s*(\d+)(\s*reps)/i, (m, a, b, r) => (+b <= 8 ? '10-12' : +b <= 12 ? '12-15' : a + '-' + b) + r); }
  function restRir(rest, txt) { const p = String(rest || '').split('|'); return p.length > 1 ? txt + ' |' + p.slice(1).join('|') : rest; }
  window.hpSoreAdjustDay = (dk, day) => soreAdjustDay(dk, day); // v65: lo usa la recuperación de un día perdido
  function soreAdjustDay(dk, day) {
    const st = soreGet(), date = todayISO(), rec = (st.d || {})[date];
    const pump = !!(st.pump && st.pump[dk]);
    const isToday = dk === selDk();
    if (!pump && !isToday) return day;
    const exs = day.exercises.map(e => Object.assign({}, e));
    exs.forEach((ex, i) => {
      const g = gOf(ex); const lv = isToday && g ? lvlFor(st, g, date).v : null;
      if (lv === 2 && !(rec && (rec.act === 'move' || rec.act === 'active'))) { ex.soreSkip = true; return; }
      if (lv === 1 || pump) {
        ex.soreF = lv === 1 ? 0.875 : 0.85; ex.soreAdj = lv === 1 ? 'mild' : 'pump';
        ex.rest = restRir(ex.rest, 'RIR 2-3');
        if (pump && !ex.finisher) ex.target = pumpTarget(ex.target);
        ex.target = String(ex.target || '').replace(/al fallo/i, '10-15 reps'); // RIR 2-3: sin fallo
        if (isHeavy(ex.name)) { const alt = saferAlt(exs, i); if (alt) { ex.soreFrom = ex.name; ex.name = alt; ex.baseMultiplier = hpMult(alt); } }
      }
    });
    return Object.assign({}, day, { exercises: exs, soreMode: pump ? 'pump' : null });
  }
  // el programa que ve toda la app: + abdomen/antebrazos al final + ajustes por dolor de hoy
  if (typeof window.getProgramForUser === 'function') {
    const prevGP = window.getProgramForUser;
    window.getProgramForUser = function (u) {
      const p = prevGP.apply(this, arguments);
      if (!p || !user()) return p;
      try {
        let plan = null; try { plan = getPlan(u); } catch (e) {}
        const out = Object.assign({}, p); const sw = (function () { try { return getSwaps(); } catch (e) { return {}; } })();
        if (plan && plan.fixed === 'open5') Object.keys(FIN).forEach(fdk => {
          // v65: con días elegidos a mano, el remate va al mismo día de la rutina (Empuje, Tirón, Piernas…) aunque caiga otro día de la semana
          const O5 = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'], sch = plan.schedule || O5; const dk = sch.length === 5 ? sch[O5.indexOf(fdk)] : fdk;
          const d = out[dk]; if (!d || d.recovery || !d.exercises || !d.exercises.length) return;
          const exs = d.exercises.slice();
          const add = [], G = T('g') || {};
          FIN[fdk].forEach(f => { if (exs.some(e => e.name === f[0] || e.origName === f[0])) return; const ci = exs.findIndex(e => /cardio|liss/i.test(e.origName || e.name)); const at = ci >= 0 ? ci : exs.length; const x = finEx(dk, at, f, sw); exs.splice(at, 0, x); /* v64: el cardio suave queda siempre al final */ add.push((x.finisher === 'abs' ? G.abdomen : G.antebrazos) + ' +' + (x.sets || 3)); });
          const vol = d.volume && add.length ? String(d.volume).replace(/\.\s*$/, '') + ' | ' + add.join(' | ') + '.' : d.volume;
          out[dk] = Object.assign({}, d, { exercises: exs, volume: vol });
        });
        Object.keys(out).forEach(dk => { const d = out[dk]; if (d && d.exercises && d.exercises.length && !d.recovery) out[dk] = soreAdjustDay(dk, d); });
        return out;
      } catch (e) { console.warn('v63 program', e); return p; }
    };
  }
  window.hpSoreF = ex => (ex && ex.soreF) || 1;
  // ---- tarjeta «Dolor muscular hoy» (Rutina) ----
  function dayGroups(dk) {
    let day = null; try { day = getProgramForUser(getUsersDB()[currentUser] || {})[dk]; } catch (e) {}
    const gs = []; (day && day.exercises || []).forEach(e => { const g = gOf(e); if (g && !gs.includes(g)) gs.push(g); });
    return gs;
  }
  function schedDays() { try { const pl = getPlan(); return (pl.schedule || WEEKDAYS).filter(d => pl.program[d] && !pl.program[d].recovery); } catch (e) { return []; } }
  function pumpSuggest(st) {
    const out = []; const days = schedDays(); if (days.length < 2) return out;
    let prog = null; try { prog = getProgramForUser(getUsersDB()[currentUser] || {}); } catch (e) { return out; }
    Object.keys(GROUPS).forEach(g => {
      const D = days.filter(d => prog[d] && prog[d].exercises.some(e => gOf(e) === g && !e.finisher)); if (D.length < 2) return;
      const second = D[1]; if (st.pump && st.pump[second]) return;
      const dis = st.pumpDis && st.pumpDis[second + '|' + g]; if (dis && addDays(dis, 14) > todayISO()) return;
      const recs = Object.keys(st.d || {}).sort().reverse().map(k => st.d[k]).filter(r => r && r.dk === second && r.m && r.m[g] != null).slice(0, 2);
      if (recs.length === 2 && recs.every(r => r.m[g] >= 1) && !out.some(o => o.dk === second)) out.push({ g, dk: second, n: 2 });
    });
    return out;
  }
  const dayName = dk => { try { return tc(WEEKDAY_LABEL[dk]) || dk; } catch (e) { return dk; } };
  const gName = g => (T('g') || {})[g] || g;
  function soreMeta() {
    const st = soreGet(), date = todayISO(), dk = selDk(); if (!dk || dk === 'descanso') return {};
    const gs = dayGroups(dk); const lv = gs.map(g => [g, lvlFor(st, g, date).v]);
    const rec = (st.d || {})[date];
    if (rec && (rec.act === 'move' || rec.act === 'active')) return { meta: T(rec.act === 'move' ? 'sMove' : 'sActive').replace(/^\S+\s/, ''), badge: '🚶', bcls: 'rest' };
    const bad = lv.filter(x => x[1] >= 1);
    if (!bad.length) return { meta: lv.some(x => x[1] === 0) ? T('sOk') : T('sNone'), badge: lv.some(x => x[1] === 0) ? '✓' : '', bcls: 'ok' };
    return { meta: bad.map(x => gName(x[0]) + ': ' + T('sLvl')[x[1]]).join(' · '), badge: bad.some(x => x[1] === 2) ? '⛔' : '🩹', bcls: 'mid' };
  }
  window.hpSoreMeta = soreMeta;
  function renderSore() {
    const wt = $('workout-tab'); if (!wt || !user()) return;
    const dk = selDk(); let c = $('sore-card');
    const st = soreGet(), date = todayISO(), rec = (st.d || {})[date] || null;
    const moved = st.move && st.move.to === date ? st.move : null;
    if (!dk || dk === 'descanso' || !(schedDays().includes(dk) || (rec && rec.dk === dk))) { if (c) c.style.display = 'none'; renderActive(false); return; }
    if (!c) {
      c = document.createElement('div'); c.className = 'exercise-card sore-card'; c.id = 'sore-card';
      c.innerHTML = `<h2 class="pc-title"></h2><div class="sore-body"></div>`;
      const anchor = $('warmup-section') || $('exercises-container'); anchor.parentNode.insertBefore(c, anchor);
    }
    c.style.display = '';
    const h2 = c.querySelector(':scope > h2'); const tt = T('sTitle'); if (h2.textContent !== tt) h2.textContent = tt;
    const gs = dayGroups(dk);
    const rows = gs.map(g => {
      const l = lvlFor(st, g, date);
      const note = l.auto ? `<small class="sore-auto">${esc(T('sRestTill', { d: fmtDay(l.until) }))}</small>` : '';
      return `<div class="sore-row"><span class="sore-g">${esc(gName(g))}${note}</span><div class="sore-ch" role="group" aria-label="${esc(gName(g))}">${[0, 1, 2].map(v => `<button type="button" class="sore-b s${v}${l.v === v ? ' on' : ''}" aria-pressed="${l.v === v}" data-sore="${g}:${v}">${esc(T('s' + v))}</button>`).join('')}</div></div>`;
    }).join('');
    const mild = gs.filter(g => lvlFor(st, g, date).v === 1), strong = gs.filter(g => lvlFor(st, g, date).v === 2);
    const act = rec && rec.act;
    let html = '';
    if (moved && moved.dk === dk) html += `<p class="sore-info">${esc(T('sMovedIn', { s: (function () { try { return getPlan().program[dk].short; } catch (e) { return dayName(dk); } })() }))}</p>`;
    html += `<p class="sore-sub">${esc(T('sSub'))}</p><p class="pc-note sore-how">${esc(T('sHow'))}</p><div class="sore-rows">${rows}</div>`;
    if (mild.length && act !== 'move' && act !== 'active') html += `<p class="sore-info">${esc(T('sAdj', { m: mild.map(gName).join(', ') }))}</p>`;
    if (strong.length || act === 'move' || act === 'active') {
      const until = addDays(date, 2);
      if (strong.length) html += `<p class="sore-warn">${esc(T('sStrong', { m: strong.map(gName).join(', '), d: fmtDay(((st.rest || {})[strong[0]] || {}).until || until) }))}</p>`;
      html += `<p class="sore-q"><b>${esc(T('sWhat'))}</b></p><div class="sore-acts">
        <button type="button" class="btn-3d btn-small${act === 'move' ? '' : ' btn-secondary'}" data-sact="move">${esc(T('sMove'))}</button>
        <button type="button" class="btn-3d btn-small${act === 'active' ? '' : ' btn-secondary'}" data-sact="active">${esc(T('sActive'))}</button>
        ${strong.length ? `<button type="button" class="btn-3d btn-small${!act || act === 'skip' ? '' : ' btn-secondary'}" data-sact="skip">${esc(T('sSkip', { m: strong.map(gName).join(', ') }))}</button>` : `<button type="button" class="btn-3d btn-small btn-secondary" data-sact="skip">${esc(T('sUndo'))}</button>`}
      </div>`;
    }
    const sug = pumpSuggest(st);
    sug.forEach(s => { html += `<div class="sore-pump"><p>${esc(T('sPumpQ', { m: gName(s.g), d: dayName(s.dk), n: s.n }))}</p><div class="sore-acts"><button type="button" class="btn-3d btn-small" data-spump="${s.dk}">${esc(T('sPumpBtn', { d: dayName(s.dk) }))}</button><button type="button" class="btn-3d btn-small btn-secondary" data-spdis="${s.dk}|${s.g}">${esc(T('sPumpDis'))}</button></div></div>`; });
    if (st.pump) Object.keys(st.pump).filter(d => st.pump[d]).forEach(d => { html += `<div class="sore-pump on"><p>${esc(T('sPumpOn', { d: dayName(d) }))}</p><button type="button" class="btn-3d btn-small btn-secondary" data-spoff="${d}">${esc(T('sPumpOff', { d: dayName(d) }))}</button></div>`; });
    html += `<details class="sore-why"><summary>${esc(T('sWhyT'))}</summary>${T('sWhy').map(p => `<p>${esc(p)}</p>`).join('')}</details>`;
    const body = c.querySelector('.sore-body'); if (body._h !== html) { body.innerHTML = html; body._h = html; }
    renderActive(!!(act === 'move' || act === 'active') && rec && rec.dk === dk);
  }
  function renderActive(on) {
    let a = $('sore-active'); const ec = $('exercises-container'), wu = $('warmup-section');
    if (!on) { if (a) a.remove(); if (ec && ec.dataset.s63h) { ec.style.display = ''; delete ec.dataset.s63h; } if (wu && wu.dataset.s63h) { wu.style.display = ''; delete wu.dataset.s63h; } return; }
    const st = soreGet(), rec = (st.d || {})[todayISO()] || {};
    if (!a) { a = document.createElement('div'); a.id = 'sore-active'; a.className = 'sore-active'; ec.parentNode.insertBefore(a, ec); }
    const html = `${rec.act === 'move' && st.move ? `<p class="sore-info">${esc(T('sMoved', { d: fmtDay(st.move.to) }))}</p>` : ''}<h3>${esc(T('sActT'))}</h3><ul>${T('sActL').map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="pc-note">${esc(T('sActN'))}</p><button type="button" class="btn-3d btn-secondary btn-small" data-sact="undo">${esc(T('sUndo'))}</button>`;
    if (a._h !== html) { a.innerHTML = html; a._h = html; }
    if (ec && ec.style.display !== 'none') { ec.style.display = 'none'; ec.dataset.s63h = '1'; }
    if (wu && wu.style.display !== 'none') { wu.style.display = 'none'; wu.dataset.s63h = '1'; }
  }
  function soreRefresh() { const dk = selDk(); if (dk) { try { loadWorkoutDay(dk); } catch (e) { console.warn(e); } } }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-sore],[data-sact],[data-spump],[data-spdis],[data-spoff]'); if (!b) return;
    const st = soreGet(); st.d = st.d || {}; st.rest = st.rest || {}; const date = todayISO(), dk = selDk();
    const rec = st.d[date] = Object.assign({ dk, m: {} }, st.d[date] || {}); rec.dk = dk; rec.m = rec.m || {};
    if (b.dataset.sore) {
      const [g, v] = b.dataset.sore.split(':'); const lv = +v;
      rec.m[g] = lv;
      if (lv === 2) st.rest[g] = { from: date, until: addDays(date, 2) };
      else if (st.rest[g] && st.rest[g].from === date) delete st.rest[g];
      if (!Object.keys(rec.m).some(k => rec.m[k] === 2) && rec.act === 'skip') rec.act = null;
    } else if (b.dataset.sact) {
      const a = b.dataset.sact;
      if (a === 'undo' || (a === 'skip' && !Object.keys(rec.m).some(k => rec.m[k] === 2))) { rec.act = null; if (st.move && st.move.from === date) delete st.move; }
      else { rec.act = a; if (a === 'move') st.move = { from: date, to: addDays(date, 1), dk }; else if (st.move && st.move.from === date) delete st.move; }
    } else if (b.dataset.spump) { st.pump = st.pump || {}; st.pump[b.dataset.spump] = 1; }
    else if (b.dataset.spdis) { st.pumpDis = st.pumpDis || {}; st.pumpDis[b.dataset.spdis] = date; }
    else if (b.dataset.spoff) { if (st.pump) delete st.pump[b.dataset.spoff]; }
    soreSet(st); soreRefresh();
  });
  // al día siguiente de «pasar la sesión a mañana» se carga esa sesión
  if (typeof window.detectAndSetDay === 'function') {
    const prevD = window.detectAndSetDay;
    window.detectAndSetDay = function () {
      const r = prevD.apply(this, arguments);
      try { const st = soreGet(), mv = st.move, sel = $('select-day'); if (mv && mv.to === todayISO() && sel && sel.value !== mv.dk && Array.from(sel.options).some(o => o.value === mv.dk)) { sel.value = mv.dk; loadWorkoutDay(mv.dk); } } catch (e) { console.warn(e); }
      return r;
    };
  }
  window.hpSoreCoach = function () {
    try {
      const st = soreGet(), date = todayISO(), dk = selDk(); const gs = dk ? dayGroups(dk) : [];
      const parts = gs.map(g => [g, lvlFor(st, g, date).v]).filter(x => x[1] != null).map(x => gName(x[0]) + ' ' + T('sLvl')[x[1]]);
      const rec = (st.d || {})[date]; if (rec && rec.act) parts.push('→ ' + ({ move: T('sMove'), active: T('sActive') }[rec.act] || rec.act));
      if (st.pump) Object.keys(st.pump).filter(d => st.pump[d]).forEach(d => parts.push(T('sPumpOn', { d: dayName(d) })));
      return T('sCoach', { x: parts.length ? parts.join(', ') : T('sCoachN') });
    } catch (e) { return ''; }
  };
  // marcas en cada ejercicio ajustado / salteado
  function decorateSore() {
    const box = $('exercises-container'); if (!box) return;
    box.querySelectorAll('.exercise-card[id^="card_"]').forEach(card => {
      const m = /^card_(.+)_(\d+)$/.exec(card.id); if (!m) return; const ex = exFor(m[1], m[2]); if (!ex) return;
      card.querySelectorAll('.sore-chip,.sore-skipnote,.fin-chip').forEach(x => x.remove());
      card.classList.toggle('sore-skip', !!ex.soreSkip);
      const meta = card.querySelector('.exercise-meta');
      if (ex.finisher) { const f = document.createElement('span'); f.className = 'angle-chip fin-chip'; f.textContent = '🏁 ' + T(ex.finisher === 'abs' ? 'finAbs' : 'finFa'); const t0 = card.querySelector('.exercise-title'); if (t0) t0.insertAdjacentElement('afterend', f); }
      if (ex.soreSkip) { const n = document.createElement('div'); n.className = 'sore-skipnote'; n.textContent = T('sSkipped', { m: gName(gOf(ex)) }); if (meta) meta.insertAdjacentElement('beforebegin', n); }
      else if (ex.soreAdj) { const s = document.createElement('span'); s.className = 'angle-chip sore-chip'; s.textContent = ex.soreAdj === 'pump' ? T('pumpChip') + (ex.soreFrom ? ' · ' + exName(ex.soreFrom) + ' → ' + exName(ex.name) : '') : '🩹 ' + T('soreWhy') + (ex.soreFrom ? ' · ' + exName(ex.soreFrom) + ' → ' + exName(ex.name) : ''); if (meta) meta.insertAdjacentElement('beforebegin', s); }
    });
    // la caja «Carga sugerida» muestra la misma carga ajustada que el objetivo de hoy
    box.querySelectorAll('.exercise-card[id^="card_"]').forEach(card => {
      const m = /^card_(.+)_(\d+)$/.exec(card.id); const tg = m && window._apTargets && window._apTargets[m[1] + '_' + m[2]];
      const rb = card.querySelector('.rec-box:not(.bw-box)'); if (!tg || !tg.sore || !rb || !(+tg.w > 0)) return;
      const ex = exFor(m[1], m[2]); const why = ex && ex.soreAdj === 'pump' ? T('pumpChip') : T('soreWhy');
      try { rb.innerHTML = t('ex.suggested', { w: esc(window.hpU.fmt(tg.w) + ' (' + why + ')') }); } catch (e) {}
    });
    box.querySelectorAll('.ss-block').forEach(b => { const cs = b.querySelectorAll('.exercise-card[id^="card_"]'); b.classList.toggle('sore-skip', cs.length > 0 && Array.from(cs).every(c => c.classList.contains('sore-skip'))); });
  }

  // =====================================================================
  // ENGANCHES: después de dibujar la rutina
  // =====================================================================
  function refreshWorkout() { const dk = selDk(); if (dk && user()) { try { loadWorkoutDay(dk); } catch (e) { console.warn(e); } } }
  if (typeof window.loadWorkoutDay === 'function') {
    const prevL = window.loadWorkoutDay;
    window.loadWorkoutDay = function () {
      const r = prevL.apply(this, arguments);
      try { decorateLoads(); } catch (e) { console.warn('v63 loads', e); }
      try { decorateSore(); renderSore(); } catch (e) { console.warn('v63 sore', e); }
      try { unitPrefs(); } catch (e) {}
      return r;
    };
  }
  let CSS = `
  .u63-tg{all:unset;cursor:pointer;display:inline-block;margin-left:4px;padding:2px 7px;border-radius:999px;background:rgba(255,107,26,.16);color:var(--orange-light,#ffaa66);font-size:.7rem;font-weight:800;letter-spacing:.02em;white-space:nowrap}
  .u63-tg:focus-visible{outline:2px solid var(--accent)}
  .u63-pref{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.07)}
  .u63-pref small{flex-basis:100%;margin:0}
  .sore-sub{margin:0 0 4px;color:var(--text-muted);font-size:.8rem;font-weight:700}
  .sore-how{margin:0 0 12px}
  .sore-rows{display:flex;flex-direction:column;gap:10px;margin-bottom:12px}
  .sore-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06)}
  .sore-g{font-weight:700;display:flex;flex-direction:column;gap:2px}
  .sore-auto{color:#fca5a5;font-size:.72rem;font-weight:600}
  .sore-ch{display:flex;gap:6px}
  .sore-b{all:unset;cursor:pointer;min-width:54px;text-align:center;padding:8px 10px;border-radius:999px;font-size:.8rem;font-weight:700;background:rgba(255,255,255,.06);color:var(--text-muted);border:1px solid rgba(255,255,255,.08)}
  .sore-b:focus-visible{outline:2px solid var(--accent)}
  .sore-b.s0.on{background:rgba(16,185,129,.18);color:#34d399;border-color:rgba(16,185,129,.5)}
  .sore-b.s1.on{background:rgba(245,158,11,.18);color:#fbbf24;border-color:rgba(245,158,11,.55)}
  .sore-b.s2.on{background:rgba(239,68,68,.18);color:#f87171;border-color:rgba(239,68,68,.55)}
  .sore-info,.sore-warn{margin:10px 0;padding:10px 12px;border-radius:12px;font-size:.86rem;line-height:1.4}
  .sore-info{background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.35)}
  .sore-warn{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.4)}
  .sore-q{margin:12px 0 6px}
  .sore-acts{display:flex;flex-direction:column;gap:8px}
  .sore-acts .btn-3d{width:100%;white-space:normal;text-align:left;justify-content:flex-start}
  .sore-pump{margin:12px 0;padding:10px 12px;border-radius:12px;background:rgba(99,102,241,.1);border:1px solid rgba(99,102,241,.4)}
  .sore-pump p{margin:0 0 8px;font-size:.86rem;line-height:1.4}
  .sore-why{margin-top:12px}.sore-why summary{cursor:pointer;font-weight:700;color:var(--orange-light,#ffaa66)}.sore-why p{font-size:.84rem;line-height:1.5;color:var(--text-muted)}
  .sore-active{background:var(--surface-elevated);border:1px solid rgba(99,102,241,.45);border-radius:16px;padding:14px 16px;margin:0 0 14px}
  .sore-active h3{margin:4px 0 8px}.sore-active ul{margin:0 0 8px 18px;padding:0;line-height:1.5}
  .sore-chip{background:rgba(245,158,11,.14)!important;color:#fbbf24!important;white-space:normal}
  .fin-chip{background:rgba(16,185,129,.14)!important;color:#34d399!important}
  .sore-skipnote{margin:8px 0;padding:8px 12px;border-radius:10px;background:rgba(239,68,68,.12);color:#fca5a5;font-weight:700;font-size:.85rem}
  .sore-skip.ux-closed{opacity:.55}
  .sore-skip .sets-table-wrapper{opacity:.45;pointer-events:none}
  `;
  CSS += 'body:has(.timer-bubble[style*="block"]) #workout-tab{padding-bottom:190px}';
  (function () { const st = document.createElement('style'); st.id = 'v63-css'; st.textContent = CSS; document.head.appendChild(st); })();

  // arranque: cuando hay sesión, se restaura descanso, pestaña, día y scroll
  (function boot() {
    const t0 = Date.now();
    (function wait() {
      if (user() && window._hpCloudLoaded && $('select-day') && $('select-day').value) {
        try { const cu = CS.get('hp_unit', null); if (cu && cu !== U.unit()) { localStorage.setItem('hp_unit', cu); refreshWorkout(); } } catch (e) {}
        setTimeout(restoreUI, 60); return;
      }
      if (Date.now() - t0 < 30000) setTimeout(wait, 120);
    })();
  })();
})();
