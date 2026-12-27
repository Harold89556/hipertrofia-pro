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
      gymCount: '{k}/{t} máquinas', gymAdapted: '🏢 Adaptado para {g} · antes: {o}', gymEqNote: 'Marcá las máquinas y equipos de este gimnasio (tocá la foto para ampliar):', gymSearchPh: 'Buscar máquina o músculo...', gymAllCats: 'Todas', gymCustomAdd: '+ Máquina propia', gymCustomPh: 'Ej.: Prensa péndulo Panatta', gymCustomSave: 'Agregar', gymCustomSec: 'Mis máquinas personalizadas', gymNoMatch: 'No encontramos máquinas con ese filtro.', gymZoomClose: 'Cerrar',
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
      gymCount: '{k}/{t} machines', gymAdapted: '🏢 Adapted for {g} · was: {o}', gymEqNote: 'Select the machines and equipment at this gym (tap photo to zoom):', gymSearchPh: 'Search machine or muscle...', gymAllCats: 'All', gymCustomAdd: '+ Custom machine', gymCustomPh: 'e.g. Panatta Pendulum Squat', gymCustomSave: 'Add', gymCustomSec: 'My custom machines', gymNoMatch: 'No machines match that filter.', gymZoomClose: 'Close',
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
      gymCount: '{k}/{t} máquinas', gymAdapted: '🏢 Adaptado para {g} · antes: {o}', gymEqNote: 'Marque as máquinas desta academia (toque na foto para ampliar):', gymSearchPh: 'Buscar máquina ou músculo...', gymAllCats: 'Todas', gymCustomAdd: '+ Máquina própria', gymCustomPh: 'Ex.: Agachamento Pêndulo Panatta', gymCustomSave: 'Adicionar', gymCustomSec: 'Minhas máquinas personalizadas', gymNoMatch: 'Nenhuma máquina encontrada com esse filtro.', gymZoomClose: 'Fechar',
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
  const REMOTE_IMG_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
  const FALLBACK_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%2327272a'/%3E%3Cpath d='M14 26h6v12h-6zm30 0h6v12h-6zM20 22h5v20h-5zm19 0h5v20h-5zM25 30h14v4H25z' fill='%23f97316'/%3E%3C/svg%3E";
  const mImgUrl = m => m.img ? (m.img.startsWith('http') || m.img.startsWith('img/') ? m.img : REMOTE_IMG_BASE + m.img + '/0.jpg') : FALLBACK_SVG;

  const GYM_GROUPS = [
    { id: 'free', es: 'Pesos libres y barras', en: 'Free weights & bars', pt: 'Pesos livres e barras' },
    { id: 'cables_smith', es: 'Poleas y Smith', en: 'Cables & Smith', pt: 'Polias e Smith' },
    { id: 'chest', es: 'Pecho', en: 'Chest', pt: 'Peito' },
    { id: 'back', es: 'Espalda', en: 'Back', pt: 'Costas' },
    { id: 'shoulders', es: 'Hombros', en: 'Shoulders', pt: 'Ombros' },
    { id: 'arms', es: 'Brazos', en: 'Arms', pt: 'Braços' },
    { id: 'quads', es: 'Cuádriceps', en: 'Quads', pt: 'Quadríceps' },
    { id: 'ham_glute', es: 'Femorales y Glúteos', en: 'Hamstrings & Glutes', pt: 'Posteriores e Glúteos' },
    { id: 'calves_abs', es: 'Pantorrillas, Abs y Cardio', en: 'Calves, Abs & Cardio', pt: 'Panturrilhas, Abs e Cardio' }
  ];
  const GRP_MAP = Object.fromEntries(GYM_GROUPS.map(g => [g.id, g]));
  const grpName = id => { const g = GRP_MAP[id]; return g ? (g[L()] || g.es) : id; };

  // 52 máquinas y estaciones específicas con imagen de referencia verificada
  const MACHINES = [
    // Pesos libres y barras (7)
    { id: 'barbell', g: 'free', leg: 'barbell', img: 'img/ex/barbell-full-squat.jpg', es: 'Rack de sentadilla / Barra olímpica', en: 'Squat rack / Olympic barbell', pt: 'Rack de agachamento / Barra olímpica', kw: 'barra libre jaula power rack sentadilla' },
    { id: 'flat_bench', g: 'free', leg: 'barbell', img: 'img/ex/barbell-bench-press---medium-grip.jpg', es: 'Banco plano de press', en: 'Flat bench press station', pt: 'Banco reto de supino', kw: 'banco plano pecho barra' },
    { id: 'incline_bench', g: 'free', leg: 'dumbbells', img: 'img/ex/incline-dumbbell-press.jpg', es: 'Banco inclinado / declinado', en: 'Incline / decline bench', pt: 'Banco inclinado / declinado', kw: 'banco regulable inclinado declinado' },
    { id: 'dumbbells', g: 'free', leg: 'dumbbells', img: 'img/ex/dumbbell-bench-press.jpg', es: 'Mancuernas', en: 'Dumbbells', pt: 'Halteres', kw: 'mancuernas pesas libres dumbbells' },
    { id: 'ez_bar', g: 'free', leg: 'barbell', img: 'img/ex/ez-bar-curl.jpg', es: 'Barra Z / EZ', en: 'EZ curl bar', pt: 'Barra W / EZ', kw: 'barra z ez curl biceps triceps' },
    { id: 'bars_bw', g: 'free', leg: 'bars_bw', img: 'img/ex/dips---chest-version.jpg', es: 'Paralelas / Barra de dominadas', en: 'Dip bars / Pull-up bar', pt: 'Paralelas / Barra fixa', kw: 'fondos dominadas calistenia' },
    { id: 'bands_wheel', g: 'free', leg: 'bands_wheel', img: 'img/ex/ab-roller.jpg', es: 'Bandas elásticas / Rueda abdominal', en: 'Resistance bands / Ab wheel', pt: 'Elásticos / Roda abdominal', kw: 'bandas rueda abs core' },

    // Poleas y Smith (5)
    { id: 'smith', g: 'cables_smith', leg: 'smith', img: 'img/ex/smith-machine-squat.jpg', es: 'Multipower (Máquina Smith)', en: 'Smith machine', pt: 'Smith (Multipower)', kw: 'smith multipower guiada' },
    { id: 'cables', g: 'cables_smith', leg: 'cables', img: 'img/ex/cable-crossover.jpg', es: 'Cruce de poleas / Polea regulable', en: 'Cable crossover / Adjustable pulley', pt: 'Crossover / Polia regulável', kw: 'cruce poleas cables crossover funcional' },
    { id: 'pulldown', g: 'cables_smith', leg: 'pulldown', img: 'img/ex/wide-grip-lat-pulldown.jpg', es: 'Polea alta / Jalón al pecho', en: 'Lat pulldown station', pt: 'Polia alta / Puxada frontal', kw: 'jalon pulldown espalda polea alta' },
    { id: 'low_cable_row', g: 'cables_smith', leg: 'cables', img: 'img/ex/seated-cable-rows.jpg', es: 'Polea baja / Remo sentado', en: 'Seated cable row station', pt: 'Polia baixa / Remada sentada', kw: 'remo gironda polea baja espalda' },
    { id: 'assisted_dip_pull', g: 'cables_smith', leg: 'bars_bw', img: 'img/ex/band-assisted-pull-up.jpg', es: 'Dominadas / Fondos asistidos', en: 'Assisted pull-up / dip machine', pt: 'Graviton (Barra / Paralelas assistidas)', kw: 'graviton asistida dominadas fondos' },

    // Pecho (5)
    { id: 'chest_press_mach', g: 'chest', leg: 'chest_mach', img: 'img/ex/leverage-chest-press.jpg', es: 'Press de pecho en máquina / Hammer plano', en: 'Plate-loaded / Hammer chest press', pt: 'Supino máquina / Hammer reto', kw: 'hammer pecho press maquina plano articulado' },
    { id: 'incline_chest_mach', g: 'chest', leg: 'chest_mach', img: 'img/ex/leverage-incline-chest-press.jpg', es: 'Press inclinado en máquina / Hammer', en: 'Incline chest press machine / Hammer', pt: 'Supino inclinado máquina / Hammer', kw: 'hammer inclinado pecho superior' },
    { id: 'decline_chest_mach', g: 'chest', leg: 'chest_mach', img: 'Leverage_Decline_Chest_Press', es: 'Press declinado en máquina / Hammer', en: 'Decline chest press machine / Hammer', pt: 'Supino declinado máquina / Hammer', kw: 'hammer declinado pecho inferior' },
    { id: 'peck_deck', g: 'chest', leg: 'peck_deck', img: 'img/ex/butterfly.jpg', es: 'Peck Deck / Mariposa', en: 'Peck Deck / Butterfly fly machine', pt: 'Peck Deck / Voador', kw: 'peck deck mariposa aperturas fly pecho' },
    { id: 'seated_chest_mach', g: 'chest', leg: 'chest_mach', img: 'Machine_Bench_Press', es: 'Press de pecho convergente sentado', en: 'Converging seated chest press', pt: 'Supino convergente sentado', kw: 'convergente pecho placas sentado' },

    // Espalda (6)
    { id: 'row_mach', g: 'back', leg: 'row_mach', img: 'img/ex/leverage-iso-row.jpg', es: 'Remo en máquina / Hammer sentado', en: 'Seated row machine / Hammer ISO', pt: 'Remada máquina / Hammer articulada', kw: 'hammer remo espalda iso dorsal' },
    { id: 'high_row_mach', g: 'back', leg: 'row_mach', img: 'img/ex/leverage-high-row.jpg', es: 'Remo alto en máquina / Hammer', en: 'High row machine / Hammer', pt: 'Remada alta máquina / Hammer', kw: 'hammer remo alto dorsal espalda' },
    { id: 'tbar_row_mach', g: 'back', leg: 'row_mach', img: 'img/ex/lying-t-bar-row.jpg', es: 'Remo en T con apoyo de pecho', en: 'Chest-supported T-bar row', pt: 'Remada cavalinho apoiada', kw: 'remo en t apoyo pecho cavalinho espalda' },
    { id: 'tbar_landmine', g: 'back', leg: 'row_mach', img: 'img/ex/t-bar-row-with-handle.jpg', es: 'Remo en T libre / Landmine', en: 'Free T-bar row / Landmine', pt: 'Remada cavalinho livre / Landmine', kw: 'remo t landmine barra espalda' },
    { id: 'pullover_mach', g: 'back', leg: 'row_mach', img: 'img/ex/straight-arm-pulldown.jpg', es: 'Pullover en máquina / Nautilus', en: 'Pullover machine / Nautilus', pt: 'Pullover máquina / Nautilus', kw: 'pullover nautilus dorsal espalda' },
    { id: 'shrug_mach', g: 'back', leg: 'chest_mach', img: 'img/ex/leverage-shrug.jpg', es: 'Encogimientos / Trapecio en máquina', en: 'Leverage shrug / Trap machine', pt: 'Encolhimento / Trapézio máquina', kw: 'trapecio encogimientos shrugs' },

    // Hombros (4)
    { id: 'shoulder_press_mach', g: 'shoulders', leg: 'chest_mach', img: 'img/ex/leverage-shoulder-press.jpg', es: 'Press de hombros en máquina / Hammer', en: 'Hammer / Leverage shoulder press', pt: 'Desenvolvimento máquina / Hammer', kw: 'hammer hombro press deltoides' },
    { id: 'military_mach', g: 'shoulders', leg: 'chest_mach', img: 'Machine_Shoulder_Military_Press', es: 'Press militar en máquina (placas)', en: 'Selectorized shoulder press machine', pt: 'Desenvolvimento máquina (placas)', kw: 'militar hombro maquina placas' },
    { id: 'lat_raise_mach', g: 'shoulders', leg: 'chest_mach', img: 'img/ex/cable-seated-lateral-raise.jpg', es: 'Elevación lateral en máquina', en: 'Lateral raise machine', pt: 'Elevação lateral máquina', kw: 'vuelos laterales hombro deltoides lateral' },
    { id: 'rear_delt_mach', g: 'shoulders', leg: 'peck_deck', img: 'img/ex/reverse-machine-flyes.jpg', es: 'Peck Deck invertido / Pájaros máquina', en: 'Reverse Peck Deck / Rear delt machine', pt: 'Crucifixo inverso máquina', kw: 'pajaros posterior deltoides peck deck invertido' },

    // Brazos (5)
    { id: 'scott_mach', g: 'arms', leg: 'scott_mach', img: 'Machine_Preacher_Curls', es: 'Predicador / Banco Scott en máquina', en: 'Preacher curl machine', pt: 'Banco Scott máquina', kw: 'scott predicador biceps maquina' },
    { id: 'biceps_curl_mach', g: 'arms', leg: 'scott_mach', img: 'Machine_Bicep_Curl', es: 'Curl de bíceps en máquina', en: 'Biceps curl machine', pt: 'Rosca bíceps máquina', kw: 'curl biceps maquina brazos' },
    { id: 'triceps_ext_mach', g: 'arms', leg: 'chest_mach', img: 'Machine_Triceps_Extension', es: 'Extensión de tríceps en máquina', en: 'Triceps extension machine', pt: 'Extensão de tríceps máquina', kw: 'triceps extension maquina brazos' },
    { id: 'dip_mach', g: 'arms', leg: 'chest_mach', img: 'img/ex/dip-machine.jpg', es: 'Fondos de tríceps en máquina', en: 'Seated dip machine', pt: 'Mergulho / Paralelas máquina', kw: 'fondos dip triceps maquina' },
    { id: 'triceps_pushdown', g: 'arms', leg: 'cables', img: 'img/ex/triceps-pushdown.jpg', es: 'Estación de tríceps en polea', en: 'Triceps pushdown cable station', pt: 'Estação de tríceps na polia', kw: 'pushdown cuerda barra v triceps polea' },

    // Cuádriceps (6)
    { id: 'leg_press', g: 'quads', leg: 'leg_press', img: 'img/ex/leg-press.jpg', es: 'Prensa de piernas 45°', en: '45° Leg press', pt: 'Leg press 45°', kw: 'prensa 45 piernas cuadriceps leg press' },
    { id: 'horiz_leg_press', g: 'quads', leg: 'leg_press', img: 'img/ex/narrow-stance-leg-press.jpg', es: 'Prensa horizontal', en: 'Horizontal leg press', pt: 'Leg press horizontal', kw: 'prensa horizontal piernas cuadriceps' },
    { id: 'hack', g: 'quads', leg: 'hack', img: 'img/ex/hack-squat.jpg', es: 'Sentadilla Hack', en: 'Hack squat machine', pt: 'Agachamento Hack', kw: 'hack squat sentadilla cuadriceps' },
    { id: 'pendulum_squat', g: 'quads', leg: 'hack', img: 'Lying_Machine_Squat', es: 'Sentadilla Péndulo / V-Squat', en: 'Pendulum squat / V-Squat', pt: 'Agachamento Pêndulo / V-Squat', kw: 'pendulo v-squat sentadilla cuadriceps' },
    { id: 'belt_squat', g: 'quads', leg: 'hack', img: 'Narrow_Stance_Hack_Squats', es: 'Belt Squat (Sentadilla con cinturón)', en: 'Belt squat machine', pt: 'Belt Squat (Agachamento com cinto)', kw: 'belt squat cinturon piernas cuadriceps' },
    { id: 'leg_ext', g: 'quads', leg: 'leg_ext', img: 'img/ex/leg-extensions.jpg', es: 'Extensión de cuádriceps', en: 'Leg extension machine', pt: 'Cadeira extensora', kw: 'sillon cuadriceps extensora leg extension' },

    // Femorales y Glúteos (8)
    { id: 'leg_curl', g: 'ham_glute', leg: 'leg_curl', img: 'img/ex/lying-leg-curls.jpg', es: 'Curl femoral tumbado', en: 'Lying leg curl machine', pt: 'Mesa flexora', kw: 'femoral acostado tumbado isquios' },
    { id: 'seated_leg_curl', g: 'ham_glute', leg: 'leg_curl', img: 'img/ex/seated-leg-curl.jpg', es: 'Curl femoral sentado', en: 'Seated leg curl machine', pt: 'Cadeira flexora', kw: 'femoral sentado isquios' },
    { id: 'standing_leg_curl', g: 'ham_glute', leg: 'leg_curl', img: 'img/ex/standing-leg-curl.jpg', es: 'Curl femoral de pie (unilateral)', en: 'Standing leg curl machine', pt: 'Flexora em pé unilateral', kw: 'femoral de pie unilateral isquios' },
    { id: 'abductor_mach', g: 'ham_glute', leg: 'glute_mach', img: 'img/ex/thigh-abductor.jpg', es: 'Abductora de cadera en máquina', en: 'Hip abductor machine', pt: 'Cadeira abdutora', kw: 'abductora abductor gluteo medio cadera' },
    { id: 'adductor_mach', g: 'ham_glute', leg: 'glute_mach', img: 'Thigh_Adductor', es: 'Aductora de cadera en máquina', en: 'Hip adductor machine', pt: 'Cadeira adutora', kw: 'aductora aductor internos pierna' },
    { id: 'hip_thrust_mach', g: 'ham_glute', leg: 'glute_mach', img: 'img/ex/barbell-hip-thrust.jpg', es: 'Hip Thrust / Glute Drive en máquina', en: 'Hip thrust / Glute drive machine', pt: 'Elevação pélvica / Glute Drive máquina', kw: 'hip thrust glute drive puente gluteo' },
    { id: 'glute_kickback_mach', g: 'ham_glute', leg: 'glute_mach', img: 'img/ex/glute-kickback.jpg', es: 'Patada de glúteo en máquina', en: 'Glute kickback machine', pt: 'Coice de glúteo máquina', kw: 'patada gluteo kickback maquina' },
    { id: 'back_ext_mach', g: 'ham_glute', leg: 'glute_mach', img: 'img/ex/hyperextensions-back-extensions.jpg', es: 'Banco de hiperextensiones / Lumbares', en: 'Hyperextension / Back extension bench', pt: 'Banco romano / Hiperextensão lombar', kw: 'hiperextensiones lumbares espalda baja gluteo' },

    // Pantorrillas, Abdomen y Cardio (6)
    { id: 'standing_calf_mach', g: 'calves_abs', leg: 'calf_mach', img: 'img/ex/standing-calf-raises.jpg', es: 'Pantorrillera de pie', en: 'Standing calf raise machine', pt: 'Panturrilha em pé máquina', kw: 'gemelos pantorrilla de pie gastrocnemio' },
    { id: 'seated_calf_mach', g: 'calves_abs', leg: 'calf_mach', img: 'img/ex/seated-calf-raise.jpg', es: 'Pantorrillera sentado (sóleo)', en: 'Seated calf raise machine', pt: 'Panturrilha sentada (sóleo)', kw: 'gemelos pantorrilla sentado soleo' },
    { id: 'donkey_calf_mach', g: 'calves_abs', leg: 'calf_mach', img: 'img/ex/donkey-calf-raises.jpg', es: 'Pantorrillera burro / Prensa gemelos', en: 'Donkey calf raise machine', pt: 'Panturrilha burrinho máquina', kw: 'gemelos burro donkey pantorrilla' },
    { id: 'crunch_mach', g: 'calves_abs', leg: 'scott_mach', img: 'img/ex/ab-crunch-machine.jpg', es: 'Crunch abdominal en máquina', en: 'Ab crunch machine', pt: 'Abdominal máquina', kw: 'crunch abdomen abs core maquina' },
    { id: 'treadmill', g: 'calves_abs', leg: 'cardio', img: 'img/ex/walking-treadmill.jpg', es: 'Caminadora / Cinta', en: 'Treadmill', pt: 'Esteira', kw: 'cinta caminadora cardio liss' },
    { id: 'bike_elliptical', g: 'calves_abs', leg: 'cardio', img: 'img/ex/bicycling-stationary.jpg', es: 'Bici estática / Elíptica', en: 'Stationary bike / Elliptical', pt: 'Bicicleta ergométrica / Elíptico', kw: 'bici bicicleta eliptica cardio liss' }
  ];

  const MACH_MAP = Object.fromEntries(MACHINES.map(m => [m.id, m]));
  const ALL_EQ = MACHINES.map(m => m.id);
  const BASIC_EQ = ['barbell', 'flat_bench', 'incline_bench', 'dumbbells', 'ez_bar', 'bars_bw', 'cables', 'pulldown', 'low_cable_row', 'triceps_pushdown'];
  const LEGACY_TO_NEW = {
    barbell: ['barbell', 'flat_bench', 'ez_bar'],
    dumbbells: ['dumbbells', 'incline_bench'],
    bars_bw: ['bars_bw', 'assisted_dip_pull'],
    bands_wheel: ['bands_wheel'],
    cables: ['cables', 'low_cable_row', 'triceps_pushdown'],
    pulldown: ['pulldown'],
    smith: ['smith'],
    peck_deck: ['peck_deck', 'rear_delt_mach'],
    chest_mach: ['chest_press_mach', 'incline_chest_mach', 'decline_chest_mach', 'seated_chest_mach', 'shoulder_press_mach', 'military_mach', 'lat_raise_mach', 'triceps_ext_mach', 'dip_mach', 'shrug_mach'],
    row_mach: ['row_mach', 'high_row_mach', 'tbar_row_mach', 'tbar_landmine', 'pullover_mach'],
    scott_mach: ['scott_mach', 'biceps_curl_mach', 'crunch_mach'],
    leg_press: ['leg_press', 'horiz_leg_press'],
    hack: ['hack', 'pendulum_squat', 'belt_squat'],
    leg_ext: ['leg_ext'],
    leg_curl: ['leg_curl', 'seated_leg_curl', 'standing_leg_curl'],
    glute_mach: ['abductor_mach', 'adductor_mach', 'hip_thrust_mach', 'glute_kickback_mach', 'back_ext_mach'],
    calf_mach: ['standing_calf_mach', 'seated_calf_mach', 'donkey_calf_mach']
  };
  const LEGACY_ONLY_KEYS = new Set(['chest_mach', 'glute_mach', 'calf_mach']);
  const machName = m => m[L()] || m.es;

  function migrateGym(g) {
    if (!g || !Array.isArray(g.eq)) return g;
    if (g.v >= 68) return g;
    const expanded = new Set();
    g.eq.forEach(k => {
      if (LEGACY_TO_NEW[k]) LEGACY_TO_NEW[k].forEach(nk => expanded.add(nk));
      else if (MACH_MAP[k] || String(k).startsWith('cust_')) expanded.add(k);
    });
    g.eq = [...expanded];
    if (!Array.isArray(g.custom)) g.custom = [];
    g.v = 68;
    return g;
  }

  // devuelve conjunto ampliado (IDs específicos + categorías legacy correspondientes) para filtrar catálogo v67
  function gymLegacySet(gym) {
    const out = new Set();
    if (!gym || !Array.isArray(gym.eq)) return out;
    gym.eq.forEach(k => {
      out.add(k);
      const m = MACH_MAP[k];
      if (m && m.leg) out.add(m.leg);
      if (LEGACY_ONLY_KEYS.has(k) && LEGACY_TO_NEW[k]) LEGACY_TO_NEW[k].forEach(nk => out.add(nk));
    });
    return out;
  }
  window.hpGymLegacySet = gymLegacySet;
  window.hpMachinesCatalog = MACHINES;

  // devuelve lista de opciones válidas (OR): basta con que el gimnasio tenga una de las opciones
  function exEquip(name) {
    const n = String(name || '');
    if (!n || /flexiones|plancha|vac[ií]o abdominal|fondos entre bancos|sentadilla sissy|elevaciones de piernas en banco|movilidad|estiramientos|foam roller|curl n[oó]rdico|zancadas caminando/i.test(n)) return [];
    if (/caminata|caminadora|cinta/i.test(n)) return ['treadmill'];
    if (/bici est[aá]tica|el[ií]ptica|cardio liss/i.test(n)) return ['bike_elliptical', 'treadmill'];
    if (/p[eé]ndulo/i.test(n) && !/hack/i.test(n)) return ['pendulum_squat', 'hack'];
    if (/belt squat/i.test(n)) return ['belt_squat'];
    if (/hack|p[eé]ndulo/i.test(n)) return ['hack'];
    if (/prensa horizontal/i.test(n)) return ['horiz_leg_press', 'leg_press'];
    if (/prensa/i.test(n)) return ['leg_press', 'horiz_leg_press'];
    if (/peck deck invertido|p[aá]jaros en peck deck|reverse.*fly.*machine|posterior.*m[aá]quina/i.test(n)) return ['rear_delt_mach', 'peck_deck'];
    if (/peck deck|mariposa|aperturas en m[aá]quina/i.test(n)) return ['peck_deck'];
    if (/extensi[oó]n de cu[aá]driceps/i.test(n)) return ['leg_ext'];
    if (/curl femoral sentado/i.test(n)) return ['seated_leg_curl', 'leg_curl'];
    if (/curl femoral de pie/i.test(n)) return ['standing_leg_curl', 'leg_curl'];
    if (/curl femoral/i.test(n)) return ['leg_curl', 'seated_leg_curl'];
    if (/abducci[oó]n de cadera en m[aá]quina|abductora/i.test(n)) return ['abductor_mach'];
    if (/aducci[oó]n de cadera en m[aá]quina|aductora/i.test(n)) return ['adductor_mach'];
    if (/hip thrust en m[aá]quina|glute drive/i.test(n)) return ['hip_thrust_mach'];
    if (/patada de gl[uú]teo en m[aá]quina/i.test(n)) return ['glute_kickback_mach'];
    if (/hiperextensi[oó]n/i.test(n)) return ['back_ext_mach'];
    if (/crunch en m[aá]quina/i.test(n)) return ['crunch_mach'];
    if (/scott|predicador/i.test(n)) return ['scott_mach', 'ez_bar'];
    if (/curl.*b[ií]ceps.*m[aá]quina/i.test(n)) return ['biceps_curl_mach', 'scott_mach'];
    if (/elevaci[oó]n de talones.*multipower/i.test(n)) return ['smith'];
    if (/elevaci[oó]n de talones.*mancuerna/i.test(n)) return ['dumbbells'];
    if (/elevaci[oó]n de talones.*sentado/i.test(n)) return ['seated_calf_mach', 'standing_calf_mach'];
    if (/elevaci[oó]n de talones.*burro/i.test(n)) return ['donkey_calf_mach', 'standing_calf_mach'];
    if (/elevaci[oó]n de talones/i.test(n)) return ['standing_calf_mach', 'seated_calf_mach', 'donkey_calf_mach'];
    if (/press inclinado en m[aá]quina o multipower/i.test(n)) return ['incline_chest_mach', 'chest_press_mach', 'smith'];
    if (/press declinado.*m[aá]quina/i.test(n)) return ['decline_chest_mach', 'chest_press_mach'];
    if (/press.*pecho.*m[aá]quina|press convergente/i.test(n)) return ['chest_press_mach', 'seated_chest_mach'];
    if (/press.*hombros?.*m[aá]quina|press militar.*m[aá]quina/i.test(n)) return ['shoulder_press_mach', 'military_mach'];
    if (/elevaci[oó]n lateral.*m[aá]quina|elevaciones laterales.*m[aá]quina/i.test(n)) return ['lat_raise_mach'];
    if (/fondos.*m[aá]quina/i.test(n)) return ['dip_mach', 'assisted_dip_pull'];
    if (/extensi[oó]n.*tr[ií]ceps.*m[aá]quina/i.test(n)) return ['triceps_ext_mach', 'dip_mach'];
    if (/encogimientos.*m[aá]quina/i.test(n)) return ['shrug_mach', 'smith'];
    if (/puente de gl[uú]teo en m[aá]quina o multipower/i.test(n)) return ['hip_thrust_mach', 'smith'];
    if (/multipower|smith/i.test(n)) return ['smith'];
    if (/jal[oó]n/i.test(n)) return ['pulldown'];
    if (/remo en t.*apoyo|remo con apoyo de pecho/i.test(n)) return ['tbar_row_mach', 'row_mach'];
    if (/remo en t/i.test(n)) return ['tbar_landmine', 'tbar_row_mach', 'row_mach'];
    if (/remo alto.*m[aá]quina/i.test(n)) return ['high_row_mach', 'row_mach'];
    if (/pullover.*m[aá]quina/i.test(n)) return ['pullover_mach'];
    if (/remo en m[aá]quina/i.test(n)) return ['row_mach', 'high_row_mach'];
    if (/remo en polea baja|remo sentado en polea/i.test(n)) return ['low_cable_row', 'cables'];
    if (/pushdown|extensi[oó]n de tr[ií]ceps en polea/i.test(n)) return ['triceps_pushdown', 'cables'];
    if (/m[aá]quina/i.test(n)) return ['chest_press_mach', 'row_mach', 'shoulder_press_mach'];
    if (/polea|cruce de poleas|face pull|pull-?through|bayesian|cuerda/i.test(n)) return ['cables'];
    if (/dominadas asistidas|fondos asistidos/i.test(n)) return ['assisted_dip_pull', 'bars_bw'];
    if (/dominadas|fondos en paralelas|elevaciones de piernas colgado/i.test(n)) return ['bars_bw', 'assisted_dip_pull'];
    if (/banda|rueda abdominal/i.test(n)) return ['bands_wheel'];
    if (/barra z/i.test(n)) return ['ez_bar', 'barbell'];
    if (/barra o mancuerna/i.test(n)) return ['barbell', 'dumbbells'];
    if (/mancuerna|goblet|press arnold|b[uú]lgara|zancada|step-?up|curl martillo$/i.test(n)) return ['dumbbells'];
    if (/press de banca/i.test(n)) return ['flat_bench', 'barbell'];
    if (/press inclinado con barra/i.test(n)) return ['incline_bench', 'barbell'];
    if (/barra|peso muerto|sentadilla libre|hip thrust|puente de gl[uú]teo|buenos d[ií]as|press cerrado|remo al ment[oó]n|press militar|press franc[eé]s|curl de mu[ñn]eca/i.test(n)) return ['barbell'];
    return [];
  }
  function exFits(name, eqSet) {
    const req = exEquip(name);
    if (!req.length) return true;
    return req.some(k => eqSet.has(k));
  }
  window.hpExFits = exFits;

  const GYM_LS = 'hp_gyms_v66';
  const GYM_CK = () => `hp_gyms_${user()}`;
  function gymGet() {
    let c = null, l = null;
    try { if (user()) c = JSON.parse(cloudStore.getItem(GYM_CK()) || 'null'); } catch (e) {}
    try { const raw = JSON.parse(localStorage.getItem(GYM_LS) || 'null'); if (raw && (!user() || raw.email === user())) l = raw; } catch (e) {}
    let st = (l && l.at && (!c || !c.at || l.at > c.at)) ? l : (c || l || { active: null, list: [] });
    if (!Array.isArray(st.list)) st.list = [];
    st.list = st.list.map(migrateGym);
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

  // --- hoja de gestión de gimnasios (v68: 52 máquinas con foto + búsqueda + filtro + personalizadas) ---
  let gymMode = 'list', gymEditId = null, gymDraftName = '', gymDraftEq = new Set(), gymDraftCustom = [];
  let gymSearch = '', gymCat = 'all', gymShowCustomForm = false;

  const normS = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function totalDraftCount() {
    return ALL_EQ.length + gymDraftCustom.length;
  }
  function selectedDraftCount() {
    let k = 0;
    ALL_EQ.forEach(id => { if (gymDraftEq.has(id)) k++; });
    gymDraftCustom.forEach(c => { if (gymDraftEq.has(c.id)) k++; });
    return k;
  }

  function renderMachineListHTML() {
    const q = normS(gymSearch).trim();
    const parts = [];
    // Custom machines first if present and match filter
    const custMatches = gymDraftCustom.filter(c => {
      if (gymCat !== 'all' && c.g !== gymCat) return false;
      if (!q) return true;
      return normS(c.name + ' ' + grpName(c.g)).includes(q);
    });
    if (custMatches.length) {
      const items = custMatches.map(c => {
        const on = gymDraftEq.has(c.id);
        return `<div class="v68-mrow">
          <button type="button" class="v66-eq v68-mc${on ? ' on' : ''}" aria-pressed="${on}" data-v66eq="${esc(c.id)}">
            <span class="v68-thumb"><img src="${FALLBACK_SVG}" alt="${esc(c.name)}" loading="lazy" decoding="async"></span>
            <span class="v68-minfo"><b>${esc(c.name)}</b><small>${esc(grpName(c.g))}</small></span>
            <span class="v68-chk">${on ? '✓' : '○'}</span>
          </button>
          <button type="button" class="v68-cdel" data-v68delc="${esc(c.id)}" aria-label="Eliminar">✕</button>
        </div>`;
      }).join('');
      parts.push(`<div class="v66-cat"><b>⭐ ${esc(T('gymCustomSec'))}</b><div class="v66-eqs">${items}</div></div>`);
    }

    GYM_GROUPS.forEach(grp => {
      if (gymCat !== 'all' && grp.id !== gymCat) return;
      const ms = MACHINES.filter(m => {
        if (m.g !== grp.id) return false;
        if (!q) return true;
        const hay = normS(m.es + ' ' + m.en + ' ' + m.pt + ' ' + (m.kw || '') + ' ' + grp.es + ' ' + grp.en + ' ' + grp.pt);
        return hay.includes(q);
      });
      if (!ms.length) return;
      const items = ms.map(m => {
        const on = gymDraftEq.has(m.id);
        const nm = machName(m), url = mImgUrl(m);
        return `<button type="button" class="v66-eq v68-mc${on ? ' on' : ''}" aria-pressed="${on}" data-v66eq="${m.id}">
          <span class="v68-thumb" data-v68zoom="${m.id}" title="${esc(nm)}">
            <img src="${esc(url)}" alt="${esc(nm)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${FALLBACK_SVG}'">
            <i class="v68-zico" aria-hidden="true">🔍</i>
          </span>
          <span class="v68-minfo"><b>${esc(nm)}</b><small>${esc(grp[L()] || grp.es)}</small></span>
          <span class="v68-chk">${on ? '✓' : '○'}</span>
        </button>`;
      }).join('');
      parts.push(`<div class="v66-cat"><b>${esc(grp[L()] || grp.es)}</b><div class="v66-eqs">${items}</div></div>`);
    });
    if (!parts.length) return `<p class="v65-sub" style="text-align:center;padding:18px 8px">${esc(T('gymNoMatch'))}</p>`;
    return parts.join('');
  }

  function updateDraftCounter() {
    const el = $('v68-cnt');
    if (el) el.textContent = T('gymCount', { k: selectedDraftCount(), t: totalDraftCount() });
  }

  function openMachineZoom(mid) {
    const m = MACH_MAP[mid]; if (!m) return;
    let ov = $('v68-img-modal');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'v68-img-modal'; ov.className = 'v65-ov v68-zov';
      document.body.appendChild(ov);
      ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-v68z="close"]')) ov.style.display = 'none'; });
    }
    const nm = machName(m), url = mImgUrl(m);
    ov.innerHTML = `<div class="v65-box v68-zbox" role="dialog" aria-modal="true">
      <div class="v68-zhead"><b>${esc(nm)}</b><button type="button" class="v66-ico" data-v68z="close" aria-label="${esc(T('gymZoomClose'))}">✕</button></div>
      <img class="v68-zimg" src="${esc(url)}" alt="${esc(nm)}" onerror="this.onerror=null;this.src='${FALLBACK_SVG}'">
      <small class="v68-zsub">${esc(grpName(m.g))}</small>
    </div>`;
    ov.style.display = 'flex';
  }

  function gymSheetHTML() {
    const st = gymGet();
    if (gymMode === 'edit') {
      const pills = [`<button type="button" class="v68-pill${gymCat === 'all' ? ' on' : ''}" data-v68cat="all">${esc(T('gymAllCats'))}</button>`]
        .concat(GYM_GROUPS.map(g => `<button type="button" class="v68-pill${gymCat === g.id ? ' on' : ''}" data-v68cat="${g.id}">${esc(g[L()] || g.es)}</button>`)).join('');
      const grpOpts = GYM_GROUPS.map(g => `<option value="${g.id}">${esc(g[L()] || g.es)}</option>`).join('');
      const customForm = gymShowCustomForm ? `<div class="v68-cform">
        <input type="text" id="v68-cname" maxlength="50" placeholder="${esc(T('gymCustomPh'))}">
        <div class="v68-cfrow">
          <select id="v68-cgrp">${grpOpts}</select>
          <button type="button" class="btn-3d btn-small" data-v68="save-custom">${esc(T('gymCustomSave'))}</button>
        </div>
      </div>` : '';
      return `<div class="v65-box v66-gbox v68-gbox" role="dialog" aria-modal="true" aria-labelledby="v66-gt">
        <div class="v68-ghead">
          <h3 id="v66-gt" style="margin:0">${esc(gymEditId ? T('gymEdit') : T('gymNew'))}</h3>
          <span id="v68-cnt" class="v68-cnt">${esc(T('gymCount', { k: selectedDraftCount(), t: totalDraftCount() }))}</span>
        </div>
        <label class="v66-lbl">${esc(T('gymName'))}<input type="text" id="v66-gname" maxlength="40" value="${esc(gymDraftName)}" placeholder="${esc(T('gymPh'))}"></label>
        <p class="v65-sub" style="margin:8px 0 6px">${esc(T('gymEqNote'))}</p>
        <div class="v68-sbar">
          <input type="search" id="v68-msearch" value="${esc(gymSearch)}" placeholder="${esc(T('gymSearchPh'))}" autocomplete="off">
          ${gymSearch ? '<button type="button" class="v68-sclr" data-v68="clr" aria-label="Limpiar">✕</button>' : ''}
        </div>
        <div class="v68-pills">${pills}</div>
        <div class="v66-qrow">
          <button type="button" class="v66-qbtn" data-v66q="all">${esc(T('gymAll'))}</button>
          <button type="button" class="v66-qbtn" data-v66q="basic">${esc(T('gymBasic'))}</button>
          <button type="button" class="v66-qbtn" data-v66q="none">${esc(T('gymNone'))}</button>
          <button type="button" class="v66-qbtn v68-addc" data-v68="toggle-custom">${esc(T('gymCustomAdd'))}</button>
        </div>
        ${customForm}
        <div id="v68-mlist" class="v66-cats">${renderMachineListHTML()}</div>
        <div class="v65-btns">
          <button type="button" class="btn-3d btn-secondary btn-small" data-v66g="back">${esc(T('gymBack'))}</button>
          <button type="button" class="btn-3d btn-small" data-v66g="save">${esc(T('gymSave'))}</button>
        </div>
      </div>`;
    }
    const defOn = !st.active;
    const rows = st.list.map(g => {
      const on = st.active === g.id;
      const tot = ALL_EQ.length + (Array.isArray(g.custom) ? g.custom.length : 0);
      return `<div class="v66-grow${on ? ' on' : ''}">
        <button type="button" class="v66-gsel" data-v66g="pick" data-id="${esc(g.id)}">
          <b>${on ? '✓ ' : ''}${esc(g.name)}</b>
          <small>${esc(T('gymCount', { k: (g.eq || []).length, t: tot }))}</small>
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
    gymMode = 'list'; gymSearch = ''; gymCat = 'all'; gymShowCustomForm = false;
    let ov = $('v66-gym-sheet');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'v66-gym-sheet'; ov.className = 'v65-ov';
      document.body.appendChild(ov);
      ov.addEventListener('click', e => { if (e.target === ov) closeGymSheet(); });
      ov.addEventListener('input', e => {
        if (e.target && e.target.id === 'v68-msearch') {
          gymSearch = e.target.value;
          const ml = $('v68-mlist'); if (ml) ml.innerHTML = renderMachineListHTML();
        }
      });
    }
    ov.innerHTML = gymSheetHTML(); ov.style.display = 'flex'; document.body.classList.add('sheet-open');
    try { history.pushState({ v66: 'gym' }, ''); ov._hist = true; } catch (e) {}
  }
  function closeGymSheet(fromPop) {
    const z = $('v68-img-modal'); if (z) z.style.display = 'none';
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

    const zB = e.target.closest && e.target.closest('[data-v68zoom]');
    if (zB) { e.stopPropagation(); openMachineZoom(zB.dataset.v68zoom); return; }

    const delC = e.target.closest && e.target.closest('[data-v68delc]');
    if (delC) {
      const cid = delC.dataset.v68delc;
      gymDraftCustom = gymDraftCustom.filter(c => c.id !== cid);
      gymDraftEq.delete(cid);
      const ml = $('v68-mlist'); if (ml) ml.innerHTML = renderMachineListHTML();
      updateDraftCounter();
      return;
    }

    const catB = e.target.closest && e.target.closest('[data-v68cat]');
    if (catB) {
      gymCat = catB.dataset.v68cat;
      document.querySelectorAll('#v66-gym-sheet [data-v68cat]').forEach(x => x.classList.toggle('on', x.dataset.v68cat === gymCat));
      const ml = $('v68-mlist'); if (ml) ml.innerHTML = renderMachineListHTML();
      return;
    }

    const v68B = e.target.closest && e.target.closest('[data-v68]');
    if (v68B) {
      const act = v68B.dataset.v68;
      const inp = $('v66-gname'); if (inp) gymDraftName = inp.value;
      const ov = $('v66-gym-sheet');
      if (act === 'clr') {
        gymSearch = '';
        if (ov) { ov.innerHTML = gymSheetHTML(); const si = $('v68-msearch'); if (si) si.focus(); }
      } else if (act === 'toggle-custom') {
        gymShowCustomForm = !gymShowCustomForm;
        if (ov) { ov.innerHTML = gymSheetHTML(); const ci = $('v68-cname'); if (ci) ci.focus(); }
      } else if (act === 'save-custom') {
        const ci = $('v68-cname'), cg = $('v68-cgrp');
        const cn = ((ci && ci.value) || '').trim();
        if (!cn) { if (ci) ci.focus(); return; }
        const cid = 'cust_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
        gymDraftCustom.push({ id: cid, name: cn, g: (cg && cg.value) || 'chest' });
        gymDraftEq.add(cid);
        gymShowCustomForm = false;
        if (ov) ov.innerHTML = gymSheetHTML();
      }
      return;
    }

    const eqB = e.target.closest && e.target.closest('[data-v66eq]');
    if (eqB) {
      const k = eqB.dataset.v66eq;
      const inp = $('v66-gname'); if (inp) gymDraftName = inp.value;
      const on = !gymDraftEq.has(k);
      if (on) gymDraftEq.add(k); else gymDraftEq.delete(k);
      eqB.classList.toggle('on', on);
      eqB.setAttribute('aria-pressed', String(on));
      const chk = eqB.querySelector('.v68-chk'); if (chk) chk.textContent = on ? '✓' : '○';
      updateDraftCounter();
      return;
    }

    const qB = e.target.closest && e.target.closest('[data-v66q]');
    if (qB) {
      const inp = $('v66-gname'); if (inp) gymDraftName = inp.value;
      const m = qB.dataset.v66q;
      const customIds = gymDraftCustom.map(c => c.id);
      gymDraftEq = new Set(m === 'all' ? ALL_EQ.concat(customIds) : m === 'basic' ? BASIC_EQ : []);
      const ml = $('v68-mlist'); if (ml) ml.innerHTML = renderMachineListHTML();
      updateDraftCounter();
      return;
    }

    const gB = e.target.closest && e.target.closest('[data-v66g]');
    if (!gB) return;
    const act = gB.dataset.v66g, id = gB.dataset.id;
    const ov = $('v66-gym-sheet');
    if (act === 'close') { closeGymSheet(); return; }
    if (act === 'back') { gymMode = 'list'; if (ov) ov.innerHTML = gymSheetHTML(); return; }
    if (act === 'new') {
      gymMode = 'edit'; gymEditId = null; gymDraftName = ''; gymDraftEq = new Set(ALL_EQ); gymDraftCustom = []; gymSearch = ''; gymCat = 'all'; gymShowCustomForm = false;
      if (ov) { ov.innerHTML = gymSheetHTML(); const i = $('v66-gname'); if (i) i.focus(); }
      return;
    }
    if (act === 'edit') {
      const st = gymGet(), g = st.list.find(x => x.id === id); if (!g) return;
      gymMode = 'edit'; gymEditId = g.id; gymDraftName = g.name; gymDraftEq = new Set(g.eq || []); gymDraftCustom = Array.isArray(g.custom) ? g.custom.map(c => Object.assign({}, c)) : []; gymSearch = ''; gymCat = 'all'; gymShowCustomForm = false;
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
      const validIds = ALL_EQ.concat(gymDraftCustom.map(c => c.id));
      const eq = validIds.filter(k => gymDraftEq.has(k));
      const custom = gymDraftCustom.slice();
      if (gymEditId) {
        const g = st.list.find(x => x.id === gymEditId);
        if (g) { g.name = name; g.eq = eq; g.custom = custom; g.v = 68; }
      } else {
        const nid = 'g_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
        st.list.push({ id: nid, name, eq, custom, v: 68 });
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
  /* v68: selector visual de 52 máquinas con foto, búsqueda, filtros y máquinas personalizadas */
  .v68-gbox{max-width:440px;max-height:88vh;display:flex;flex-direction:column}
  .v68-gbox .v66-cats{flex:1;max-height:46vh;min-height:180px}
  .v68-ghead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:2px}
  .v68-cnt{font-size:.78rem;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(249,115,22,.14);color:var(--accent,#f97316);border:1px solid rgba(249,115,22,.32);white-space:nowrap}
  .v68-sbar{position:relative;margin-bottom:8px}
  .v68-sbar input{width:100%;padding:9px 32px 9px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font-size:15px}
  .v68-sclr{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-muted,#a1a1aa);font-size:1rem;cursor:pointer;padding:4px 6px}
  .v68-gbox > *{flex-shrink:0}.v68-gbox .v66-cats{flex:1 1 auto;min-height:170px}.v68-pills{display:flex;align-items:center;gap:6px;overflow-x:auto;padding:2px 0 6px;margin-bottom:6px;min-height:36px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .v68-pills::-webkit-scrollbar{display:none}
  .v68-pill{flex:none;appearance:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;border-radius:999px;padding:5px 11px;font-size:.78rem;font-weight:600;cursor:pointer;white-space:nowrap}
  .v68-pill.on{background:var(--accent,#f97316);border-color:var(--accent,#f97316);color:#fff}
  .v66-qrow{flex-wrap:wrap}
  .v68-addc{border-color:rgba(16,185,129,.45);color:#6ee7b7}
  .v68-cform{display:grid;gap:6px;padding:8px;margin-bottom:8px;border-radius:12px;border:1px solid rgba(16,185,129,.35);background:rgba(16,185,129,.08)}
  .v68-cform input,.v68-cform select{width:100%;padding:8px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25);color:inherit;font-size:14px}
  .v68-cfrow{display:flex;gap:6px;align-items:center}
  .v68-cfrow select{flex:1}
  .v68-mrow{display:flex;align-items:stretch;gap:5px}
  .v68-mrow .v68-mc{flex:1}
  .v68-cdel{appearance:none;border:1px solid rgba(239,68,68,.35);background:rgba(239,68,68,.1);color:#f87171;border-radius:10px;padding:0 10px;cursor:pointer;font-weight:700}
  .v68-mc{padding:6px 10px 6px 6px!important;gap:10px!important}
  .v68-thumb{position:relative;flex:none;width:52px;height:52px;border-radius:9px;overflow:hidden;background:#18181b;border:1px solid rgba(255,255,255,.12);display:block}
  .v68-thumb img{width:100%;height:100%;object-fit:cover;display:block}
  .v68-zico{position:absolute;right:2px;bottom:2px;font-style:normal;font-size:.62rem;line-height:1;padding:2px 3px;border-radius:5px;background:rgba(0,0,0,.68);color:#fff}
  .v68-minfo{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
  .v68-minfo b{font-size:.86rem;font-weight:700;line-height:1.2;color:inherit;text-transform:none;letter-spacing:0;margin:0}
  .v68-minfo small{font-size:.73rem;color:var(--text-muted,#a1a1aa);line-height:1.15}
  .v68-chk{flex:none;font-size:1rem;font-weight:800;color:var(--accent,#f97316);min-width:1.2em;text-align:center}
  .v68-zov{align-items:center;z-index:10080}
  .v68-zbox{max-width:360px;text-align:center}
  .v68-zhead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;text-align:left}
  .v68-zimg{width:100%;max-height:52vh;object-fit:contain;border-radius:12px;background:#18181b}
  .v68-zsub{display:block;margin-top:8px;font-size:.8rem;color:var(--text-muted,#a1a1aa)}

  html[data-theme="light"] .v68-sbar input,
  html[data-theme="light"] .v68-cform input,
  html[data-theme="light"] .v68-cform select,
  html[data-theme="light"] .v66-lbl input{background:#ffffff!important;color:#0f172a!important;border-color:rgba(15,23,42,.18)!important}
  html[data-theme="light"] .v68-pill{background:#f1f5f9!important;color:#0f172a!important;border-color:rgba(15,23,42,.14)!important}
  html[data-theme="light"] .v68-pill.on{background:#ea580c!important;color:#ffffff!important;border-color:#ea580c!important}
  html[data-theme="light"] .v68-addc{color:#059669!important;border-color:rgba(5,150,105,.4)!important;background:rgba(5,150,105,.08)!important}
  html[data-theme="light"] .v68-thumb{background:#e2e8f0!important;border-color:rgba(15,23,42,.12)!important}
  html[data-theme="light"] .v68-minfo small,
  html[data-theme="light"] .v68-zsub{color:#475569!important}
  html[data-theme="light"] .v68-zimg{background:#f1f5f9!important}
  `;
  const st = document.createElement('style'); st.id = 'v66-css'; st.textContent = css; document.head.appendChild(st);

  setTimeout(() => { try { if (user() && window._hpCloudLoaded) decorateAll(); } catch (e) {} }, 200);
})();
