(() => {
  'use strict';

  const KEY = 'habit-tracker-v1';
  const EMOJIS = ['💧', '📚', '🏃', '🧘', '💪', '🥗', '😴', '✍️', '🎸', '🧹', '☀️', '🚭', '💻', '🎯'];
  const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const SUGGESTIONS = [
    { name: 'Drink 2L of water', emoji: '💧' },
    { name: 'Read 20 minutes', emoji: '📚' },
    { name: 'Move my body', emoji: '🏃' },
  ];

  const $ = id => document.getElementById(id);
  const pad = n => String(n).padStart(2, '0');
  const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const todayKey = () => key(new Date());
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        return {
          habits: Array.isArray(data.habits) ? data.habits : [],
          completions: data.completions && typeof data.completions === 'object' ? data.completions : {},
          theme: data.theme === 'light' ? 'light' : 'dark',
        };
      }
    } catch (e) { console.warn('Could not load saved data', e); }
    return { habits: [], completions: {}, theme: 'dark' };
  }

  let state = load();
  let viewDate = todayKey();
  let editId = null;
  let formEmoji = EMOJIS[0];
  let formDays = [0, 1, 2, 3, 4, 5, 6];

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { console.warn('Could not save data', e); }
  }

  function doneOn(habit, dateStr) {
    const list = state.completions[habit.id];
    return Array.isArray(list) && list.includes(dateStr);
  }
  function scheduled(habit, dateStr) {
    const days = Array.isArray(habit.days) ? habit.days : [0, 1, 2, 3, 4, 5, 6];
    return days.includes(parse(dateStr).getDay());
  }
  function toggle(habitId, dateStr) {
    const list = state.completions[habitId] || (state.completions[habitId] = []);
    const i = list.indexOf(dateStr);
    if (i >= 0) list.splice(i, 1); else list.push(dateStr);
    save();
    render();
  }
  function streak(habit) {
    const start = habit.createdAt ? parse(habit.createdAt) : new Date(0);
    let d = new Date();
    // If today is not completed yet, the streak can still be alive from yesterday.
    if (!doneOn(habit, key(d))) d = addDays(d, -1);
    let count = 0;
    while (key(d) >= key(start) && key(d) <= todayKey()) {
      const s = key(d);
      if (scheduled(habit, s)) {
        if (!doneOn(habit, s)) break;
        count++;
      }
      d = addDays(d, -1);
      if (count > 3650) break;
    }
    return count;
  }
  function bestStreak(habit) {
    const start = habit.createdAt ? parse(habit.createdAt) : new Date();
    let best = 0, cur = 0;
    for (let d = new Date(start); key(d) <= todayKey(); d = addDays(d, 1)) {
      const s = key(d);
      if (!scheduled(habit, s)) continue;
      if (doneOn(habit, s)) { cur++; best = Math.max(best, cur); }
      else cur = 0;
      if (key(d) > todayKey()) break;
    }
    return best;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderStats() {
    const active = state.habits.filter(h => scheduled(h, viewDate));
    const done = active.filter(h => doneOn(h, viewDate)).length;
    $('statToday').innerHTML = `${done}<small>/${active.length}</small>`;
    const best = Math.max(0, ...state.habits.map(bestStreak));
    $('statStreak').innerHTML = `${best}<small> days</small>`;

    let possible = 0, hits = 0;
    for (let i = 0; i < 30; i++) {
      const s = key(addDays(new Date(), -i));
      for (const h of state.habits) {
        if (parse(h.createdAt || '1970-01-01') <= parse(s) && scheduled(h, s)) {
          possible++;
          if (doneOn(h, s)) hits++;
        }
      }
    }
    $('statRate').innerHTML = `${possible ? Math.round(hits / possible * 100) : 0}<small>%</small>`;
  }

  function renderHabits() {
    const list = $('habitList');
    const active = state.habits.filter(h => scheduled(h, viewDate));
    const done = active.filter(h => doneOn(h, viewDate)).length;
    $('progressBar').style.width = active.length ? `${done / active.length * 100}%` : '0%';

    if (!state.habits.length) {
      list.innerHTML = `<div class="empty">
        <div class="big">🌱</div><h3>No habits yet</h3>
        <div>Start with one small thing you want to do regularly.</div>
        <div class="suggestions" id="suggestions"></div>
      </div>`;
      const box = $('suggestions');
      SUGGESTIONS.forEach(s => {
        const b = document.createElement('button');
        b.className = 'btn';
        b.textContent = `+ ${s.emoji} ${s.name}`;
        b.onclick = () => createHabit(s.name, s.emoji, [0, 1, 2, 3, 4, 5, 6]);
        box.appendChild(b);
      });
      return;
    }

    if (!active.length) {
      list.innerHTML = `<div class="empty"><div class="big">😌</div><h3>Rest day</h3><div>Nothing scheduled for this day.</div></div>`;
      return;
    }

    const vd = parse(viewDate);
    const weekStart = addDays(vd, -6);
    list.innerHTML = active.map(h => {
      const isDone = doneOn(h, viewDate);
      const st = streak(h);
      const dots = Array.from({ length: 7 }, (_, i) => {
        const d = addDays(weekStart, i);
        const s = key(d);
        const hit = doneOn(h, s);
        const off = !scheduled(h, s) || s < (h.createdAt || '1970-01-01');
        const cls = ['dot-day', hit ? 'hit' : '', off ? 'off' : '', s === viewDate ? 'today' : ''].join(' ');
        return `<span class="${cls}" title="${s}: ${hit ? 'done' : off ? 'not scheduled' : 'missed'}">${DAYS[d.getDay()]}<i></i></span>`;
      }).join('');
      return `<div class="habit ${isDone ? 'done' : ''}" data-id="${h.id}">
        <button class="check" data-act="toggle" aria-label="${isDone ? 'Unmark' : 'Mark'} ${escapeHtml(h.name)}" aria-pressed="${isDone}">${isDone ? '✓' : ''}</button>
        <span class="emoji">${escapeHtml(h.emoji || '🎯')}</span>
        <div class="habit-main">
          <div class="habit-name">${escapeHtml(h.name)}
            ${st > 0 ? `<span class="tag streak">🔥 ${st}d</span>` : ''}
            ${(h.days && h.days.length < 7) ? `<span class="tag">${(h.days || []).map(d => DAYS[d]).join(' ')}</span>` : ''}
          </div>
          <div class="week-dots">${dots}</div>
        </div>
        <div class="habit-tools">
          <button class="btn ghost icon-btn" data-act="edit" title="Edit habit" aria-label="Edit ${escapeHtml(h.name)}">✎</button>
          <button class="btn ghost icon-btn danger" data-act="delete" title="Delete habit" aria-label="Delete ${escapeHtml(h.name)}">✕</button>
        </div>
      </div>`;
    }).join('');
  }

  function renderHeatmap() {
    const box = $('heatmap');
    const end = new Date();
    const cells = [];
    for (let i = 13; i >= 0; i--) {
      const d = addDays(end, -i);
      const s = key(d);
      const active = state.habits.filter(h => scheduled(h, s) && parse(h.createdAt || '1970-01-01') <= d);
      const hits = active.filter(h => doneOn(h, s)).length;
      const ratio = active.length ? hits / active.length : 0;
      const level = active.length === 0 ? 0 : ratio === 1 ? 4 : ratio >= .66 ? 3 : ratio >= .33 ? 2 : hits > 0 ? 1 : 0;
      cells.push(`<button class="cell ${s === viewDate ? 'selected' : ''}" data-date="${s}" data-level="${level}" title="${s} · ${hits}/${active.length} done" aria-label="${s}, ${hits} of ${active.length} habits done"></button>`);
    }
    box.innerHTML = cells.join('');
  }

  function renderDate() {
    const today = todayKey();
    const d = parse(viewDate);
    const label = viewDate === today ? 'Today' : viewDate === key(addDays(new Date(), -1)) ? 'Yesterday' :
      d.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
    $('dateTitle').textContent = label;
    $('datePicker').value = viewDate;
    $('datePicker').max = today;
    $('nextDay').disabled = viewDate >= today;
  }

  function render() {
    document.body.classList.toggle('light', state.theme === 'light');
    $('themeBtn').textContent = state.theme === 'light' ? '☀ Light' : '☾ Dark';
    renderDate();
    renderStats();
    renderHabits();
    renderHeatmap();
  }

  function createHabit(name, emoji, days) {
    state.habits.push({ id: uid(), name, emoji, days, createdAt: todayKey() });
    save();
    render();
  }

  function openDialog(habit) {
    editId = habit ? habit.id : null;
    $('dialogTitle').textContent = habit ? 'Edit habit' : 'New habit';
    $('saveBtn').textContent = habit ? 'Save changes' : 'Add habit';
    $('nameInput').value = habit ? habit.name : '';
    $('formError').textContent = '';
    formEmoji = habit ? (habit.emoji || EMOJIS[0]) : EMOJIS[0];
    formDays = habit ? (habit.days ? [...habit.days] : [0, 1, 2, 3, 4, 5, 6]) : [0, 1, 2, 3, 4, 5, 6];
    renderChoices();
    $('habitDialog').showModal();
    $('nameInput').focus();
  }

  function renderChoices() {
    $('emojiChoices').innerHTML = EMOJIS.map(e =>
      `<button type="button" class="choice ${e === formEmoji ? 'sel' : ''}" data-emoji="${e}">${e}</button>`).join('');
    $('dayChoices').innerHTML = DAYS.map((d, i) =>
      `<button type="button" class="choice ${formDays.includes(i) ? 'sel' : ''}" data-day="${i}" title="${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][i]}">${d}</button>`).join('');
  }

  $('emojiChoices').onclick = e => {
    const b = e.target.closest('[data-emoji]');
    if (!b) return;
    formEmoji = b.dataset.emoji;
    renderChoices();
  };
  $('dayChoices').onclick = e => {
    const b = e.target.closest('[data-day]');
    if (!b) return;
    const d = Number(b.dataset.day);
    formDays = formDays.includes(d) ? formDays.filter(x => x !== d) : [...formDays, d].sort();
    renderChoices();
  };

  $('habitForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('nameInput').value.trim();
    if (!name) { $('formError').textContent = 'Please enter a habit name.'; return; }
    if (!formDays.length) { $('formError').textContent = 'Choose at least one day.'; return; }
    if (editId) {
      const h = state.habits.find(x => x.id === editId);
      if (h) Object.assign(h, { name, emoji: formEmoji, days: formDays });
    } else {
      createHabit(name, formEmoji, formDays);
    }
    $('habitDialog').close();
    render();
  });
  $('cancelBtn').onclick = () => $('habitDialog').close();
  $('addBtn').onclick = () => openDialog(null);

  $('habitList').onclick = e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.habit').dataset.id;
    const habit = state.habits.find(h => h.id === id);
    if (!habit) return;
    const act = btn.dataset.act;
    if (act === 'toggle') toggle(id, viewDate);
    if (act === 'edit') openDialog(habit);
    if (act === 'delete' && confirm(`Delete "${habit.name}" and its history?`)) {
      state.habits = state.habits.filter(h => h.id !== id);
      delete state.completions[id];
      save();
      render();
    }
  };

  $('heatmap').onclick = e => {
    const cell = e.target.closest('[data-date]');
    if (cell) { viewDate = cell.dataset.date; render(); }
  };
  $('prevDay').onclick = () => { viewDate = key(addDays(parse(viewDate), -1)); render(); };
  $('nextDay').onclick = () => {
    const next = key(addDays(parse(viewDate), 1));
    if (next <= todayKey()) { viewDate = next; render(); }
  };
  $('todayBtn').onclick = () => { viewDate = todayKey(); render(); };
  $('datePicker').onchange = e => {
    if (e.target.value && e.target.value <= todayKey()) { viewDate = e.target.value; render(); }
  };
  $('themeBtn').onclick = () => { state.theme = state.theme === 'light' ? 'dark' : 'light'; save(); render(); };

  $('exportBtn').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `habit-tracker-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  $('importBtn').onclick = () => $('importFile').click();
  $('importFile').onchange = async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.habits) || typeof data.completions !== 'object' || data.completions === null) throw new Error('Invalid format');
      if (!confirm('Replace current habits and history with this file?')) return;
      state = { habits: data.habits, completions: data.completions, theme: data.theme === 'light' ? 'light' : 'dark' };
      save();
      render();
    } catch (err) { alert('Could not import: ' + err.message); }
    e.target.value = '';
  };
  $('resetBtn').onclick = () => {
    if (confirm('Delete all habits and history? This cannot be undone.')) {
      state = { habits: [], completions: {}, theme: state.theme };
      save();
      render();
    }
  };

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || $('habitDialog').open) return;
    if (e.key === 'ArrowLeft') $('prevDay').click();
    if (e.key === 'ArrowRight') $('nextDay').click();
  });

  render();
})();
