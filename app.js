(() => {
  'use strict';

  const KEY = 'habit-tracker-v1';
  const EMOJIS = ['💧', '📚', '🏃', '🧘', '💪', '🥗', '😴', '✍️', '🎸', '🧹', '☀️', '🚭', '💻', '🎯'];
  const DAYS = {
    en: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    fa: ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'],
  };
  const DAY_FULL = {
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    fa: ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
  };
  const SUGGESTIONS = {
    en: [
      { name: 'Drink 2L of water', emoji: '💧' },
      { name: 'Read 20 minutes', emoji: '📚' },
      { name: 'Move my body', emoji: '🏃' },
    ],
    fa: [
      { name: 'نوشیدن ۲ لیتر آب', emoji: '💧' },
      { name: '۲۰ دقیقه مطالعه', emoji: '📚' },
      { name: 'تحرک بدنی', emoji: '🏃' },
    ],
  };

  const I18N = {
    en: {
      appName: 'Habit Tracker',
      subtitle: 'Small steps, every day — saved locally in your browser.',
      switchFa: 'Farsi', switchEn: 'English', switchLang: 'Switch language',
      toggleTheme: 'Toggle theme', dark: '☾ Dark', light: '☀ Light',
      export: 'Export', exportTitle: 'Download your data as JSON',
      import: 'Import', importTitle: 'Load data from JSON',
      newHabit: '+ New habit',
      todayLabel: 'Today', bestStreakLabel: 'Best streak', last30Label: 'Last 30 days',
      daysUnit: 'days', dayCount: '{n}d',
      today: 'Today', yesterday: 'Yesterday',
      prevDay: 'Previous day', nextDay: 'Next day', chooseDate: 'Choose date',
      noHabits: 'No habits yet',
      noHabitsSub: 'Start with one small thing you want to do regularly.',
      restDay: 'Rest day',
      restDaySub: 'Nothing scheduled for this day.',
      activity: 'Activity · last 14 days', less: 'Less', more: 'More',
      dotDone: 'done', dotOff: 'not scheduled', dotMissed: 'missed',
      cellTitle: '{s} · {hits}/{total} done',
      cellAria: '{s}, {hits} of {total} habits done',
      mark: 'Mark', unmark: 'Unmark',
      moveUp: 'Move up', moveDown: 'Move down', editAction: 'Edit habit', deleteAction: 'Delete habit',
      footer: 'Data stays on this device.', reset: 'Reset all data',
      newHabitDialog: 'New habit', editHabit: 'Edit habit',
      nameLabel: 'Habit name', namePlaceholder: 'e.g. Read 20 minutes',
      iconLabel: 'Icon', repeatLabel: 'Repeat on', cancel: 'Cancel',
      saveHabit: 'Add habit', saveChanges: 'Save changes',
      errName: 'Please enter a habit name.', errDays: 'Choose at least one day.',
      confirmDelete: 'Delete "{name}" and its history?',
      confirmImport: 'Replace current habits and history with this file?',
      importFail: 'Could not import: {msg}',
      confirmReset: 'Delete all habits and history? This cannot be undone.',
    },
    fa: {
      appName: 'ردیاب عادت',
      subtitle: 'گام‌های کوچک، هر روز — داده‌ها در مرورگر شما ذخیره می‌شوند.',
      switchFa: 'فارسی', switchEn: 'انگلیسی', switchLang: 'تغییر زبان',
      toggleTheme: 'تغییر حالت نمایش', dark: '☾ تیره', light: '☀ روشن',
      export: 'اکسپورت', exportTitle: 'دانلود داده‌ها به‌صورت JSON',
      import: 'ایمپورت', importTitle: 'بارگذاری داده‌ها از فایل JSON',
      newHabit: '+ عادت جدید',
      todayLabel: 'امروز', bestStreakLabel: 'بهترین زنجیره', last30Label: '۳۰ روز اخیر',
      daysUnit: 'روز', dayCount: '{n} روز',
      today: 'امروز', yesterday: 'دیروز',
      prevDay: 'روز قبل', nextDay: 'روز بعد', chooseDate: 'انتخاب تاریخ',
      noHabits: 'هنوز عادتی ندارید',
      noHabitsSub: 'با یک کار کوچک شروع کنید که هر روز انجام دهید.',
      restDay: 'روز استراحت',
      restDaySub: 'برای این روز هیچ عادتی تعیین نشده است.',
      activity: 'فعالیت · ۱۴ روز اخیر', less: 'کم', more: 'زیاد',
      dotDone: 'انجام شده', dotOff: 'تعیین نشده', dotMissed: 'انجام نشده',
      cellTitle: '{s} · {hits}/{total} انجام شده',
      cellAria: '{s}، {hits} از {total} عادت انجام شده',
      mark: 'علامت‌زدن', unmark: 'برداشتن علامت',
      moveUp: 'جابجایی به بالا', moveDown: 'جابجایی به پایین',
      editAction: 'ویرایش عادت', deleteAction: 'حذف عادت',
      footer: 'داده‌ها فقط روی این دستگاه می‌مانند.', reset: 'پاک‌کردن همه داده‌ها',
      newHabitDialog: 'عادت جدید', editHabit: 'ویرایش عادت',
      nameLabel: 'نام عادت', namePlaceholder: 'مثلاً: ۲۰ دقیقه مطالعه',
      iconLabel: 'نماد', repeatLabel: 'تکرار در روزهای', cancel: 'انصراف',
      saveHabit: 'افزودن عادت', saveChanges: 'ذخیره تغییرات',
      errName: 'لطفاً نام عادت را وارد کنید.', errDays: 'حداقل یک روز را انتخاب کنید.',
      confirmDelete: 'حذف «{name}» و تمام سابقه آن؟',
      confirmImport: 'جایگزینی عادت‌ها و سابقه فعلی با این فایل؟',
      importFail: 'بارگذاری ممکن نشد: {msg}',
      confirmReset: 'حذف همه عادت‌ها و سابقه‌ها؟ این کار قابل برگشت نیست.',
    },
  };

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
          lang: data.lang === 'fa' ? 'fa' : 'en',
        };
      }
    } catch (e) { console.warn('Could not load saved data', e); }
    return { habits: [], completions: {}, theme: 'dark', lang: 'en' };
  }

  let state = load();
  let viewDate = todayKey();
  let editId = null;
  let formEmoji = EMOJIS[0];
  let formDays = [0, 1, 2, 3, 4, 5, 6];

  const t = (k, vars) => {
    let s = (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
    if (vars) for (const [name, val] of Object.entries(vars)) s = s.replaceAll(`{${name}}`, String(val));
    return s;
  };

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
  function formatGregorian(dateStr) {
    const d = parse(dateStr);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  }
  function formatDate(dateStr, withWeekday) {
    const d = parse(dateStr);
    if (state.lang === 'fa') {
      const opts = { calendar: 'persian', year: 'numeric', month: 'long', day: 'numeric' };
      if (withWeekday) opts.weekday = 'long';
      return new Intl.DateTimeFormat('fa-IR', opts).format(d);
    }
    return withWeekday ? d.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }) :
      formatGregorian(dateStr);
  }

  const SHAMSI_FMT = new Intl.DateTimeFormat('en-US-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric' });
  function toShamsi(dateStr) {
    const parts = SHAMSI_FMT.formatToParts(parse(dateStr));
    const get = type => Number(parts.find(p => p.type === type).value);
    return { y: get('year'), m: get('month'), d: get('day') };
  }
  function formatShamsi(dateStr) {
    const { y, m, d } = toShamsi(dateStr);
    return `${d}/${m}/${y}`;
  }
  function fromShamsi(y, m, d) {
    if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return null;
    for (let day = 18; day <= 23; day++) {
      const nowruz = new Date(y + 621, 2, day);
      const s = toShamsi(key(nowruz));
      if (s.y === y && s.m === 1 && s.d === 1) {
        const offset = (m <= 6 ? (m - 1) * 31 : 186 + (m - 7) * 30) + (d - 1);
        const result = key(addDays(nowruz, offset));
        const check = toShamsi(result);
        return check.y === y && check.m === m && check.d === d ? result : null;
      }
    }
    return null;
  }

  function applyLang() {
    const fa = state.lang === 'fa';
    document.documentElement.lang = fa ? 'fa' : 'en';
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    document.title = t('appName');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $('themeBtn').textContent = t(state.theme === 'light' ? 'light' : 'dark');
    $('themeBtn').title = t('toggleTheme');
    $('langBtn').textContent = t(fa ? 'switchEn' : 'switchFa');
    $('langBtn').title = t('switchLang');
    $('prevDay').textContent = fa ? '→' : '←';
    $('nextDay').textContent = fa ? '←' : '→';
    $('datePicker').hidden = fa;
    $('shamsiPicker').hidden = !fa;
  }

  function renderStats() {
    const active = state.habits.filter(h => scheduled(h, viewDate));
    const done = active.filter(h => doneOn(h, viewDate)).length;
    $('statToday').innerHTML = `${done}<small>/${active.length}</small>`;
    const best = Math.max(0, ...state.habits.map(bestStreak));
    $('statStreak').innerHTML = `${best}<small> ${t('daysUnit')}</small>`;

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
        <div class="big">🌱</div><h3>${t('noHabits')}</h3>
        <div>${t('noHabitsSub')}</div>
        <div class="suggestions" id="suggestions"></div>
      </div>`;
      const box = $('suggestions');
      SUGGESTIONS[state.lang].forEach(s => {
        const b = document.createElement('button');
        b.className = 'btn';
        b.textContent = `+ ${s.emoji} ${s.name}`;
        b.onclick = () => createHabit(s.name, s.emoji, [0, 1, 2, 3, 4, 5, 6]);
        box.appendChild(b);
      });
      return;
    }

    if (!active.length) {
      list.innerHTML = `<div class="empty"><div class="big">😌</div><h3>${t('restDay')}</h3><div>${t('restDaySub')}</div></div>`;
      return;
    }

    const vd = parse(viewDate);
    const weekStart = addDays(vd, -6);
    const letters = DAYS[state.lang];
    list.innerHTML = active.map((h, i) => {
      const isDone = doneOn(h, viewDate);
      const st = streak(h);
      const dots = Array.from({ length: 7 }, (_, j) => {
        const d = addDays(weekStart, j);
        const s = key(d);
        const hit = doneOn(h, s);
        const off = !scheduled(h, s) || s < (h.createdAt || '1970-01-01');
        const cls = ['dot-day', hit ? 'hit' : '', off ? 'off' : '', s === viewDate ? 'today' : ''].join(' ');
        const stateLabel = hit ? t('dotDone') : off ? t('dotOff') : t('dotMissed');
        return `<span class="${cls}" title="${formatDate(s)}: ${stateLabel}">${letters[d.getDay()]}<i></i></span>`;
      }).join('');
      return `<div class="habit ${isDone ? 'done' : ''}" data-id="${h.id}">
        <button class="check" data-act="toggle" aria-label="${isDone ? t('unmark') : t('mark')} ${escapeHtml(h.name)}" aria-pressed="${isDone}">${isDone ? '✓' : ''}</button>
        <span class="emoji">${escapeHtml(h.emoji || '🎯')}</span>
        <div class="habit-main">
          <div class="habit-name">${escapeHtml(h.name)}
            ${st > 0 ? `<span class="tag streak">🔥 ${t('dayCount', { n: st })}</span>` : ''}
            ${(h.days && h.days.length < 7) ? `<span class="tag">${(h.days || []).map(d => letters[d]).join(' ')}</span>` : ''}
          </div>
          <div class="week-dots">${dots}</div>
        </div>
        <div class="habit-tools">
          <button class="btn ghost icon-btn" data-act="up" title="${t('moveUp')}" aria-label="${t('moveUp')}: ${escapeHtml(h.name)}" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button class="btn ghost icon-btn" data-act="down" title="${t('moveDown')}" aria-label="${t('moveDown')}: ${escapeHtml(h.name)}" ${i === active.length - 1 ? 'disabled' : ''}>↓</button>
          <button class="btn ghost icon-btn" data-act="edit" title="${t('editAction')}" aria-label="${t('editAction')}: ${escapeHtml(h.name)}">✎</button>
          <button class="btn ghost icon-btn danger" data-act="delete" title="${t('deleteAction')}" aria-label="${t('deleteAction')}: ${escapeHtml(h.name)}">✕</button>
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
      const vars = { s, hits, total: active.length };
      cells.push(`<button class="cell ${s === viewDate ? 'selected' : ''}" data-date="${s}" data-level="${level}" title="${t('cellTitle', { ...vars, s: formatDate(s) })}" aria-label="${t('cellAria', { ...vars, s: formatDate(s) })}"></button>`);
    }
    box.innerHTML = cells.join('');
  }

  function renderDate() {
    const today = todayKey();
    const d = parse(viewDate);
    const label = viewDate === today ? t('today') : viewDate === key(addDays(new Date(), -1)) ? t('yesterday') :
      formatDate(viewDate, true);
    $('dateTitle').textContent = label;
    $('datePicker').value = formatGregorian(viewDate);
    $('shamsiPicker').value = formatShamsi(viewDate);
    $('nextDay').disabled = viewDate >= today;
  }

  function render() {
    applyLang();
    document.body.classList.toggle('light', state.theme === 'light');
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

  function moveHabit(id, dir) {
    const active = state.habits.filter(h => scheduled(h, viewDate));
    const pos = active.findIndex(h => h.id === id);
    const target = pos + dir;
    if (pos < 0 || target < 0 || target >= active.length) return;
    const order = active.map(h => h.id);
    [order[pos], order[target]] = [order[target], order[pos]];
    const byId = Object.fromEntries(state.habits.map(h => [h.id, h]));
    let next = 0;
    state.habits = state.habits.map(h => scheduled(h, viewDate) ? byId[order[next++]] : h);
    save();
    render();
  }

  function openDialog(habit) {
    editId = habit ? habit.id : null;
    $('dialogTitle').textContent = t(habit ? 'editHabit' : 'newHabitDialog');
    $('saveBtn').textContent = t(habit ? 'saveChanges' : 'saveHabit');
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
    $('dayChoices').innerHTML = DAYS[state.lang].map((d, i) =>
      `<button type="button" class="choice ${formDays.includes(i) ? 'sel' : ''}" data-day="${i}" title="${DAY_FULL[state.lang][i]}">${d}</button>`).join('');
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
    if (!name) { $('formError').textContent = t('errName'); return; }
    if (!formDays.length) { $('formError').textContent = t('errDays'); return; }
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
    if (act === 'up') moveHabit(id, -1);
    if (act === 'down') moveHabit(id, 1);
    if (act === 'edit') openDialog(habit);
    if (act === 'delete' && confirm(t('confirmDelete', { name: habit.name }))) {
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
  function applyDateInput() {
    const m = $('datePicker').value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    let g = null;
    if (m) {
      const candidate = `${m[3]}-${pad(Number(m[2]))}-${pad(Number(m[1]))}`;
      if (key(parse(candidate)) === candidate) g = candidate;
    }
    if (g && g <= todayKey()) { viewDate = g; }
    render();
  }
  $('datePicker').onchange = applyDateInput;
  $('datePicker').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); applyDateInput(); $('datePicker').blur(); } };
  function applyShamsiInput() {
    const m = $('shamsiPicker').value.trim().match(/^(\d{1,4})\/(\d{1,2})\/(\d{1,4})$/);
    const g = m ? fromShamsi(Number(m[3]), Number(m[2]), Number(m[1])) : null;
    if (g && g <= todayKey()) { viewDate = g; }
    render(); // resets the input to the valid Shamsi date
  }
  $('shamsiPicker').onchange = applyShamsiInput;
  $('shamsiPicker').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); applyShamsiInput(); $('shamsiPicker').blur(); } };
  $('themeBtn').onclick = () => { state.theme = state.theme === 'light' ? 'dark' : 'light'; save(); render(); };
  $('langBtn').onclick = () => { state.lang = state.lang === 'fa' ? 'en' : 'fa'; save(); render(); };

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
      if (!confirm(t('confirmImport'))) return;
      state = {
        habits: data.habits,
        completions: data.completions,
        theme: data.theme === 'light' ? 'light' : 'dark',
        lang: data.lang === 'fa' ? 'fa' : 'en',
      };
      save();
      render();
    } catch (err) { alert(t('importFail', { msg: err.message })); }
    e.target.value = '';
  };
  $('resetBtn').onclick = () => {
    if (confirm(t('confirmReset'))) {
      state = { habits: [], completions: {}, theme: state.theme, lang: state.lang };
      save();
      render();
    }
  };

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || $('habitDialog').open) return;
    const prevKey = state.lang === 'fa' ? 'ArrowRight' : 'ArrowLeft';
    const nextKey = state.lang === 'fa' ? 'ArrowLeft' : 'ArrowRight';
    if (e.key === prevKey) $('prevDay').click();
    if (e.key === nextKey) $('nextDay').click();
  });

  render();
})();
