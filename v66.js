/* v66 · Hipertrofia Pro
   PDE-19 perfiles de gimnasio con máquinas disponibles
   PDE-20 ventana emergente de RIR solo al completar la última serie (y pasa al siguiente ejercicio)
   PDE-21 ejercicios alternados/unilaterales: peso dividido en 2 por lado
   PDE-22 tiempo estimado total de la sesión del día */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const L = () => { try { return LANG === 'en' || LANG === 'pt' ? LANG : 'es'; } catch (e) { return 'es'; } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const user = () => { try { return currentUser || null; } catch (e) { return null; } };
  const today = () => { try { return getTodayISO(); } catch (e) { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } };
  const toast = m => { try { showToast(m); } catch (e) {} };
  const exLabel = n => { try { return typeof exName === 'function' ? exName(n) : n; } catch (e) { return n; } };

  const TX = {
    es: {
      gymBtn: '🏋️ Gimnasio', gymBtnOn: '🏋️ {n}', gymT: '🏋️ Tus gimnasios', gymSub: 'Elegí en qué gimnasio entrenás hoy. Si falta una máquina, la rutina se adapta sola sin cambiar tu plan base.',
      gymDef: 'Mi gimnasio (todo disponible)', gymDefSub: 'Mantiene tu rutina exacta sin restricciones.',
      gymAdd: '+ Agregar gimnasio', gymNew: 'Nuevo gimnasio', gymEdit: 'Editar gimnasio', gymName: 'Nombre del gimnasio', gymPh: 'Ej.: Atlas Gym, Factory Gym',
      gymNameErr: 'Escribí el nombre del gimnasio.', gymAll: 'Todas', gymBasic: 'Básico', gymNone: 'Ninguna', gymSave: 'Guardar', gymCancel: 'Cancelar', gymBack: 'Volver', gymClose: 'Cerrar',
      gymDelAsk: '¿Eliminar «{n}»?', gymSwitched: 'Gimnasio activo: {n}', gymSwitchedDef: 'Volviste a tu gimnasio completo', gymSaved: 'Gimnasio guardado: {n}',
      gymCount: '{k}/{t} equipos', gymAdapted: '🏢 Adaptado para {g} · antes: {o}', gymEqNote: 'Marcá las máquinas y equipos que tiene este gimnasio:',
      catFree: 'Pesos libres y barras', catCab: 'Poleas y Multipower', catUp: 'Máquinas tren superior', catLo: 'Máquinas tren inferior',
      eq: {
        barbell: 'Barra, rack y banco plano', dumbbells: 'Mancuernas y banco inclinado', bars_bw: 'Paralelas / barra de dominadas', bands_wheel: 'Bandas elásticas / rueda abdominal',
        cables: 'Poleas / cruce de cables', pulldown: 'Jalón al pecho (Pulldown)', smith: 'Multipower (Smith)',
        peck_deck: 'Peck Deck / Aperturas en máquina', chest_mach: 'Press pecho / hombros / fondos en máquina', row_mach: 'Remo en máquina / Remo en T', scott_mach: 'Banco Scott / Crunch en máquina',
        leg_press: 'Prensa de piernas 45°', hack: 'Sentadilla Hack / Péndulo', leg_ext: 'Extensión de cuádriceps', leg_curl: 'Curl femoral (máquina)', glute_mach: 'Máquinas de glúteo / Abductor / Hiperext.', calf_mach: 'Pantorrillera (gemelos en máquina)'
      },
      rirT: '🎯 Última serie completada', rirQ: '¿Cuántas repeticiones te sobraron en la última serie?', rirSkip: 'Omitir',
      rirOpts: [['0', 'Al fallo'], ['1', 'Muy cerca'], ['2', 'Justo'], ['3', 'Sobrado'], ['4+', 'Liviano']],
      rirSaved: 'RIR {v} guardado · se usa en tu próxima sesión', rirDoneDay: '🎉 ¡Completaste todos los ejercicios de hoy!',
      rirBadge: 'RIR última serie: {v}',
      uniChip: '↔️ Alternado / Unilateral', perSide: '{v} {u} por lado', perSideHint: '({v} {u} por lado)',
      durPill: '⏱️ ~{t}', durRem: '⏱️ ~{t} rest.', durDone: '⏱️ ✓ Listo',
      durT: '⏱️ Tiempo estimado de hoy', durWarm: '🔥 Calentamiento y aprox.', durWeights: '🏋️ Pesas ({e} ejerc. · {s} series)', durCardio: '🚶 Cardio suave post-pesas',
      durTot: 'Total estimado', durLeft: 'Tiempo restante', durNote: 'Calculado según tus series, descansos, biseries y ejercicios unilaterales de hoy.'
    },
    en: {
      gymBtn: '🏋️ Gym', gymBtnOn: '🏋️ {n}', gymT: '🏋️ Your gyms', gymSub: 'Pick which gym you are training at today. Missing machines are swapped automatically without changing your base plan.',
      gymDef: 'My gym (all equipment)', gymDefSub: 'Keeps your exact routine with no restrictions.',
      gymAdd: '+ Add gym', gymNew: 'New gym', gymEdit: 'Edit gym', gymName: 'Gym name', gymPh: 'e.g. Atlas Gym, Factory Gym',
      gymNameErr: 'Enter a gym name.', gymAll: 'All', gymBasic: 'Basic', gymNone: 'None', gymSave: 'Save', gymCancel: 'Cancel', gymBack: 'Back', gymClose: 'Close',
      gymDelAsk: 'Delete "{n}"?', gymSwitched: 'Active gym: {n}', gymSwitchedDef: 'Back to your full gym', gymSaved: 'Gym saved: {n}',
      gymCount: '{k}/{t} items', gymAdapted: '🏢 Adapted for {g} · was: {o}', gymEqNote: 'Select the machines and equipment available at this gym:',
      catFree: 'Free weights & bars', catCab: 'Cables & Smith', catUp: 'Upper-body machines', catLo: 'Lower-body machines',
      eq: {
        barbell: 'Barbell, rack & flat bench', dumbbells: 'Dumbbells & incline bench', bars_bw: 'Dip bars / pull-up bar', bands_wheel: 'Bands / ab wheel',
        cables: 'Cables / crossover', pulldown: 'Lat pulldown', smith: 'Smith machine',
        peck_deck: 'Peck Deck / fly machine', chest_mach: 'Chest / shoulder / dip machine', row_mach: 'Row machine / T-Bar row', scott_mach: 'Preacher curl / Crunch machine',
        leg_press: '45° Leg press', hack: 'Hack / Pendulum squat', leg_ext: 'Leg extension', leg_curl: 'Leg curl machine', glute_mach: 'Glute / Abductor / Back ext. machine', calf_mach: 'Calf raise machine'
      },
      rirT: '🎯 Last set completed', rirQ: 'How many reps did you have left on the last set?', rirSkip: 'Skip',
      rirOpts: [['0', 'Failure'], ['1', 'Very close'], ['2', 'Just right'], ['3', 'Had room'], ['4+', 'Light']],
      rirSaved: 'RIR {v} saved · used for your next session', rirDoneDay: '🎉 You finished all exercises for today!',
      rirBadge: 'Last-set RIR: {v}',
      uniChip: '↔️ Alternating / Unilateral', perSide: '{v} {u} per side', perSideHint: '({v} {u} per side)',
      durPill: '⏱️ ~{t}', durRem: '⏱️ ~{t} left', durDone: '⏱️ ✓ Done',
      durT: '⏱️ Estimated session time', durWarm: '🔥 Warm-up & ramp sets', durWeights: '🏋️ Weights ({e} ex. · {s} sets)', durCardio: '🚶 Post-weights easy cardio',
      durTot: 'Estimated total', durLeft: 'Time remaining', durNote: 'Calculated from today\'s sets, rest intervals, supersets, and unilateral lifts.'
    },
    pt: {
      gymBtn: '🏋️ Academia', gymBtnOn: '🏋️ {n}', gymT: '🏋️ Suas academias', gymSub: 'Escolha em qual academia vai treinar hoje. Se faltar uma máquina, o treino se adapta sem mudar seu plano base.',
      gymDef: 'Minha academia (tudo disponível)', gymDefSub: 'Mantém seu treino exato sem restrições.',
      gymAdd: '+ Adicionar academia', gymNew: 'Nova academia', gymEdit: 'Editar academia', gymName: 'Nome da academia', gymPh: 'Ex.: Atlas Gym, Factory Gym',
      gymNameErr: 'Digite o nome da academia.', gymAll: 'Todas', gymBasic: 'Básico', gymNone: 'Nenhuma', gymSave: 'Salvar', gymCancel: 'Cancelar', gymBack: 'Voltar', gymClose: 'Fechar',
      gymDelAsk: 'Excluir "{n}"?', gymSwitched: 'Academia ativa: {n}', gymSwitchedDef: 'Você voltou à sua academia completa', gymSaved: 'Academia salva: {n}',
      gymCount: '{k}/{t} itens', gymAdapted: '🏢 Adaptado para {g} · antes: {o}', gymEqNote: 'Marque as máquinas e equipamentos disponíveis nesta academia:',
      catFree: 'Pesos livres e barras', catCab: 'Polias e Smith', catUp: 'Máquinas superiores', catLo: 'Máquinas inferiores',
      eq: {
        barbell: 'Barra, rack e banco reto', dumbbells: 'Halteres e banco inclinado', bars_bw: 'Paralelas / barra fixa', bands_wheel: 'Elásticos / roda abdominal',
        cables: 'Polias / crossover', pulldown: 'Puxada alta (Pulldown)', smith: 'Smith (Multipower)',
        peck_deck: 'Peck Deck / voador', chest_mach: 'Supino / ombro / mergulho máquina', row_mach: 'Remada máquina / Cavalinho (T)', scott_mach: 'Banco Scott / Abdominal máquina',
        leg_press: 'Leg press 45°', hack: 'Agachamento Hack / Pêndulo', leg_ext: 'Cadeira extensora', leg_curl: 'Mesa / cadeira flexora', glute_mach: 'Glúteo / Abdutora / Hiperextensão', calf_mach: 'Panturrilha máquina'
      },
      rirT: '🎯 Última série concluída', rirQ: 'Quantas repetições sobraram na última série?', rirSkip: 'Pular',
      rirOpts: [['0', 'Na falha'], ['1', 'Bem perto'], ['2', 'Na medida'], ['3', 'Com sobra'], ['4+', 'Leve']],
      rirSaved: 'RIR {v} salvo · usado na próxima sessão', rirDoneDay: '🎉 Você concluiu todos os exercícios de hoje!',
      rirBadge: 'RIR última série: {v}',
      uniChip: '↔️ Alternado / Unilateral', perSide: '{v} {u} por lado', perSideHint: '({v} {u} por lado)',
      durPill: '⏱️ ~{t}', durRem: '⏱️ ~{t} rest.', durDone: '⏱️ ✓ Pronto',
      durT: '⏱️ Tempo estimado de hoje', durWarm: '🔥 Aquecimento e aprox.', durWeights: '🏋️ Musculação ({e} exerc. · {s} séries)', durCardio: '🚶 Cardio leve pós-treino',
      durTot: 'Total estimado', durLeft: 'Tempo restante', durNote: 'Calculado pelas séries, descansos, biséries e exercícios unilaterais de hoje.'
    }
  };
  const T = (k, o) => {
    const v = (TX[L()] || TX.es)[k];
    if (typeof v !== 'string') return v;
    return o ? v.replace(/\{(\w+)\}/g, (m, x) => o[x] != null ? o[x] : m) : v;
  };
  const fmtN = v => {
    const r = Math.round(v * 2) / 2;
    const s = r % 1 ? r.toFixed(1) : String(Math.round(r));
    return L() === 'en' ? s : s.replace('.', ',');
  };
  const fmtDur = min => {
    min = Math.max(1, Math.round(min));
    if (min < 60) return `${min} min`;
    const h = Math.floor(min / 60), m = min % 60;
    return m ? `${h} h ${m} min` : `${h} h`;
  };

  // =====================================================================
  // PDE-21 · DETECTOR DE EJERCICIOS ALTERNADOS / UNILATERALES
  // =====================================================================
  const ALT_UNI_RX = /unilateral|altern[ao]|alternad|a un brazo|a una mano|a una pierna|one[- ]?arm|single[- ]?(arm|leg)|b[uú]lgara|zancada|estocada|step-?up|una pierna|un brazo|patada de (gl[uú]teo|tr[ií]ceps)|bayesian|abducci[oó]n en polea|elevaciones laterales en polea|remo\b.*mancuerna/i;
  const NO_WEIGHT_UNI_RX = /plancha lateral|caminata lateral con banda|abducci[oó]n con banda|cardio|liss|movilidad|estiramiento|foam/i;
  function isAltUni(name) {
    const s = String(name || '');
    if (!s || NO_WEIGHT_UNI_RX.test(s)) return false;
    return ALT_UNI_RX.test(s);
  }
  window.hpIsAltUni = isAltUni;

  function unitLab() { try { return window.hpU ? window.hpU.lab() : 'kg'; } catch (e) { return 'kg'; } }
  function updateSideEl(inp) {
    if (!inp || !inp.dataset || inp.dataset.v66Uni !== '1') return;
    const sp = inp.parentElement && inp.parentElement.querySelector('.v66-side');
    if (!sp) return;
    const raw = parseFloat(inp.value) || parseFloat(inp.placeholder);
    if (!(raw > 0)) { sp.textContent = ''; sp.style.display = 'none'; return; }
    sp.textContent = T('perSide', { v: fmtN(raw / 2), u: unitLab() });
    sp.style.display = 'block';
  }
  function decorateUnilateral() {
    const box = $('exercises-container'); if (!box || !user()) return;
    let prog = null; try { prog = getProgramForUser(getUsersDB()[user()] || {}); } catch (e) { return; }
    box.querySelectorAll('.exercise-card[id^="card_"]').forEach(card => {
      const m = card.id.match(/^card_(.+)_(\d+)$/); if (!m) return;
      const dk = m[1], i = +m[2], ex = prog[dk] && prog[dk].exercises[i];
      if (!ex) return;
      const uni = isAltUni(ex.name);
      card.querySelectorAll('.v66-uni-chip, .v66-side, .v66-side-hint').forEach(x => x.remove());
      if (!uni) return;
      card.dataset.v66Uni = '1';
      // badge en el encabezado de la tarjeta
      const chip = document.createElement('span');
      chip.className = 'angle-chip v66-uni-chip';
      chip.textContent = T('uniChip');
      const anchor = card.querySelector('.v66-gym-chip') || card.querySelector('.angle-chip.swapped') || card.querySelector('.angle-chip') || card.querySelector('.exercise-title');
      if (anchor) anchor.insertAdjacentElement('afterend', chip);
      // división por lado en cada fila de carga
      card.querySelectorAll(`input[id^="w_${dk}_${i}_"]`).forEach(inp => {
        if (inp.type === 'hidden') return;
        inp.dataset.v66Uni = '1';
        const sp = document.createElement('span');
        sp.className = 'v66-side';
        inp.insertAdjacentElement('afterend', sp);
        if (!inp._v66Side) {
          inp._v66Side = 1;
          inp.addEventListener('input', () => updateSideEl(inp));
          inp.addEventListener('change', () => updateSideEl(inp));
        }
        updateSideEl(inp);
      });
      // sugerencia por lado en .ap-box o .rec-box
      const uLab = unitLab();
      const ap = card.querySelector('.ap-box');
      if (ap) {
        const mm = /@\s*([\d.,]+)\s*(kg|lb)/i.exec(ap.textContent);
        if (mm) {
          const val = parseFloat(mm[1].replace(',', '.'));
          if (val > 0) {
            const h = document.createElement('span');
            h.className = 'v66-side-hint';
            h.textContent = ' ' + T('perSideHint', { v: fmtN(val / 2), u: mm[2].toLowerCase() });
            const sm = ap.querySelector('small');
            if (sm) ap.insertBefore(h, sm); else ap.appendChild(h);
          }
        }
      }
      const rb = card.querySelector('.rec-box:not(.bw-box) strong');
      if (rb) {
        const mm = /([\d.,]+)\s*(kg|lb)/i.exec(rb.textContent);
        if (mm) {
          const val = parseFloat(mm[1].replace(',', '.'));
          if (val > 0) {
            const h = document.createElement('span');
            h.className = 'v66-side-hint';
            h.textContent = ' ' + T('perSideHint', { v: fmtN(val / 2), u: (mm[2] || uLab).toLowerCase() });
            rb.insertAdjacentElement('afterend', h);
          }
        }
      }
    });
  }

  // =====================================================================
  // PDE-19 · PERFILES DE GIMNASIO Y MÁQUINAS DISPONIBLES
  // =====================================================================
  const EQ_CATS = [
    ['catFree', ['barbell', 'dumbbells', 'bars_bw', 'bands_wheel']],
    ['catCab', ['cables', 'pulldown', 'smith']],
    ['catUp', ['peck_deck', 'chest_mach', 'row_mach', 'scott_mach']],
    ['catLo', ['leg_press', 'hack', 'leg_ext', 'leg_curl', 'glute_mach', 'calf_mach']]
  ];
  const ALL_EQ = EQ_CATS.flatMap(c => c[1]);
  const BASIC_EQ = ['barbell', 'dumbbells', 'bars_bw', 'cables', 'pulldown'];

  // devuelve lista de opciones válidas (OR): basta con que el gimnasio tenga una de las opciones
  function exEquip(name) {
    const n = String(name || '');
    if (!n || /flexiones|plancha|vac[ií]o abdominal|fondos entre bancos|sentadilla sissy|elevaciones de piernas en banco|caminata o bici|cardio liss|bici est[aá]tica|caminadora|el[ií]ptica|movilidad|estiramientos|foam roller|curl n[oó]rdico|zancadas caminando/i.test(n)) return [];
    if (/hack|p[eé]ndulo/i.test(n)) return ['hack'];
    if (/prensa/i.test(n)) return ['leg_press'];
    if (/peck deck/i.test(n)) return ['peck_deck'];
    if (/extensi[oó]n de cu[aá]driceps/i.test(n)) return ['leg_ext'];
    if (/curl femoral/i.test(n)) return ['leg_curl'];
    if (/hiperextensi[oó]n|abducci[oó]n de cadera en m[aá]quina|hip thrust en m[aá]quina|patada de gl[uú]teo en m[aá]quina/i.test(n)) return ['glute_mach'];
    if (/scott|crunch en m[aá]quina/i.test(n)) return ['scott_mach'];
    if (/elevaci[oó]n de talones.*multipower/i.test(n)) return ['smith'];
    if (/elevaci[oó]n de talones.*mancuerna/i.test(n)) return ['dumbbells'];
    if (/elevaci[oó]n de talones/i.test(n)) return ['calf_mach'];
    if (/press inclinado en m[aá]quina o multipower|encogimientos en m[aá]quina o multipower|puente de gl[uú]teo en m[aá]quina o multipower/i.test(n)) return ['chest_mach', 'smith'];
    if (/multipower|smith/i.test(n)) return ['smith'];
    if (/jal[oó]n/i.test(n)) return ['pulldown'];
    if (/remo en t|remo con apoyo de pecho|remo en m[aá]quina/i.test(n)) return ['row_mach'];
    if (/m[aá]quina/i.test(n)) return ['chest_mach'];
    if (/polea|cruce de poleas|face pull|pushdown|pull-?through|bayesian|cuerda/i.test(n)) return ['cables'];
    if (/dominadas|fondos en paralelas|elevaciones de piernas colgado/i.test(n)) return ['bars_bw'];
    if (/banda|rueda abdominal/i.test(n)) return ['bands_wheel'];
    if (/barra o mancuerna/i.test(n)) return ['barbell', 'dumbbells'];
    if (/mancuerna|goblet|press arnold|b[uú]lgara|zancada|step-?up|curl martillo$/i.test(n)) return ['dumbbells'];
    if (/barra|peso muerto|sentadilla libre|hip thrust|puente de gl[uú]teo|buenos d[ií]as|press cerrado|remo al ment[oó]n|press de banca|press inclinado|press militar|press franc[eé]s|curl de mu[ñn]eca/i.test(n)) return ['barbell'];
    return [];
  }
  function exFits(name, eqSet) {
    const req = exEquip(name);
    if (!req.length) return true;
    return req.some(k => eqSet.has(k));
  }

  const GYM_LS = 'hp_gyms_v66';
  const GYM_CK = () => `hp_gyms_${user()}`;
  function gymGet() {
    let c = null, l = null;
    try { if (user()) c = JSON.parse(cloudStore.getItem(GYM_CK()) || 'null'); } catch (e) {}
    try { const raw = JSON.parse(localStorage.getItem(GYM_LS) || 'null'); if (raw && (!user() || raw.email === user())) l = raw; } catch (e) {}
    let st = (l && l.at && (!c || !c.at || l.at > c.at)) ? l : (c || l || { active: null, list: [] });
    if (!Array.isArray(st.list)) st.list = [];
    return st;
  }
  function gymSave(st) {
    st.at = new Date().toISOString();
    st.email = user() || '';
    try { localStorage.setItem(GYM_LS, JSON.stringify(st)); } catch (e) {}
    try { if (user() && window._hpCloudLoaded) cloudStore.setItem(GYM_CK(), JSON.stringify({ active: st.active, list: st.list, at: st.at })); } catch (e) {}
  }
  function activeGym() {
    const st = gymGet();
    if (!st.active) return null;
    return st.list.find(g => g.id === st.active) || null;
  }
  window.hpActiveGym = activeGym;

  // adaptar ejercicios del programa al gimnasio activo sin tocar plan base ni hp_daylock_
  const prevGPU = window.getProgramForUser;
  if (typeof prevGPU === 'function') {
    window.getProgramForUser = function () {
      const p = prevGPU.apply(this, arguments);
      try {
        const gym = activeGym();
        if (!gym || !Array.isArray(gym.eq)) return p;
        const eqSet = new Set(gym.eq);
        const out = Object.assign({}, p);
        Object.keys(out).forEach(dk => {
          const d = out[dk];
          if (!d || !d.exercises || !d.exercises.length || d.recovery) return;
          let changed = false;
          const exs = d.exercises.map(e => Object.assign({}, e));
          exs.forEach((ex, i) => {
            if (exFits(ex.name, eqSet)) return;
            const grpKey = (typeof HP_EX2ALT !== 'undefined') ? (HP_EX2ALT[ex.origName || ex.name] || HP_EX2ALT[ex.name]) : null;
            const cands = grpKey && HP_ALT[grpKey] ? HP_ALT[grpKey].slice(1) : [];
            const mates = typeof hpGroupMates === 'function' ? hpGroupMates(exs, i) : [];
            const lat = mates.length && typeof hpUni === 'function' ? hpUni(exs[mates[0]].name) : null;
            const used = new Set(exs.map((x, j) => j === i ? '' : x.name));
            const pick = cands.find(c => c !== ex.name && !used.has(c) && exFits(c, eqSet) && (lat == null || hpUni(c) === lat))
              || cands.find(c => c !== ex.name && exFits(c, eqSet) && (lat == null || hpUni(c) === lat));
            if (pick) {
              ex.gymFrom = ex.name;
              ex.gymAdapted = gym.name;
              ex.name = pick;
              if (typeof hpMult === 'function') ex.baseMultiplier = hpMult(pick);
              changed = true;
            }
          });
          if (changed) out[dk] = Object.assign({}, d, { exercises: exs });
        });
        return out;
      } catch (e) { console.warn('v66 gym', e); return p; }
    };
  }

  function decorateGymBadges() {
    const box = $('exercises-container'); if (!box || !user()) return;
    let prog = null; try { prog = getProgramForUser(getUsersDB()[user()] || {}); } catch (e) { return; }
    box.querySelectorAll('.exercise-card[id^="card_"]').forEach(card => {
      card.querySelectorAll('.v66-gym-chip').forEach(x => x.remove());
      const m = card.id.match(/^card_(.+)_(\d+)$/); if (!m) return;
      const ex = prog[m[1]] && prog[m[1]].exercises[+m[2]];
      if (!ex || !ex.gymAdapted) return;
      const sp = document.createElement('span');
      sp.className = 'angle-chip v66-gym-chip';
      sp.textContent = T('gymAdapted', { g: ex.gymAdapted, o: exLabel(ex.gymFrom) });
      const anchor = card.querySelector('.angle-chip.swapped') || card.querySelector('.angle-chip') || card.querySelector('.exercise-title');
      if (anchor) anchor.insertAdjacentElement('afterend', sp);
    });
  }

  // --- hoja de gestión de gimnasios ---
  let gymMode = 'list', gymEditId = null, gymDraftName = '', gymDraftEq = new Set();
  function gymSheetHTML() {
    const st = gymGet();
    if (gymMode === 'edit') {
      const cats = EQ_CATS.map(([ck, keys]) => {
        const items = keys.map(k => {
          const on = gymDraftEq.has(k);
          return `<button type="button" class="v66-eq${on ? ' on' : ''}" aria-pressed="${on}" data-v66eq="${k}"><span>${on ? '✓' : '○'}</span>${esc(T('eq')[k])}</button>`;
        }).join('');
        return `<div class="v66-cat"><b>${esc(T(ck))}</b><div class="v66-eqs">${items}</div></div>`;
      }).join('');
      return `<div class="v65-box v66-gbox" role="dialog" aria-modal="true" aria-labelledby="v66-gt">
        <h3 id="v66-gt">${esc(gymEditId ? T('gymEdit') : T('gymNew'))}</h3>
        <label class="v66-lbl">${esc(T('gymName'))}<input type="text" id="v66-gname" maxlength="40" value="${esc(gymDraftName)}" placeholder="${esc(T('gymPh'))}"></label>
        <p class="v65-sub" style="margin:8px 0 6px">${esc(T('gymEqNote'))}</p>
        <div class="v66-qrow">
          <button type="button" class="v66-qbtn" data-v66q="all">${esc(T('gymAll'))}</button>
          <button type="button" class="v66-qbtn" data-v66q="basic">${esc(T('gymBasic'))}</button>
          <button type="button" class="v66-qbtn" data-v66q="none">${esc(T('gymNone'))}</button>
        </div>
        <div class="v66-cats">${cats}</div>
        <div class="v65-btns">
          <button type="button" class="btn-3d btn-secondary btn-small" data-v66g="back">${esc(T('gymBack'))}</button>
          <button type="button" class="btn-3d btn-small" data-v66g="save">${esc(T('gymSave'))}</button>
        </div>
      </div>`;
    }
    const defOn = !st.active;
    const rows = st.list.map(g => {
      const on = st.active === g.id;
      return `<div class="v66-grow${on ? ' on' : ''}">
        <button type="button" class="v66-gsel" data-v66g="pick" data-id="${esc(g.id)}">
          <b>${on ? '✓ ' : ''}${esc(g.name)}</b>
          <small>${esc(T('gymCount', { k: (g.eq || []).length, t: ALL_EQ.length }))}</small>
        </button>
        <div class="v66-gact">
          <button type="button" class="v66-ico" data-v66g="edit" data-id="${esc(g.id)}" aria-label="${esc(T('gymEdit'))}">✏️</button>
          <button type="button" class="v66-ico" data-v66g="del" data-id="${esc(g.id)}" aria-label="Eliminar">🗑️</button>
        </div>
      </div>`;
    }).join('');
    return `<div class="v65-box v66-gbox" role="dialog" aria-modal="true" aria-labelledby="v66-gt">
      <h3 id="v66-gt">${esc(T('gymT'))}</h3>
      <p class="v65-sub">${esc(T('gymSub'))}</p>
      <div class="v66-glist">
        <div class="v66-grow${defOn ? ' on' : ''}">
          <button type="button" class="v66-gsel" data-v66g="pick" data-id="">
            <b>${defOn ? '✓ ' : ''}${esc(T('gymDef'))}</b>
            <small>${esc(T('gymDefSub'))}</small>
          </button>
        </div>
        ${rows}
      </div>
      <div class="v65-btns" style="justify-content:space-between">
        <button type="button" class="btn-3d btn-small" data-v66g="new">${esc(T('gymAdd'))}</button>
        <button type="button" class="btn-3d btn-secondary btn-small" data-v66g="close">${esc(T('gymClose'))}</button>
      </div>
    </div>`;
  }
  function openGymSheet() {
    gymMode = 'list';
    let ov = $('v66-gym-sheet');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'v66-gym-sheet'; ov.className = 'v65-ov';
      document.body.appendChild(ov);
      ov.addEventListener('click', e => { if (e.target === ov) closeGymSheet(); });
    }
    ov.innerHTML = gymSheetHTML(); ov.style.display = 'flex'; document.body.classList.add('sheet-open');
    try { history.pushState({ v66: 'gym' }, ''); ov._hist = true; } catch (e) {}
  }
  function closeGymSheet(fromPop) {
    const ov = $('v66-gym-sheet'); if (!ov || ov.style.display === 'none') return;
    ov.style.display = 'none'; document.body.classList.remove('sheet-open');
    if (ov._hist && !fromPop) { ov._hist = false; try { history.back(); } catch (e) {} }
    ov._hist = false;
  }
  function reloadRoutine() {
    try {
      const sel = $('select-day');
      if (sel && sel.value) loadWorkoutDay(sel.value);
      renderBar();
    } catch (e) { console.warn('v66 reload', e); }
  }

  // =====================================================================
  // PDE-20 · MODAL EMERGENTE DE RIR AL COMPLETAR LA ÚLTIMA SERIE
  // =====================================================================
  let rirCtx = null;
  function rirGet() { try { return JSON.parse(cloudStore.getItem(`hp_rir_${user()}`) || '{}') || {}; } catch (e) { return {}; } }
  function rirSet(r) {
    const ks = Object.keys(r);
    if (ks.length > 400) ks.slice(0, ks.length - 400).forEach(k => delete r[k]);
    if (user() && window._hpCloudLoaded) cloudStore.setItem(`hp_rir_${user()}`, JSON.stringify(r));
  }
  function decorateRirBadge() {
    const box = $('exercises-container'); if (!box || !user()) return;
    let prog = null; try { prog = getProgramForUser(getUsersDB()[user()] || {}); } catch (e) { return; }
    const log = rirGet(), td = today();
    box.querySelectorAll('.exercise-card.card-completed[id^="card_"]').forEach(card => {
      card.querySelectorAll('.v66-rir-done').forEach(x => x.remove());
      const m = card.id.match(/^card_(.+)_(\d+)$/); if (!m) return;
      const ex = prog[m[1]] && prog[m[1]].exercises[+m[2]]; if (!ex) return;
      const v = log[td + '|' + ex.name];
      if (v == null) return;
      const ap = card.querySelector('.ap-box'); if (!ap) return;
      const b = document.createElement('div'); b.className = 'v66-rir-done';
      b.textContent = '✓ ' + T('rirBadge', { v: v >= 4 ? '4+' : String(v) });
      ap.appendChild(b);
    });
  }
  function openRirModal(ctx) {
    rirCtx = ctx;
    window._v66RirPending = true;
    let ov = $('v66-rir-modal');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'v66-rir-modal'; ov.className = 'v65-ov v66-rir-ov';
      document.body.appendChild(ov);
    }
    const opts = T('rirOpts').map(([lbl, sub], idx) =>
      `<button type="button" class="v66-ropt" data-v66rir="${idx}"><b>${esc(lbl)}</b><small>${esc(sub)}</small></button>`
    ).join('');
    ov.innerHTML = `<div class="v65-box v66-rbox" role="dialog" aria-modal="true" aria-labelledby="v66-rt">
      <h3 id="v66-rt">${esc(T('rirT'))}</h3>
      <p class="v66-rex">${esc(exLabel(ctx.exName))}</p>
      <p class="v65-sub">${esc(T('rirQ'))}</p>
      <div class="v66-ropts">${opts}</div>
      <div class="v65-btns"><button type="button" class="btn-3d btn-secondary btn-small" data-v66rir="skip">${esc(T('rirSkip'))}</button></div>
    </div>`;
    ov.style.display = 'flex';
    const f = ov.querySelector('.v66-ropt'); if (f) f.focus();
  }
  function advanceAfterRir(ctx) {
    const box = $('exercises-container'); if (!box) return;
    const card = $(`card_${ctx.dk}_${ctx.i}`); if (!card) return;
    const item = card.closest('.ss-block') || card;
    // si está en biserie y el compañero todavía tiene series pendientes, nos quedamos en la biserie
    if (item.classList.contains('ss-block')) {
      const rows = item.querySelectorAll('.set-row'), done = item.querySelectorAll('.set-row.completed-row').length;
      if (rows.length && done < rows.length) return;
    }
    const items = Array.from(box.querySelectorAll(':scope > .ss-block, :scope > .exercise-card[id^="card_"]'));
    const idx = items.indexOf(item);
    const nx = items.slice(idx + 1).find(o => !o.querySelector(':scope > .ux-h .ux-bd.ok') && !o.classList.contains('card-completed') && !o.classList.contains('sore-skip'))
      || items.find(o => o !== item && !o.querySelector(':scope > .ux-h .ux-bd.ok') && !o.classList.contains('card-completed') && !o.classList.contains('sore-skip'));
    if (nx) {
      if (typeof window.uxOpenItem === 'function') {
        window.uxOpenItem(nx, {});
      } else {
        nx.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // último ejercicio del día completado
      try { if (typeof window.uxBack === 'function' && window.uxDepth && window.uxDepth()) window.uxBack(); } catch (e) {}
      toast(T('rirDoneDay'));
    }
  }
  function closeRirModal(val) {
    const ov = $('v66-rir-modal'); if (ov) ov.style.display = 'none';
    const ctx = rirCtx; rirCtx = null;
    window._v66RirPending = false;
    if (!ctx) return;
    if (val !== 'skip' && val != null) {
      const v = +val;
      const r = rirGet(); r[today() + '|' + ctx.exName] = v; rirSet(r);
      toast(T('rirSaved', { v: v >= 4 ? '4+' : String(v) }));
      decorateRirBadge();
    }
    setTimeout(() => advanceAfterRir(ctx), 180);
  }

  const prevCSW = window.completeSetWorkflow;
  if (typeof prevCSW === 'function') {
    window.completeSetWorkflow = function (dk, i, s) {
      // marcar bandera ANTES de llamar al original para que ux.js no avance antes del modal
      let willFinish = false, exObj = null;
      try {
        const prog = getProgramForUser(getUsersDB()[user()] || {});
        exObj = prog[dk] && prog[dk].exercises[i];
        const timed = typeof getTimedSeconds === 'function' ? getTimedSeconds(exObj) : 0;
        const isCardio = /cardio|liss|caminata|bici|el[ií]ptica|movilidad|estiramiento/i.test((exObj && (exObj.origName || exObj.name)) || '');
        if (exObj && !timed && !isCardio && s >= exObj.sets) {
          willFinish = true;
          window._v66RirPending = true;
        }
      } catch (e) {}
      const r = prevCSW.apply(this, arguments);
      try {
        renderBar();
        if (willFinish && exObj) {
          setTimeout(() => openRirModal({ dk, i, exName: exObj.name }), 220);
        }
      } catch (e) { window._v66RirPending = false; }
      return r;
    };
  }

  // =====================================================================
  // PDE-22 · TIEMPO ESTIMADO DE LA SESIÓN DEL DÍA
  // =====================================================================
  function cardioPlanMin() {
    try {
      const s = getSettings();
      const txt = s && s.phase && PHASES[s.phase] ? (PHASES[s.phase].cardio || '') : '';
      const m = txt.match(/(\d+)(?:\s*[-–]\s*(\d+))?\s*[×x]\s*(\d+)/);
      return m ? +m[3] : 20;
    } catch (e) { return 20; }
  }
  function cardioDoneToday() {
    try {
      const st = JSON.parse(cloudStore.getItem(`hp_cardio_${user()}`) || '{}') || {};
      return +((st.log || {})[today()] || 0) >= 10;
    } catch (e) { return false; }
  }
  function calcDuration(dk) {
    if (!user() || !dk || dk === 'descanso') return null;
    let day = null;
    try { day = getProgramForUser(getUsersDB()[user()] || {})[dk]; } catch (e) { return null; }
    if (!day || day.recovery || !day.exercises || !day.exercises.length) return null;
    const exs = day.exercises;
    const isCardioEx = e => /cardio|liss|caminata|bici|el[ií]ptica/i.test(e.origName || e.name || '');
    const blocks = [];
    let cardioExMin = 0, exCount = 0, setCount = 0, doneSets = 0;

    for (let i = 0; i < exs.length; i++) {
      const e = exs[i];
      if (e.soreSkip) continue;
      if (isCardioEx(e)) {
        const tm = typeof getTimedSeconds === 'function' ? getTimedSeconds(e) : 1200;
        cardioExMin += Math.round((tm || 1200) / 60);
        continue;
      }
      // agrupar biserie/superserie contigua
      if (e.group && e.group.id) {
        const grp = [{ e, i }];
        while (i + 1 < exs.length && exs[i + 1].group && exs[i + 1].group.id === e.group.id) {
          i++;
          if (!exs[i].soreSkip) grp.push({ e: exs[i], i });
        }
        blocks.push(grp);
      } else {
        blocks.push([{ e, i }]);
      }
    }
    if (!blocks.length) return null;

    let weightsSec = 0, remWeightsSec = 0, remBlocks = 0;
    const setDone = (idx, s) => {
      const row = $(`row_${dk}_${idx}_${s}`);
      if (row) return row.classList.contains('completed-row');
      try { const d = getSavedSetData(dk, idx, s); return !!(d && d.completed); } catch (e) { return false; }
    };
    const execFor = e => {
      const tm = typeof getTimedSeconds === 'function' ? getTimedSeconds(e) : 0;
      if (tm > 0) return tm;
      return isAltUni(e.name) ? 60 : 45;
    };

    blocks.forEach(grp => {
      let rounds = 0, remRounds = 0, roundExec = 0, maxRest = 0;
      grp.forEach(({ e, i }) => {
        exCount++;
        const S = Math.max(1, +e.sets || 3);
        setCount += S;
        rounds = Math.max(rounds, S);
        let dHere = 0;
        for (let s = 1; s <= S; s++) if (setDone(i, s)) dHere++;
        doneSets += dHere;
        remRounds = Math.max(remRounds, S - dHere);
        roundExec += execFor(e);
        maxRest = Math.max(maxRest, e.restSeconds != null ? +e.restSeconds : 90);
      });
      const switchSec = grp.length > 1 ? 15 * (grp.length - 1) : 0;
      weightsSec += rounds * (roundExec + switchSec) + Math.max(0, rounds - 1) * maxRest;
      if (remRounds > 0) {
        remBlocks++;
        remWeightsSec += remRounds * (roundExec + switchSec) + Math.max(0, remRounds - 1) * maxRest;
      }
    });
    weightsSec += Math.max(0, blocks.length - 1) * 75;
    if (remBlocks > 1) remWeightsSec += (remBlocks - 1) * 75;

    const warmMin = 10;
    const remWarmMin = doneSets > 0 ? 0 : warmMin;
    const weightsMin = Math.round(weightsSec / 60);
    const remWeightsMin = Math.round(remWeightsSec / 60);
    const cardioMin = cardioExMin > 0 ? cardioExMin : cardioPlanMin();
    const remCardioMin = cardioDoneToday() ? 0 : cardioMin;
    const totalMin = warmMin + weightsMin + cardioMin;
    const remMin = remWarmMin + remWeightsMin + remCardioMin;
    return { warmMin, weightsMin, cardioMin, totalMin, remMin, exCount, setCount, doneSets, inProgress: doneSets > 0 };
  }
  window.hpSessionDuration = calcDuration;

  function openDurSheet() {
    const sel = $('select-day'); const info = calcDuration(sel && sel.value);
    if (!info) return;
    let ov = $('v66-dur-sheet');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'v66-dur-sheet'; ov.className = 'v65-ov v66-dur-ov';
      document.body.appendChild(ov);
      ov.addEventListener('click', e => { if (e.target === ov) closeDurSheet(); });
    }
    ov.innerHTML = `<div class="v65-box v66-dbox" role="dialog" aria-modal="true" aria-labelledby="v66-dt">
      <h3 id="v66-dt">${esc(T('durT'))}</h3>
      <ul class="v66-dlist">
        <li><span>${esc(T('durWarm'))}</span><b>${esc(fmtDur(info.warmMin))}</b></li>
        <li><span>${esc(T('durWeights', { e: info.exCount, s: info.setCount }))}</span><b>~${esc(fmtDur(info.weightsMin))}</b></li>
        ${info.cardioMin ? `<li><span>${esc(T('durCardio'))}</span><b>${esc(fmtDur(info.cardioMin))}</b></li>` : ''}
        <li class="v66-dtot"><span>${esc(T('durTot'))}</span><b>~${esc(fmtDur(info.totalMin))}</b></li>
        ${info.inProgress ? `<li class="v66-drem"><span>${esc(T('durLeft'))}</span><b>${info.remMin > 0 ? '~' + esc(fmtDur(info.remMin)) : '✓'}</b></li>` : ''}
      </ul>
      <p class="v65-sub" style="margin:10px 0 0;font-size:.82rem">${esc(T('durNote'))}</p>
      <div class="v65-btns"><button type="button" class="btn-3d btn-secondary btn-small" data-v66dur="close">${esc(T('gymClose'))}</button></div>
    </div>`;
    ov.style.display = 'flex';
  }
  function closeDurSheet() { const ov = $('v66-dur-sheet'); if (ov) ov.style.display = 'none'; }

  // =====================================================================
  // BARRA EN RUTINA (🏋️ Gimnasio + ⏱️ Tiempo estimado) + HOOKS
  // =====================================================================
  function renderBar() {
    if (!user()) return;
    const tab = $('workout-tab'), ds = tab && tab.querySelector(':scope > .day-selector');
    if (!tab || !ds) return;
    let row = $('v65-row');
    if (!row) { row = document.createElement('div'); row.id = 'v65-row'; row.className = 'v65-row'; ds.insertAdjacentElement('afterend', row); }
    if (!row._v66Obs) { row._v66Obs = 1; new MutationObserver(() => { if (!$('v66-gym-btn')) renderBar(); }).observe(row, { childList: true }); }

    // botón Gimnasio
    const gym = activeGym();
    let gb = $('v66-gym-btn');
    if (!gb) { gb = document.createElement('button'); gb.type = 'button'; gb.id = 'v66-gym-btn'; gb.className = 'v65-pill'; gb.dataset.v66a = 'gym'; row.appendChild(gb); }
    const gTxt = gym ? T('gymBtnOn', { n: gym.name }) : T('gymBtn');
    if (gb.textContent !== gTxt) gb.textContent = gTxt;
    gb.classList.toggle('v66-on', !!gym);

    // píldora de tiempo estimado (solo en días de entrenamiento)
    const sel = $('select-day'); const dur = calcDuration(sel && sel.value);
    let db = $('v66-dur-btn');
    if (!dur) {
      if (db) db.style.display = 'none';
    } else {
      if (!db) { db = document.createElement('button'); db.type = 'button'; db.id = 'v66-dur-btn'; db.className = 'v65-pill v66-dur-pill'; db.dataset.v66a = 'dur'; row.appendChild(db); }
      db.style.display = '';
      const dTxt = dur.remMin <= 0 ? T('durDone') : (dur.inProgress ? T('durRem', { t: fmtDur(dur.remMin) }) : T('durPill', { t: fmtDur(dur.totalMin) }));
      if (db.textContent !== dTxt) db.textContent = dTxt;
    }
  }

  function decorateAll() {
    try { renderBar(); decorateGymBadges(); decorateUnilateral(); decorateRirBadge(); } catch (e) { console.warn('v66 dec', e); }
  }

  // hooks sobre loadWorkoutDay, hpV65Render, setLang, hpU.set
  const prevDet = window.detectAndSetDay;
  if (typeof prevDet === 'function') window.detectAndSetDay = function () { const r = prevDet.apply(this, arguments); setTimeout(decorateAll, 60); return r; };
  const prevLWD = window.loadWorkoutDay;
  if (typeof prevLWD === 'function') window.loadWorkoutDay = function () { const r = prevLWD.apply(this, arguments); setTimeout(decorateAll, 40); return r; };
  const prevV65R = window.hpV65Render;
  if (typeof prevV65R === 'function') window.hpV65Render = function () { const r = prevV65R.apply(this, arguments); try { renderBar(); } catch (e) {} return r; };
  const prevSL = window.setLang;
  if (typeof prevSL === 'function') window.setLang = function () { const r = prevSL.apply(this, arguments); setTimeout(decorateAll, 60); return r; };
  if (window.hpU && typeof window.hpU.set === 'function') {
    const prevUSet = window.hpU.set;
    window.hpU.set = function () { const r = prevUSet.apply(this, arguments); setTimeout(decorateUnilateral, 80); return r; };
  }

  // eventos globales
  window.addEventListener('popstate', () => closeGymSheet(true));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeGymSheet(); closeDurSheet(); if (rirCtx) closeRirModal('skip'); }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('[data-v66a]');
    if (a) { if (a.dataset.v66a === 'gym') openGymSheet(); else if (a.dataset.v66a === 'dur') openDurSheet(); return; }

    const durC = e.target.closest && e.target.closest('[data-v66dur="close"]');
    if (durC) { closeDurSheet(); return; }

    const rirB = e.target.closest && e.target.closest('[data-v66rir]');
    if (rirB) { closeRirModal(rirB.dataset.v66rir); return; }

    const eqB = e.target.closest && e.target.closest('[data-v66eq]');
    if (eqB) {
      const k = eqB.dataset.v66eq;
      const inp = $('v66-gname'); if (inp) gymDraftName = inp.value;
      if (gymDraftEq.has(k)) gymDraftEq.delete(k); else gymDraftEq.add(k);
      const ov = $('v66-gym-sheet'); if (ov) { ov.innerHTML = gymSheetHTML(); const b = ov.querySelector(`[data-v66eq="${k}"]`); if (b) b.focus(); }
      return;
    }

    const qB = e.target.closest && e.target.closest('[data-v66q]');
    if (qB) {
      const inp = $('v66-gname'); if (inp) gymDraftName = inp.value;
      const m = qB.dataset.v66q;
      gymDraftEq = new Set(m === 'all' ? ALL_EQ : m === 'basic' ? BASIC_EQ : []);
      const ov = $('v66-gym-sheet'); if (ov) ov.innerHTML = gymSheetHTML();
      return;
    }

    const gB = e.target.closest && e.target.closest('[data-v66g]');
    if (!gB) return;
    const act = gB.dataset.v66g, id = gB.dataset.id;
    const ov = $('v66-gym-sheet');
    if (act === 'close') { closeGymSheet(); return; }
    if (act === 'back') { gymMode = 'list'; if (ov) ov.innerHTML = gymSheetHTML(); return; }
    if (act === 'new') {
      gymMode = 'edit'; gymEditId = null; gymDraftName = ''; gymDraftEq = new Set(ALL_EQ);
      if (ov) { ov.innerHTML = gymSheetHTML(); const i = $('v66-gname'); if (i) i.focus(); }
      return;
    }
    if (act === 'edit') {
      const st = gymGet(), g = st.list.find(x => x.id === id); if (!g) return;
      gymMode = 'edit'; gymEditId = g.id; gymDraftName = g.name; gymDraftEq = new Set(g.eq || []);
      if (ov) { ov.innerHTML = gymSheetHTML(); const i = $('v66-gname'); if (i) i.focus(); }
      return;
    }
    if (act === 'del') {
      const st = gymGet(), g = st.list.find(x => x.id === id); if (!g) return;
      if (!confirm(T('gymDelAsk', { n: g.name }))) return;
      st.list = st.list.filter(x => x.id !== id);
      if (st.active === id) st.active = null;
      gymSave(st);
      if (ov) ov.innerHTML = gymSheetHTML();
      reloadRoutine();
      return;
    }
    if (act === 'pick') {
      const st = gymGet();
      st.active = id || null;
      gymSave(st);
      closeGymSheet();
      reloadRoutine();
      const g = st.list.find(x => x.id === st.active);
      toast(g ? T('gymSwitched', { n: g.name }) : T('gymSwitchedDef'));
      return;
    }
    if (act === 'save') {
      const inp = $('v66-gname'); const name = ((inp && inp.value) || gymDraftName || '').trim();
      if (!name) { toast(T('gymNameErr')); if (inp) inp.focus(); return; }
      const st = gymGet();
      const eq = ALL_EQ.filter(k => gymDraftEq.has(k));
      if (gymEditId) {
        const g = st.list.find(x => x.id === gymEditId);
        if (g) { g.name = name; g.eq = eq; }
      } else {
        const nid = 'g_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
        st.list.push({ id: nid, name, eq });
        st.active = nid;
      }
      gymSave(st);
      gymMode = 'list';
      if (ov) ov.innerHTML = gymSheetHTML();
      reloadRoutine();
      toast(T('gymSaved', { n: name }));
    }
  });

  // =====================================================================
  // ESTILOS
  // =====================================================================
  const css = `
  /* PDE-20: ocultar RIR en línea antes de terminar la última serie */
  .ap-rir{display:none!important}
  .v66-rir-done{margin-top:6px;font-size:.82rem;color:var(--success,#10b981);font-weight:700}
  .v66-rir-ov{align-items:center;z-index:10070}
  .v66-rbox{max-width:380px}
  .v66-rex{margin:2px 0 8px;font-weight:700;color:var(--accent,#f97316);font-size:.95rem}
  .v66-ropts{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:10px 0 4px}
  .v66-ropt{appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;border-radius:12px;padding:10px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:62px}
  .v66-ropt:hover,.v66-ropt:focus-visible{border-color:var(--accent,#f97316);background:rgba(249,115,22,.14)}
  .v66-ropt b{font-size:1.05rem}
  .v66-ropt small{font-size:.68rem;color:var(--text-muted,#a1a1aa);line-height:1.15;text-align:center}

  /* PDE-19: botón y hoja de gimnasios */
  .v65-pill.v66-on{border-color:var(--accent,#f97316);background:rgba(249,115,22,.14);color:var(--accent,#f97316)}
  .v66-gym-chip{background:rgba(59,130,246,.16)!important;border-color:rgba(59,130,246,.4)!important;color:#93c5fd!important;margin-left:4px}
  .v66-glist{display:grid;gap:8px;margin:10px 0}
  .v66-grow{display:flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:12px;padding:4px 8px}
  .v66-grow.on{border-color:var(--accent,#f97316);background:rgba(249,115,22,.1)}
  .v66-gsel{flex:1;background:none;border:none;color:inherit;text-align:left;padding:8px 4px;cursor:pointer}
  .v66-gsel b{display:block;font-size:.94rem}
  .v66-gsel small{display:block;font-size:.78rem;color:var(--text-muted,#a1a1aa);margin-top:2px}
  .v66-gact{display:flex;gap:4px}
  .v66-ico{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:8px;min-width:34px;min-height:34px;cursor:pointer;font-size:.9rem}
  .v66-lbl{display:block;font-size:.86rem;font-weight:700;margin-top:8px}
  .v66-lbl input{display:block;width:100%;margin-top:6px;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font-size:16px}
  .v66-qrow{display:flex;gap:6px;margin:0 0 10px}
  .v66-qbtn{appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;border-radius:999px;padding:5px 12px;font-size:.8rem;font-weight:600;cursor:pointer}
  .v66-cats{display:grid;gap:10px;max-height:42vh;overflow:auto;padding-right:2px}
  .v66-cat b{display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.4px;color:var(--text-muted,#a1a1aa);margin-bottom:6px}
  .v66-eqs{display:grid;grid-template-columns:1fr;gap:5px}
  .v66-eq{appearance:none;display:flex;align-items:center;gap:8px;text-align:left;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font-size:.86rem;cursor:pointer}
  .v66-eq.on{border-color:var(--accent,#f97316);background:rgba(249,115,22,.12)}
  .v66-eq span{font-weight:800;color:var(--accent,#f97316);min-width:1.1em}

  /* PDE-21: ejercicios alternados / unilaterales */
  .v66-uni-chip{background:rgba(16,185,129,.14)!important;border-color:rgba(16,185,129,.4)!important;color:#6ee7b7!important;margin-left:4px}
  .v66-side{display:block;font-size:.74rem;font-weight:700;color:#6ee7b7;margin-top:3px;line-height:1.15;white-space:nowrap}
  .v66-side-hint{font-size:.82rem;font-weight:700;color:#6ee7b7}

  /* PDE-22: píldora y desglose de duración */
  .v66-dur-pill{border-color:rgba(251,191,36,.35);background:rgba(251,191,36,.08);color:#fde68a}
  .v66-dur-ov{align-items:center;z-index:10065}
  .v66-dbox{max-width:360px}
  .v66-dlist{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
  .v66-dlist li{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.04);font-size:.9rem}
  .v66-dlist li.v66-dtot{background:rgba(249,115,22,.12);border:1px solid rgba(249,115,22,.35);font-weight:700}
  .v66-dlist li.v66-drem{background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.35);color:#6ee7b7;font-weight:700}
  `;
  const st = document.createElement('style'); st.id = 'v66-css'; st.textContent = css; document.head.appendChild(st);

  setTimeout(() => { try { if (user() && window._hpCloudLoaded) decorateAll(); } catch (e) {} }, 200);
})();
