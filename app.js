const STORE_KEY = 're2-fluted-records-v12';
const RACCOON_URL = 'https://rafaboog.github.io/mr-raccoon-tracker/';
const MAX_CHAMBERS = 6;

const STAMP_SHOW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 13l.7-4.2a2.5 2.5 0 1 1 3.6 0l.7 4.2"/><rect x="4" y="13" width="16" height="4.5" rx="1"/><line x1="5" y1="20.5" x2="19" y2="20.5"/></svg>';
const STAMP_HIDE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 13l.7-4.2a2.5 2.5 0 1 1 3.6 0l.7 4.2"/><rect x="4" y="13" width="16" height="4.5" rx="1"/><line x1="5" y1="20.5" x2="19" y2="20.5"/><line x1="2.5" y1="2.5" x2="21.5" y2="21.5"/></svg>';
const FLAME_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
const CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
const CLOSE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

const DRUM_ICON_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true">
  <defs>
    <mask id="miniFlutedMask">
      <circle cx="12" cy="12" r="10.4" fill="white"/>
      <circle cx="23.1" cy="12" r="2.35" fill="black"/>
      <circle cx="17.55" cy="21.6" r="2.35" fill="black"/>
      <circle cx="6.45" cy="21.6" r="2.35" fill="black"/>
      <circle cx="0.9" cy="12" r="2.35" fill="black"/>
      <circle cx="6.45" cy="2.4" r="2.35" fill="black"/>
      <circle cx="17.55" cy="2.4" r="2.35" fill="black"/>
      <circle cx="12" cy="6.1" r="1.85" fill="black"/>
      <circle cx="17.1" cy="9.05" r="1.85" fill="black"/>
      <circle cx="17.1" cy="14.95" r="1.85" fill="black"/>
      <circle cx="12" cy="17.9" r="1.85" fill="black"/>
      <circle cx="6.9" cy="14.95" r="1.85" fill="black"/>
      <circle cx="6.9" cy="9.05" r="1.85" fill="black"/>
      <circle cx="12" cy="12" r="1.55" fill="black"/>
    </mask>
  </defs>
  <circle cx="12" cy="12" r="10.4" fill="currentColor" stroke="none" mask="url(#miniFlutedMask)"/>
</svg>`;

const RACCOON_ICON_IMG = '<img src="./icons/icon_racoon.png" alt="">';

const SLIDER_MODES = [
  { id: 'search',    label: 'Busca por Texto ou Nº',     icon: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' },
  { id: 'chambered', label: 'No Tambor (Engatilhados)',  icon: DRUM_ICON_SVG },
  { id: 'all',       label: 'Todos os Registros',        icon: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>' },
  { id: 'leon',      label: 'Campanha: Leon',            icon: '<span class="node-txt">L</span>' },
  { id: 'claire',    label: 'Campanha: Claire',          icon: '<span class="node-txt">C</span>' },
  { id: 'run2',      label: '2ª Jornada (Cenário B)',    icon: '<span class="node-txt">2ª</span>' },
  { id: 'rpd',       label: 'Setor: Delegacia R.P.D.',   icon: '<svg viewBox="0 0 24 24"><path d="M12 2.2L4.5 5.2v5.8c0 4.9 3.2 9.4 7.5 10.8 4.3-1.4 7.5-5.9 7.5-10.8V5.2L12 2.2z"/><polygon points="12 7.5 13.1 9.8 15.6 10.1 13.8 11.9 14.2 14.4 12 13.2 9.8 14.4 10.2 11.9 8.4 10.1 10.9 9.8" fill="currentColor" stroke="none"/></svg>' },
  { id: 'sewer',     label: 'Setor: Esgotos / Orfanato', icon: '<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="3.5" height="9" rx="0.7"/><rect x="11" y="18" width="9" height="3.5" rx="0.7"/><path d="M6 5.5h9.5a3 3 0 0 1 3 3V18"/><path d="M6 11.5h6a.5.5 0 0 1 .5.5v6"/></svg>' },
  { id: 'nest',      label: 'Setor: Laboratório NEST',   icon: '<svg viewBox="0 0 24 24"><polygon points="8.2 2.8 15.8 2.8 21.2 8.2 21.2 15.8 15.8 21.2 8.2 21.2 2.8 15.8 2.8 8.2"/><path d="M12 12 L8.2 2.8 L15.8 2.8 Z M12 12 L21.2 8.2 L21.2 15.8 Z M12 12 L15.8 21.2 L8.2 21.2 Z M12 12 L2.8 15.8 L2.8 8.2 Z" fill="currentColor" stroke="none"/></svg>' },
  { id: 'run',       label: 'Desafios, Ranks & Extras',  icon: '<svg viewBox="0 0 24 24"><path d="M12 2.6c-3.4 0-6 2.3-6 5.4 0 1.8.9 3.3 2.2 4.2v1.5c0 .7.5 1.3 1.2 1.3h5.2c.7 0 1.2-.6 1.2-1.3v-1.5c1.3-.9 2.2-2.4 2.2-4.2 0-3.1-2.6-5.4-6-5.4z"/><circle cx="9.8" cy="8.2" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.2" cy="8.2" r="1.2" fill="currentColor" stroke="none"/><line x1="4.2" y1="20.4" x2="19.8" y2="14.4"/><line x1="4.2" y1="14.4" x2="19.8" y2="20.4"/><circle cx="4.2" cy="20.4" r="1.05" fill="currentColor" stroke="none"/><circle cx="19.8" cy="14.4" r="1.05" fill="currentColor" stroke="none"/><circle cx="4.2" cy="14.4" r="1.05" fill="currentColor" stroke="none"/><circle cx="19.8" cy="20.4" r="1.05" fill="currentColor" stroke="none"/></svg>' }
];

const STAMP_VARIATIONS = [
  'rotate(-11deg) translate(-6px, 2px)',
  'rotate(8deg) translate(8px, -3px)',
  'rotate(-5deg) translate(4px, 4px)',
  'rotate(13deg) translate(-9px, -2px)',
  'rotate(-14deg) translate(7px, -4px)',
  'rotate(4deg) translate(-5px, 3px)',
  'rotate(-8deg) translate(-10px, -1px)',
  'rotate(10deg) translate(6px, 4px)',
  'rotate(-3deg) translate(9px, -3px)',
  'rotate(6deg) translate(-7px, 2px)'
];

let state = {
  done: {},
  chambers: [null, null, null, null, null, null]
};
let activeSlot = 0;
let drumRotation = 0;
let sliderIndex = 2;
let searchQuery = '';
let hideDone = false;
let justCompletedId = null;
let confirmResetArmed = false;
let ephemeralTimer = null;
let revealedTips = {};
let newlyLoadedSlots = [];
let reloadHapticTimers = [];
let lastVisorKey = '';

function haptic(pattern) {
  if (navigator.vibrate) {
    try { navigator.vibrate(pattern); } catch (e) {}
  }
}

function triggerAnim(el, cls) {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s) {
      state.done = s.done || {};
      if (Array.isArray(s.chambers) && s.chambers.length === MAX_CHAMBERS) {
        state.chambers = s.chambers;
      }
      const firstLoaded = state.chambers.findIndex(x => x !== null);
      if (firstLoaded >= 0) {
        activeSlot = firstLoaded;
        drumRotation = -activeSlot * 60;
      }
    }
  } catch (e) {}
}

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
}

async function exportSave() {
  const payload = {
    app: 'arquivo-rpd',
    version: 1,
    exportedAt: new Date().toISOString(),
    done: state.done,
    chambers: state.chambers
  };
  const jsonText = JSON.stringify(payload, null, 2);
  const isAndroidWebView = /;\s*wv\)/i.test(navigator.userAgent);

  if (isAndroidWebView) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(jsonText);
        haptic(14);
        showEphemeralMessage('Save copiado (no Chrome baixa .json)', false, 1800, true);
        return;
      }
    } catch (e) {}
    haptic([20, 30, 20]);
    showEphemeralMessage('Abra no Chrome para baixar .json', true, 1800, true);
    return;
  }

  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `arquivo-rpd-save-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  haptic(14);
  showEphemeralMessage('Save baixado (.json)', false, 1500, true);
}

async function importSave(file) {
  if (!file) return;
  try {
    const raw = await file.text();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.done || typeof parsed.done !== 'object') {
      throw new Error('invalid');
    }

    const validIds = new Set(RECORDS.map(r => r.id));
    const nextDone = {};
    Object.keys(parsed.done).forEach(k => {
      if (validIds.has(k) && parsed.done[k]) nextDone[k] = true;
    });

    const nextChambers = [null, null, null, null, null, null];
    if (Array.isArray(parsed.chambers)) {
      for (let i = 0; i < MAX_CHAMBERS; i++) {
        const cid = parsed.chambers[i];
        if (cid && validIds.has(cid) && !nextDone[cid] && !nextChambers.includes(cid)) {
          nextChambers[i] = cid;
        }
      }
    }

    clearReloadHaptics();
    state.done = nextDone;
    state.chambers = nextChambers;
    const firstLoaded = state.chambers.findIndex(x => x !== null);
    activeSlot = firstLoaded >= 0 ? firstLoaded : 0;
    drumRotation = -activeSlot * 60;

    save();
    renderAll();
    haptic([18, 28, 18]);
    const doneCount = Object.keys(state.done).length;
    showEphemeralMessage(`Save carregado (${String(doneCount).padStart(2, '0')}/${RECORDS.length})`, false, 1600, true);
  } catch (e) {
    haptic([25, 35, 25]);
    showEphemeralMessage('Arquivo de save inválido', true, 1600, true);
  }
}

function showEphemeralMessage(text, isWarning = false, duration = 1300, center = false) {
  const el = document.getElementById('ephemeralLabel');
  const wrap = document.getElementById('wireSliderWrap');
  el.textContent = text;
  el.classList.toggle('warn', isWarning);

  const wrapW = wrap ? wrap.clientWidth : window.innerWidth;
  const elW = el.offsetWidth || 160;
  const pad = 8;
  const desiredX = center
    ? wrapW / 2
    : ((sliderIndex + 0.5) / SLIDER_MODES.length) * wrapW;
  const minX = elW / 2 + pad;
  const maxX = Math.max(minX, wrapW - elW / 2 - pad);
  const clampedX = Math.max(minX, Math.min(maxX, desiredX));
  el.style.left = `${clampedX}px`;

  el.classList.add('visible');
  clearTimeout(ephemeralTimer);
  if (duration > 0) {
    ephemeralTimer = setTimeout(() => {
      el.classList.remove('visible');
    }, duration);
  }
}

function hideEphemeralMessage() {
  clearTimeout(ephemeralTimer);
  document.getElementById('ephemeralLabel').classList.remove('visible');
}

function showEphemeralFilter() {
  const activeMode = SLIDER_MODES[sliderIndex];
  const filteredCount = getFilteredRecords().length;
  showEphemeralMessage(`${activeMode.label} (${filteredCount})`, false, 1300, false);
}

function alignSlot(slotIdx, feedback = false) {
  const targetSlot = ((slotIdx % MAX_CHAMBERS) + MAX_CHAMBERS) % MAX_CHAMBERS;
  const desiredBase = -targetSlot * 60;
  let diff = ((desiredBase - drumRotation) % 360 + 540) % 360 - 180;
  drumRotation += diff;
  if (activeSlot !== targetSlot && feedback) {
    haptic(14);
  }
  activeSlot = targetSlot;
}

function syncCardDOM(id) {
  const mode = SLIDER_MODES[sliderIndex].id;
  if (mode === 'chambered' || hideDone) {
    renderList();
    return;
  }
  const card = document.querySelector(`.card[data-id="${id}"]`);
  if (!card) {
    renderList();
    return;
  }
  const r = RECORDS.find(x => x.id === id);
  if (!r) return;

  const isDone = !!state.done[id];
  const isLoaded = state.chambers.includes(id);

  card.classList.toggle('done', isDone);
  card.classList.toggle('chambered', isLoaded);

  const aimBtn = card.querySelector('[data-aim]');
  if (aimBtn) {
    aimBtn.setAttribute('aria-pressed', String(isLoaded));
    aimBtn.title = isLoaded ? 'Ejetar do tambor' : 'Colocar na mira';
    const lbl = aimBtn.querySelector('.aim-label');
    if (lbl) lbl.textContent = isLoaded ? 'Mirado' : 'Alvo';
  }

  const existingOverlay = card.querySelector('.card-stamp-overlay');
  if (isDone && !existingOverlay) {
    const numInt = parseInt(r.num, 10);
    const stampTransform = STAMP_VARIATIONS[numInt % STAMP_VARIATIONS.length];
    const overlay = document.createElement('div');
    overlay.className = 'card-stamp-overlay';
    overlay.dataset.uncheck = r.id;
    overlay.title = 'Toque para remover carimbo';
    overlay.innerHTML = `<span class="stamp-mark ${id === justCompletedId ? 'just-stamped' : ''}" style="transform: ${stampTransform}">Concluído</span>`;
    card.appendChild(overlay);
    justCompletedId = null;
  } else if (!isDone && existingOverlay) {
    existingOverlay.remove();
  }
}

function toggleChamber(id) {
  justCompletedId = null;
  const existingIdx = state.chambers.indexOf(id);
  if (existingIdx >= 0) {
    state.chambers[existingIdx] = null;
    const nextLoaded = state.chambers.findIndex(x => x !== null);
    if (nextLoaded >= 0) alignSlot(nextLoaded);
    triggerAnim(document.getElementById('cylinderStage'), 'eject-kick');
    haptic(10);
  } else {
    const emptyIdx = state.chambers.indexOf(null);
    if (emptyIdx < 0) {
      haptic([20, 30, 20]);
      showEphemeralMessage('Tambor cheio (6/6)', true, 1200, true);
      return;
    }
    state.chambers[emptyIdx] = id;
    newlyLoadedSlots = [emptyIdx];
    alignSlot(emptyIdx);
    haptic(18);
  }
  save();
  renderTop();
  renderSlider();
  renderCylinder();
  syncCardDOM(id);
}

function clearReloadHaptics() {
  reloadHapticTimers.forEach(t => clearTimeout(t));
  reloadHapticTimers = [];
}

function ejectAllChambers() {
  if (!state.chambers.some(Boolean)) return;
  clearReloadHaptics();
  justCompletedId = null;
  state.chambers = [null, null, null, null, null, null];
  triggerAnim(document.getElementById('cylinderStage'), 'eject-kick');
  haptic(15);
  save();
  renderAll();
}

function autoLoadNext() {
  justCompletedId = null;
  clearReloadHaptics();
  const candidates = getFilteredRecords().filter(
    r => !state.done[r.id] && !state.chambers.includes(r.id)
  );
  if (!candidates.length) return;

  const loadPlan = [];
  for (let i = 0; i < MAX_CHAMBERS; i++) {
    if (state.chambers[i] === null && candidates.length) {
      loadPlan.push({ slot: i, id: candidates.shift().id });
    }
  }
  if (!loadPlan.length) return;

  loadPlan.forEach((step, idx) => {
    const t = setTimeout(() => {
      if (state.chambers[step.slot] !== null) return;
      state.chambers[step.slot] = step.id;
      newlyLoadedSlots = [step.slot];
      alignSlot(step.slot, false);
      haptic(14);
      save();
      renderTop();
      renderSlider();
      renderCylinder();
      syncCardDOM(step.id);
    }, idx * 380);
    reloadHapticTimers.push(t);
  });
}

function shootActive() {
  const id = state.chambers[activeSlot];
  if (!id) return;
  state.done[id] = true;
  state.chambers[activeSlot] = null;
  justCompletedId = id;

  const stage = document.getElementById('cylinderStage');
  triggerAnim(stage, 'recoil');
  triggerAnim(stage, 'muzzle-flash');
  triggerAnim(document.querySelector('.big-score'), 'score-bump');
  haptic([28, 35, 18]);

  const nextLoaded = state.chambers.findIndex(x => x !== null);
  if (nextLoaded >= 0) alignSlot(nextLoaded);
  save();
  renderTop();
  renderSlider();
  renderCylinder();
  syncCardDOM(id);
}

function renderTop() {
  const doneCount = RECORDS.filter(r => state.done[r.id]).length;
  const pct = Math.round((doneCount / RECORDS.length) * 100);
  document.getElementById('count').textContent = String(doneCount).padStart(2, '0');
  document.getElementById('ecgPct').textContent = `${pct}%`;

  const ecg = document.getElementById('miniEcg');
  const statusEl = document.getElementById('ecgStatus');
  if (pct < 34) {
    ecg.className = 'mini-ecg';
    statusEl.textContent = 'PERIGO';
  } else if (pct < 75) {
    ecg.className = 'mini-ecg caution';
    statusEl.textContent = 'CUIDADO';
  } else {
    ecg.className = 'mini-ecg fine';
    statusEl.textContent = 'BEM';
  }
}

function renderSlider() {
  const iconsRow = document.getElementById('wireIcons');
  iconsRow.innerHTML = '';

  const hasAmmo = state.chambers.some(Boolean);
  SLIDER_MODES.forEach((m, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const ammoCls = m.id === 'chambered' && hasAmmo ? 'has-ammo' : '';
    btn.className = `wire-node ${idx === sliderIndex ? 'active' : ''} ${ammoCls}`;
    btn.dataset.idx = idx;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === sliderIndex));
    btn.setAttribute('aria-label', m.label);
    btn.innerHTML = m.icon;
    iconsRow.appendChild(btn);
  });

  const bead = document.getElementById('wireBead');
  const pct = ((sliderIndex + 0.5) / SLIDER_MODES.length) * 100;
  bead.style.left = `${pct}%`;

  const activeMode = SLIDER_MODES[sliderIndex];
  const searchBar = document.getElementById('searchBarAbove');
  searchBar.hidden = activeMode.id !== 'search';
}

function renderTools() {
  const primaryBtn = document.getElementById('primaryToolBtn');
  const secondaryBtn = document.getElementById('secondaryToolBtn');

  if (confirmResetArmed) {
    primaryBtn.innerHTML = CHECK_SVG;
    primaryBtn.className = 'float-icon-btn confirm-yes';
    primaryBtn.setAttribute('aria-label', 'Confirmar zerar tudo');
    primaryBtn.title = 'Confirmar zerar tudo';
    primaryBtn.removeAttribute('aria-pressed');

    secondaryBtn.innerHTML = CLOSE_SVG;
    secondaryBtn.className = 'float-icon-btn confirm-no';
    secondaryBtn.setAttribute('aria-label', 'Cancelar');
    secondaryBtn.title = 'Cancelar';
  } else {
    primaryBtn.innerHTML = hideDone ? STAMP_HIDE_SVG : STAMP_SHOW_SVG;
    primaryBtn.className = 'float-icon-btn';
    primaryBtn.setAttribute('aria-pressed', String(hideDone));
    primaryBtn.setAttribute('aria-label', 'Ocultar concluídos');
    primaryBtn.title = 'Ocultar concluídos';

    secondaryBtn.innerHTML = FLAME_SVG;
    secondaryBtn.className = 'float-icon-btn';
    secondaryBtn.setAttribute('aria-label', 'Incinerar progresso');
    secondaryBtn.title = 'Incinerar progresso';
  }
}

function renderCylinder() {
  const loadedCount = state.chambers.filter(Boolean).length;
  document.getElementById('ammoCount').textContent = `${loadedCount}/${MAX_CHAMBERS}`;
  document.getElementById('chamberPos').textContent = `· Câm 0${activeSlot + 1}`;

  renderTools();

  const drum = document.getElementById('cylinderDrum');
  drum.style.transform = `rotate(${drumRotation}deg)`;
  drum.querySelectorAll('.chamber').forEach(el => el.remove());

  const radius = 34;
  for (let i = 0; i < MAX_CHAMBERS; i++) {
    const id = state.chambers[i];
    const rec = id ? RECORDS.find(r => r.id === id) : null;
    const angleDeg = -90 + i * 60;
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = Math.cos(angleRad) * radius;
    const y = Math.sin(angleRad) * radius;

    const btn = document.createElement('button');
    btn.type = 'button';
    const loadOrder = newlyLoadedSlots.indexOf(i);
    const loadCls = loadOrder >= 0 ? 'just-loaded' : '';
    btn.className = `chamber ${rec ? 'loaded' : ''} ${i === activeSlot ? 'active-round' : ''} ${loadCls}`;
    btn.style.setProperty('--cx', `${x}px`);
    btn.style.setProperty('--cy', `${y}px`);

    btn.dataset.slot = i;
    btn.title = rec ? `#${rec.num} ${rec.title}` : `Câmara 0${i + 1} vazia`;
    drum.appendChild(btn);
  }
  newlyLoadedSlots = [];

  const monTitle = document.getElementById('monTitle');
  const monDesc = document.getElementById('monDesc');
  const monActions = document.getElementById('monActions');
  const activeId = state.chambers[activeSlot];
  const activeRec = activeId ? RECORDS.find(r => r.id === activeId) : null;

  const visorKey = `${activeSlot}:${activeId || 'empty'}`;
  const visorChanged = visorKey !== lastVisorKey;
  lastVisorKey = visorKey;

  if (activeRec) {
    monTitle.className = 'mon-title clickable';
    monTitle.dataset.jump = activeRec.id;
    monTitle.textContent = `#${activeRec.num} · ${activeRec.title}`;
    monDesc.className = 'mon-desc-scroll';
    monDesc.innerHTML = (activeRec.tip && revealedTips[activeRec.id])
      ? `${activeRec.desc} <span style="color:var(--amber);font-family:var(--type);font-size:10.5px;">▸ ${activeRec.tip}</span>`
      : activeRec.desc;

    monActions.className = 'mon-actions';
    monActions.innerHTML = `
      <button type="button" class="btn-tactical shoot" id="shootBtn">Abater Alvo ✓</button>
      <button type="button" class="btn-tactical eject" id="ejectBtn">Ejetar</button>
    `;
  } else {
    const remainingCount = getFilteredRecords().filter(
      r => !state.done[r.id] && !state.chambers.includes(r.id)
    ).length;
    const loadQty = Math.min(MAX_CHAMBERS - loadedCount, remainingCount);

    monTitle.className = 'mon-title empty';
    delete monTitle.dataset.jump;
    monTitle.textContent = `Câmara 0${activeSlot + 1} Livre`;
    monDesc.className = 'mon-desc-scroll empty-txt';
    monDesc.textContent = loadedCount > 0
      ? `${loadedCount} alvo(s) na agulha em outras câmaras. Gire o tambor ou municie os próximos.`
      : 'Tambor limpo. Marque os registros da sua ronda atual ou use Municiar.';

    const loadBtnHtml = loadQty > 0
      ? `<button type="button" class="btn-tactical autoload" id="autoLoadBtn">Municiar (${loadQty})</button>`
      : `<button type="button" class="btn-tactical" disabled>Sem Pendentes</button>`;

    if (loadedCount > 0) {
      monActions.className = 'mon-actions';
      monActions.innerHTML = `
        ${loadBtnHtml}
        <button type="button" class="btn-tactical eject" id="ejectAllBtn">Ejetar Tudo</button>
      `;
    } else {
      monActions.className = 'mon-actions single';
      monActions.innerHTML = loadBtnHtml;
    }
  }

  if (visorChanged) {
    triggerAnim(monTitle, 'visor-swap');
    triggerAnim(monDesc, 'visor-swap');
  }
}

function getFilteredRecords() {
  const mode = SLIDER_MODES[sliderIndex].id;
  const q = searchQuery.trim().toLowerCase();

  return RECORDS.filter(r => {
    if (hideDone && state.done[r.id]) return false;
    if (mode === 'chambered') {
      if (!state.chambers.includes(r.id)) return false;
    } else if (mode === 'leon' || mode === 'claire' || mode === 'run2') {
      if (!r.chars.includes(mode)) return false;
    } else if (mode === 'rpd' || mode === 'sewer' || mode === 'nest' || mode === 'run') {
      if (r.loc !== mode) return false;
    } else if (mode === 'search' && q) {
      const numPlain = String(parseInt(r.num, 10));
      const hay = `${r.num} #${r.num} ${numPlain} #${numPlain} ${r.title} ${r.desc} ${r.tip} ${r.reward} ${r.who}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderList(swapDir = null) {
  const filtered = getFilteredRecords();
  const list = document.getElementById('list');
  const mode = SLIDER_MODES[sliderIndex].id;

  if (!filtered.length) {
    const emptyMsg = mode === 'chambered'
      ? 'Nenhum alvo engatilhado no tambor.'
      : 'Nenhum registro nesta posição do seletor.';
    const emptyAnim = swapDir ? `card-enter-${swapDir}` : '';
    list.innerHTML = `<li class="${emptyAnim}" style="padding:28px;text-align:center;font-family:var(--type);color:var(--muted);border:1px dashed var(--line-hi);">${emptyMsg}</li>`;
    return;
  }

  list.innerHTML = filtered.map((r, idx) => {
    const isDone = !!state.done[r.id];
    const isLoaded = state.chambers.includes(r.id);
    const isRevealed = !!revealedTips[r.id];
    const isJustStamped = r.id === justCompletedId;
    const numInt = parseInt(r.num, 10);
    const stampTransform = STAMP_VARIATIONS[numInt % STAMP_VARIATIONS.length];
    const tierCls = r.tier ? `tier-${r.tier}` : '';
    const enterCls = swapDir && idx < 8 ? `card-enter-${swapDir}` : '';
    const enterStyle = swapDir && idx < 8 ? `style="animation-delay:${idx * 18}ms"` : '';

    return `
      <li class="card ${isDone ? 'done' : ''} ${isLoaded ? 'chambered' : ''} ${isRevealed ? 'tip-revealed' : ''} ${tierCls} ${enterCls}" data-id="${r.id}" ${enterStyle}>
        <div class="card-num-col">
          <span>${r.num}</span>
          ${r.raccoonTracker ? `
            <button type="button" class="raccoon-link-btn" data-open-raccoon="1" title="Abrir Dossiê Mr. Raccoon (15 unidades)" aria-label="Abrir Mr. Raccoon Tracker">
              ${RACCOON_ICON_IMG}
            </button>
          ` : ''}
        </div>
        <div class="card-main">
          <div class="c-title">${r.title}</div>
          <div class="c-desc">${r.desc}</div>
          ${r.tip ? `<div class="c-tip">▸ ${r.tip}</div>` : ''}
          <div class="c-footer">
            <span class="badge ${tierCls}">${r.who}</span>
            <span class="badge reward">${r.reward}</span>
          </div>
        </div>
        <button type="button" class="aim-zone" data-aim="${r.id}" aria-pressed="${isLoaded}" title="${isLoaded ? 'Ejetar do tambor' : 'Colocar na mira'}">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="7"/>
            <circle class="aim-core" cx="12" cy="12" r="3.2"/>
            <line x1="12" y1="2" x2="12" y2="6"/>
            <line x1="12" y1="18" x2="12" y2="22"/>
            <line x1="2" y1="12" x2="6" y2="12"/>
            <line x1="18" y1="12" x2="22" y2="12"/>
          </svg>
          <span class="aim-label">${isLoaded ? 'Mirado' : 'Alvo'}</span>
        </button>
        ${isDone ? `
          <div class="card-stamp-overlay" data-uncheck="${r.id}" title="Toque para remover carimbo">
            <span class="stamp-mark ${isJustStamped ? 'just-stamped' : ''}" style="transform: ${stampTransform}">Concluído</span>
          </div>
        ` : ''}
      </li>
    `;
  }).join('');

  justCompletedId = null;
}

function renderAll() {
  renderTop();
  renderSlider();
  renderCylinder();
  renderList();
}

const appShell = document.getElementById('appShell');
const wireSliderWrap = document.getElementById('wireSliderWrap');
const searchInput = document.getElementById('searchInput');
let isSliding = false;
let kbBlurTimer = null;

document.getElementById('exportSaveBtn').addEventListener('click', exportSave);

const importSaveInput = document.getElementById('importSaveInput');
document.getElementById('importSaveBtn').addEventListener('click', () => {
  importSaveInput.click();
});
importSaveInput.addEventListener('change', e => {
  const file = e.target.files?.[0];
  importSave(file);
  e.target.value = '';
});

searchInput.addEventListener('focus', () => {
  clearTimeout(kbBlurTimer);
  appShell.classList.add('keyboard-open');
});
searchInput.addEventListener('blur', () => {
  clearTimeout(kbBlurTimer);
  kbBlurTimer = setTimeout(() => {
    appShell.classList.remove('keyboard-open');
  }, 120);
});

function setSliderIndex(newIdx) {
  const clamped = Math.max(0, Math.min(SLIDER_MODES.length - 1, newIdx));
  if (clamped !== sliderIndex) {
    const dir = clamped > sliderIndex ? 'next' : 'prev';
    sliderIndex = clamped;
    haptic(8);
    renderSlider();
    renderCylinder();
    const vp = document.getElementById('listViewport');
    if (vp) vp.scrollTop = 0;
    renderList(dir);
    if (SLIDER_MODES[sliderIndex].id === 'search') {
      setTimeout(() => searchInput.focus(), 40);
    } else if (document.activeElement === searchInput) {
      searchInput.blur();
    }
  }
  showEphemeralFilter();
}

function updateSliderFromClientX(clientX) {
  const iconsEl = document.getElementById('wireIcons');
  const rect = iconsEl.getBoundingClientRect();
  const relX = Math.max(0, Math.min(rect.width - 1, clientX - rect.left));
  const newIdx = Math.floor((relX / rect.width) * SLIDER_MODES.length);
  setSliderIndex(newIdx);
}

wireSliderWrap.addEventListener('pointerdown', e => {
  if (e.target.closest('.search-field')) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  isSliding = true;
  wireSliderWrap.setPointerCapture?.(e.pointerId);
  updateSliderFromClientX(e.clientX);
});
wireSliderWrap.addEventListener('pointermove', e => {
  if (!isSliding) return;
  updateSliderFromClientX(e.clientX);
});
wireSliderWrap.addEventListener('pointerup', () => { isSliding = false; });
wireSliderWrap.addEventListener('pointercancel', () => { isSliding = false; });

document.getElementById('wireIcons').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    setSliderIndex(sliderIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    setSliderIndex(sliderIndex - 1);
  }
});

searchInput.addEventListener('input', e => {
  searchQuery = e.target.value;
  renderCylinder();
  renderList();
  if (!searchQuery.trim()) {
    document.getElementById('listViewport')?.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

searchInput.addEventListener('search', () => {
  if (!searchInput.value.trim() && SLIDER_MODES[sliderIndex].id === 'search') {
    searchQuery = '';
    searchInput.blur();
    setSliderIndex(2);
    document.getElementById('listViewport')?.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

document.getElementById('monTitle').addEventListener('click', e => {
  const id = e.currentTarget.dataset.jump;
  if (!id) return;
  let card = document.querySelector(`.card[data-id="${id}"]`);
  if (!card) {
    sliderIndex = 2;
    renderSlider();
    renderList();
    card = document.querySelector(`.card[data-id="${id}"]`);
  }
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.remove('pulse-locate');
    void card.offsetWidth;
    card.classList.add('pulse-locate');
    haptic(10);
  }
});

document.getElementById('primaryToolBtn').addEventListener('click', () => {
  if (confirmResetArmed) {
    confirmResetArmed = false;
    state.done = {};
    state.chambers = [null, null, null, null, null, null];
    activeSlot = 0;
    drumRotation = 0;
    save();
    haptic([25, 40, 25]);
    renderAll();
    showEphemeralMessage('Progresso zerado', false, 1400, true);
    return;
  }

  hideDone = !hideDone;
  haptic(10);
  renderTools();
  renderCylinder();
  renderList();
});

document.getElementById('secondaryToolBtn').addEventListener('click', () => {
  if (confirmResetArmed) {
    confirmResetArmed = false;
    haptic(10);
    renderTools();
    hideEphemeralMessage();
    return;
  }

  confirmResetArmed = true;
  haptic(15);
  renderTools();
  showEphemeralMessage('Apagar todo o progresso? Toque em ✓', true, 0, true);
});

document.getElementById('monActions').addEventListener('click', e => {
  if (e.target.closest('#shootBtn')) { shootActive(); return; }
  if (e.target.closest('#ejectBtn')) {
    const id = state.chambers[activeSlot];
    if (id) toggleChamber(id);
    return;
  }
  if (e.target.closest('#autoLoadBtn')) { autoLoadNext(); return; }
  if (e.target.closest('#ejectAllBtn')) { ejectAllChambers(); }
});

const cylinderStage = document.getElementById('cylinderStage');
const cylinderDrum = document.getElementById('cylinderDrum');
let isDraggingDrum = false;
let dragStartAngle = 0;
let dragStartRotation = 0;
let movedDuringDrag = false;
let lastDetentStep = 0;

function pointerAngle(clientX, clientY) {
  const rect = cylinderStage.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI);
}

cylinderStage.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  isDraggingDrum = true;
  movedDuringDrag = false;
  dragStartAngle = pointerAngle(e.clientX, e.clientY);
  dragStartRotation = drumRotation;
  lastDetentStep = Math.round(drumRotation / 60);
  cylinderStage.setPointerCapture?.(e.pointerId);
});

cylinderStage.addEventListener('pointermove', e => {
  if (!isDraggingDrum) return;
  const currentAngle = pointerAngle(e.clientX, e.clientY);
  let delta = currentAngle - dragStartAngle;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;

  if (Math.abs(delta) > 4) {
    movedDuringDrag = true;
    cylinderDrum.classList.add('dragging');
    drumRotation = dragStartRotation + delta * 0.72;
    cylinderDrum.style.transform = `rotate(${drumRotation}deg)`;

    const currentStep = Math.round(drumRotation / 60);
    if (currentStep !== lastDetentStep) {
      lastDetentStep = currentStep;
      haptic(12);
    }
  }
});

function releaseDrum(e) {
  if (!isDraggingDrum) return;
  isDraggingDrum = false;
  cylinderDrum.classList.remove('dragging');

  if (movedDuringDrag) {
    const snappedAngle = Math.round(drumRotation / 60) * 60;
    drumRotation = snappedAngle;
    const rawSlot = Math.round(-snappedAngle / 60);
    activeSlot = ((rawSlot % MAX_CHAMBERS) + MAX_CHAMBERS) % MAX_CHAMBERS;
    haptic(16);
    renderCylinder();
  } else {
    const chamberBtn = e.target.closest('.chamber');
    if (chamberBtn) {
      alignSlot(Number(chamberBtn.dataset.slot), true);
      renderCylinder();
    }
  }
}

cylinderStage.addEventListener('pointerup', releaseDrum);
cylinderStage.addEventListener('pointercancel', releaseDrum);

const trackerModal = document.getElementById('trackerModal');
const trackerIframe = document.getElementById('trackerIframe');

function openRaccoonTracker() {
  if (!trackerIframe.src) trackerIframe.src = RACCOON_URL;
  trackerModal.hidden = false;
  haptic(15);
}

document.getElementById('closeTrackerBtn').addEventListener('click', () => {
  trackerModal.hidden = true;
});

document.getElementById('list').addEventListener('click', e => {
  const uncheck = e.target.closest('[data-uncheck]');
  if (uncheck) {
    const id = uncheck.dataset.uncheck;
    delete state.done[id];
    save();
    haptic(10);
    renderTop();
    renderCylinder();
    syncCardDOM(id);
    return;
  }

  const raccoonBtn = e.target.closest('[data-open-raccoon]');
  if (raccoonBtn) {
    e.stopPropagation();
    openRaccoonTracker();
    return;
  }

  const aim = e.target.closest('[data-aim]');
  if (aim) { toggleChamber(aim.dataset.aim); return; }

  const card = e.target.closest('.card');
  if (card && !card.classList.contains('done')) {
    const id = card.dataset.id;
    revealedTips[id] = !revealedTips[id];
    card.classList.toggle('tip-revealed', revealedTips[id]);
    haptic(6);
    if (state.chambers[activeSlot] === id) {
      renderCylinder();
    }
  }
});

(function initElasticList() {
  const vp = document.getElementById('listViewport');
  const listEl = document.getElementById('list');
  if (!vp || !listEl) return;

  let startY = 0;
  let pullOffset = 0;
  let bounceTimer = null;
  const MAX_PULL = 52;

  vp.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    clearTimeout(bounceTimer);
    startY = e.touches[0].clientY;
    pullOffset = 0;
    listEl.style.transition = 'none';
  }, { passive: true });

  vp.addEventListener('touchmove', e => {
    if (e.touches.length !== 1) return;
    const currentY = e.touches[0].clientY;
    const dy = currentY - startY;
    const atTop = vp.scrollTop <= 0;
    const atBottom = vp.scrollTop + vp.clientHeight >= vp.scrollHeight - 1;

    if ((atTop && dy > 0) || (atBottom && dy < 0)) {
      const sign = dy > 0 ? 1 : -1;
      pullOffset = sign * MAX_PULL * (1 - Math.exp(-Math.abs(dy) / 145));
      listEl.style.transform = `translateY(${pullOffset.toFixed(1)}px)`;
      if (e.cancelable) e.preventDefault();
    } else if (pullOffset !== 0) {
      pullOffset = 0;
      listEl.style.transform = '';
      startY = currentY;
    }
  }, { passive: false });

  function releaseElastic() {
    if (pullOffset === 0) return;
    pullOffset = 0;
    listEl.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)';
    listEl.style.transform = 'translateY(0)';
    clearTimeout(bounceTimer);
    bounceTimer = setTimeout(() => {
      listEl.style.transition = '';
      listEl.style.transform = '';
    }, 440);
  }

  vp.addEventListener('touchend', releaseElastic, { passive: true });
  vp.addEventListener('touchcancel', releaseElastic, { passive: true });
})();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

load();
renderAll();
