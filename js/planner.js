/* ==========================================================================
   FIKAYO.LAB — Academic Planner
   Task manager (add · complete · delete · filter · persist) built on an
   array of task objects, plus a focus timer and the soundtrack controls.
   ========================================================================== */
(function () {
  'use strict';

  const toast = (message) => window.FikLab && window.FikLab.toast(message);
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STORAGE_KEY = 'fiklab-planner-tasks';
  const SESSIONS_KEY = 'fiklab-focus-sessions';
  const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };
  const PRIORITY_LABEL = { high: 'High', medium: 'Medium', low: 'Low' };
  const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

  /* ---------------------------------------------------------------------
     Elements
     --------------------------------------------------------------------- */
  const form = document.getElementById('task-form');
  if (!form) return;

  const titleInput = document.getElementById('task-title');
  const courseSelect = document.getElementById('task-course');
  const dueInput = document.getElementById('task-due');
  const errorBox = document.getElementById('task-error');
  const list = document.getElementById('task-list');
  const emptyState = document.getElementById('task-empty');
  const emptyTitle = emptyState.querySelector('[data-empty-title]');
  const emptyText = emptyState.querySelector('[data-empty-text]');
  const filterButtons = Array.from(document.querySelectorAll('[data-task-filter]'));
  const clearButton = document.getElementById('clear-completed');
  const plannerMessage = document.querySelector('[data-planner-message]');
  const ringValue = document.querySelector('.ring-value');
  const ringPct = document.querySelector('[data-ring-pct]');

  /* ---------------------------------------------------------------------
     Date helpers (dates are stored as local "YYYY-MM-DD" strings)
     --------------------------------------------------------------------- */
  function toISODate(date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  function dateFromToday(offsetDays) {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return toISODate(date);
  }

  function daysUntil(isoDate) {
    const today = new Date(`${dateFromToday(0)}T00:00:00`);
    const due = new Date(`${isoDate}T00:00:00`);
    return Math.round((due - today) / 86400000);
  }

  function describeDue(isoDate, done) {
    if (!isoDate) return { text: 'No due date', state: '' };
    const diff = daysUntil(isoDate);
    const label = new Date(`${isoDate}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    if (done) return { text: `Done · was due ${label}`, state: '' };
    if (diff < 0) return { text: `Overdue · ${label}`, state: 'is-overdue' };
    if (diff === 0) return { text: 'Due today', state: 'is-today' };
    if (diff === 1) return { text: 'Due tomorrow', state: 'is-soon' };
    return { text: `Due ${label} · in ${diff} days`, state: '' };
  }

  /* ---------------------------------------------------------------------
     State: an array of task objects, saved to localStorage
     --------------------------------------------------------------------- */
  function createId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function sampleTasks() {
    const now = Date.now();
    return [
      { id: createId(), title: 'Submit the COS 106 term project (site + GitHub link)', course: 'COS 106', due: dateFromToday(3), priority: 'high', done: false, createdAt: now },
      { id: createId(), title: 'Revise Flexbox vs CSS Grid notes', course: 'COS 106', due: dateFromToday(1), priority: 'medium', done: false, createdAt: now - 1 },
      { id: createId(), title: 'Take new screenshots for my portfolio projects', course: 'Personal', due: dateFromToday(6), priority: 'medium', done: false, createdAt: now - 2 },
      { id: createId(), title: 'Watch this week\'s COS 106 lecture recording', course: 'COS 106', due: dateFromToday(-1), priority: 'low', done: true, createdAt: now - 3 },
    ];
  }

  function isValidTask(task) {
    return task && typeof task.id === 'string' && typeof task.title === 'string' && task.title.trim() !== '';
  }

  function loadTasks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === null) return sampleTasks();
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter(isValidTask) : sampleTasks();
    } catch (error) {
      return sampleTasks();
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      /* Storage unavailable: the planner still works for this visit. */
    }
  }

  let tasks = loadTasks();
  let currentFilter = 'all';

  /* ---------------------------------------------------------------------
     Derived data
     --------------------------------------------------------------------- */
  function compareTasks(a, b) {
    if (a.due !== b.due) {
      if (!a.due) return 1;
      if (!b.due) return -1;
      return a.due < b.due ? -1 : 1;
    }
    const byPriority = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    return byPriority || b.createdAt - a.createdAt;
  }

  function getVisibleTasks() {
    return tasks
      .filter((task) => {
        if (currentFilter === 'active') return !task.done;
        if (currentFilter === 'done') return task.done;
        return true;
      })
      .sort(compareTasks);
  }

  function getStats() {
    const total = tasks.length;
    const done = tasks.filter((task) => task.done).length;
    const overdue = tasks.filter((task) => !task.done && task.due && daysUntil(task.due) < 0).length;
    return { total, done, active: total - done, overdue, percent: total ? Math.round((done / total) * 100) : 0 };
  }

  /* ---------------------------------------------------------------------
     Rendering (DOM manipulation)
     --------------------------------------------------------------------- */
  const CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const DELETE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function buildTaskItem(task, options = {}) {
    const item = document.createElement('li');
    item.className = 'task';
    item.dataset.id = task.id;
    item.dataset.priority = task.priority;
    if (task.done) item.classList.add('is-done');
    if (options.animate) {
      item.classList.add('is-new');
      item.style.setProperty('--enter-delay', `${options.index * 60}ms`);
    }

    // Checkbox: mark as completed
    const check = document.createElement('label');
    check.className = 'check';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.dataset.action = 'toggle';
    const box = document.createElement('span');
    box.className = 'check-box';
    box.innerHTML = CHECK_ICON;
    const checkLabel = document.createElement('span');
    checkLabel.className = 'sr-only';
    checkLabel.textContent = `Mark "${task.title}" as completed`;
    check.append(checkbox, box, checkLabel);

    // Title + meta (textContent keeps user input safe from HTML injection)
    const content = document.createElement('div');
    content.className = 'task-content';
    const title = document.createElement('p');
    title.className = 'task-title';
    title.textContent = task.title;

    const meta = document.createElement('div');
    meta.className = 'task-meta';
    const course = document.createElement('span');
    course.className = 'task-course';
    course.textContent = task.course;
    const due = describeDue(task.due, task.done);
    const dueEl = document.createElement('span');
    dueEl.className = `task-due ${due.state}`.trim();
    dueEl.textContent = due.text;
    const priority = document.createElement('span');
    priority.textContent = `${PRIORITY_LABEL[task.priority] || 'Medium'} priority`;
    meta.append(course, dueEl, priority);
    content.append(title, meta);

    // Delete button
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'task-delete';
    remove.dataset.action = 'delete';
    remove.setAttribute('aria-label', `Delete "${task.title}"`);
    remove.innerHTML = DELETE_ICON;

    item.append(check, content, remove);
    return item;
  }

  function updateSummary() {
    const stats = getStats();

    document.querySelectorAll('[data-count-all]').forEach((el) => { el.textContent = stats.total; });
    document.querySelectorAll('[data-count-active]').forEach((el) => { el.textContent = stats.active; });
    document.querySelectorAll('[data-count-done]').forEach((el) => { el.textContent = stats.done; });
    document.querySelector('[data-stat-total]').textContent = stats.total;
    document.querySelector('[data-stat-active]').textContent = stats.active;
    document.querySelector('[data-stat-done]').textContent = stats.done;
    document.querySelector('[data-stat-overdue]').textContent = stats.overdue;

    ringValue.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - stats.percent / 100));
    ringPct.textContent = `${stats.percent}%`;
    clearButton.disabled = stats.done === 0;

    let message;
    if (stats.total === 0) message = 'A clean slate. Add your first task below.';
    else if (stats.percent === 100) message = 'Everything is done. Go and enjoy a well-earned break!';
    else if (stats.percent >= 50) message = `Over halfway there with ${stats.active} task${stats.active === 1 ? '' : 's'} to go. Keep pushing!`;
    else if (stats.done > 0) message = `Good start: ${stats.done} down, ${stats.active} to go.`;
    else message = `You have ${stats.active} task${stats.active === 1 ? '' : 's'} lined up. Let's knock out the first one.`;
    plannerMessage.textContent = message;
  }

  function render(options = {}) {
    const visible = getVisibleTasks();
    list.replaceChildren(...visible.map((task, index) => buildTaskItem(task, {
      animate: options.animateAll || task.id === options.newId,
      index: options.animateAll ? index : 0,
    })));

    emptyState.hidden = visible.length > 0;
    if (!visible.length) {
      const copy = {
        all: ['No tasks yet', 'Add your first task above and it will appear here.'],
        active: ['Nothing left to do', 'Every task is complete. Time for a break, or add something new.'],
        done: ['Nothing completed yet', 'Tick off a task and it will show up here.'],
      }[currentFilter];
      emptyTitle.textContent = copy[0];
      emptyText.textContent = copy[1];
    }
    updateSummary();
  }

  /* ---------------------------------------------------------------------
     Actions
     --------------------------------------------------------------------- */
  function addTask(details) {
    const task = { id: createId(), ...details, done: false, createdAt: Date.now() };
    tasks.push(task);
    saveTasks();
    if (currentFilter === 'done') setFilter('all', { silent: true });
    render({ newId: task.id });
  }

  function toggleTask(id, item) {
    const task = tasks.find((entry) => entry.id === id);
    if (!task) return;
    task.done = !task.done;
    saveTasks();

    // Update in place so the strike-through animates, then refresh the numbers.
    item.classList.toggle('is-done', task.done);
    const dueEl = item.querySelector('.task-due');
    if (dueEl) {
      const due = describeDue(task.due, task.done);
      dueEl.className = `task-due ${due.state}`.trim();
      dueEl.textContent = due.text;
    }
    updateSummary();

    if (currentFilter !== 'all') {
      animateOut(item, () => render());
    }
    if (task.done && tasks.every((entry) => entry.done)) celebrate();
  }

  function deleteTask(id) {
    const index = tasks.findIndex((entry) => entry.id === id);
    if (index === -1) return;
    const [removed] = tasks.splice(index, 1);
    saveTasks();
    render();
    toast(`Deleted "${shorten(removed.title)}"`);
  }

  function clearCompleted() {
    const count = tasks.filter((task) => task.done).length;
    if (!count) return;
    tasks = tasks.filter((task) => !task.done);
    saveTasks();
    render();
    toast(`Cleared ${count} completed task${count === 1 ? '' : 's'}.`);
  }

  function setFilter(filter, options = {}) {
    currentFilter = filter;
    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.taskFilter === filter));
    });
    if (!options.silent) render({ animateAll: true });
  }

  function animateOut(item, done) {
    if (prefersReducedMotion()) {
      done();
      return;
    }
    item.classList.add('is-removing');
    item.addEventListener('animationend', done, { once: true });
  }

  function shorten(text, max = 38) {
    return text.length > max ? `${text.slice(0, max - 1)}…` : text;
  }

  function showError(message) {
    errorBox.textContent = message;
    form.classList.add('has-error');
    titleInput.setAttribute('aria-invalid', 'true');
    titleInput.focus();
  }

  function clearError() {
    errorBox.textContent = '';
    form.classList.remove('has-error');
    titleInput.removeAttribute('aria-invalid');
  }

  /* Confetti when every task is complete */
  function celebrate() {
    toast('All tasks complete. Brilliant work!');
    if (prefersReducedMotion()) return;
    const colours = ['#d7ff3a', '#ff5a1f', '#f2eee3'];
    for (let i = 0; i < 90; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.width = `${6 + Math.random() * 8}px`;
      piece.style.height = `${8 + Math.random() * 10}px`;
      piece.style.background = colours[i % colours.length];
      piece.style.setProperty('--dx', `${Math.random() * 240 - 120}px`);
      piece.style.setProperty('--rot', `${Math.random() * 900 - 450}deg`);
      piece.style.setProperty('--dur', `${1.8 + Math.random() * 1.6}s`);
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      piece.addEventListener('animationend', () => piece.remove());
      document.body.append(piece);
    }
  }

  /* ---------------------------------------------------------------------
     Events
     --------------------------------------------------------------------- */
  dueInput.min = dateFromToday(0);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();

    if (!title) {
      showError('Give your task a name first.');
      return;
    }
    if (title.length < 3) {
      showError('That task name is a little short. Use at least 3 characters.');
      return;
    }
    if (dueInput.value && daysUntil(dueInput.value) < 0) {
      showError('The due date cannot be in the past.');
      return;
    }
    const duplicate = tasks.some((task) => !task.done && task.title.toLowerCase() === title.toLowerCase());
    if (duplicate) {
      showError('You already have an unfinished task with that name.');
      return;
    }

    const priority = form.querySelector('input[name="priority"]:checked');
    addTask({
      title,
      course: courseSelect.value,
      due: dueInput.value,
      priority: priority ? priority.value : 'medium',
    });

    clearError();
    titleInput.value = '';
    dueInput.value = '';
    titleInput.focus();
    toast(`Added "${shorten(title)}"`);
  });

  titleInput.addEventListener('input', () => {
    if (errorBox.textContent) clearError();
  });

  // Event delegation: one listener handles every task in the list.
  list.addEventListener('change', (event) => {
    if (event.target.dataset.action !== 'toggle') return;
    const item = event.target.closest('.task');
    toggleTask(item.dataset.id, item);
  });

  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action="delete"]');
    if (!button) return;
    const item = button.closest('.task');
    const items = Array.from(list.children);
    const position = items.indexOf(item);

    animateOut(item, () => {
      deleteTask(item.dataset.id);
      // Keep keyboard focus somewhere sensible after the item disappears.
      const next = list.children[position] || list.children[position - 1];
      const target = next ? next.querySelector('[data-action="delete"]') : titleInput;
      target.focus();
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => setFilter(button.dataset.taskFilter));
  });

  clearButton.addEventListener('click', clearCompleted);

  // Keyboard shortcut: N focuses the new-task field.
  document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() !== 'n' || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    titleInput.focus();
    titleInput.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  const todayEl = document.querySelector('[data-today]');
  if (todayEl) {
    todayEl.textContent = new Date().toLocaleDateString(undefined, {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    });
  }

  render({ animateAll: true });

  /* ---------------------------------------------------------------------
     Focus timer (Pomodoro) — time is measured against the clock,
     so it stays accurate even if the tab is in the background.
     --------------------------------------------------------------------- */
  const MODES = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
  const focusCard = document.querySelector('.focus-card');
  const display = document.querySelector('[data-timer]');
  const startButton = document.querySelector('[data-timer-start]');
  const resetButton = document.querySelector('[data-timer-reset]');
  const modeButtons = Array.from(document.querySelectorAll('[data-mode]'));
  const timerBar = document.querySelector('.timer-bar span');
  const sessionsEl = document.querySelector('[data-sessions]');
  const musicToggle = document.querySelector('[data-timer-music]');
  const audio = document.getElementById('focus-audio');
  const baseTitle = document.title;

  let mode = 'focus';
  let remaining = MODES.focus;
  let endsAt = 0;
  let intervalId = null;
  let sessions = parseInt(window.FikLab ? window.FikLab.storage.get(SESSIONS_KEY) : '0', 10) || 0;
  let audioContext = null;

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function paintTimer() {
    display.textContent = formatTime(remaining);
    timerBar.style.setProperty('--p', String(remaining / MODES[mode]));
    sessionsEl.textContent = sessions;
    document.title = intervalId ? `${formatTime(remaining)} · ${mode === 'focus' ? 'Focus' : 'Break'} | FIKAYO.LAB` : baseTitle;
  }

  function chime() {
    // A short two-note chime synthesised with the Web Audio API.
    try {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      [660, 880].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = audioContext.currentTime + index * 0.22;
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.25, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.6);
        oscillator.connect(gain).connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.65);
      });
    } catch (error) {
      /* Audio not available: the toast is enough. */
    }
  }

  function tick() {
    remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
    paintTimer();
    if (remaining === 0) finishSession();
  }

  function startTimer() {
    endsAt = Date.now() + remaining * 1000;
    intervalId = setInterval(tick, 250);
    startButton.textContent = 'Pause';
    focusCard.classList.add('is-running');
    if (mode === 'focus' && musicToggle.checked && audio) {
      audio.play().catch(() => {});
    }
    paintTimer();
  }

  function pauseTimer() {
    clearInterval(intervalId);
    intervalId = null;
    startButton.textContent = remaining < MODES[mode] ? 'Resume' : 'Start';
    focusCard.classList.remove('is-running');
    if (musicToggle.checked && audio) audio.pause();
    paintTimer();
  }

  function setMode(nextMode) {
    if (intervalId) pauseTimer();
    mode = nextMode;
    remaining = MODES[mode];
    startButton.textContent = 'Start';
    modeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    paintTimer();
  }

  function finishSession() {
    pauseTimer();
    chime();
    if (mode === 'focus') {
      sessions += 1;
      if (window.FikLab) window.FikLab.storage.set(SESSIONS_KEY, String(sessions));
      toast('Focus session complete. Take a 5-minute break!');
      setMode('short');
    } else {
      toast('Break over. Ready for another focus round?');
      setMode('focus');
    }
  }

  startButton.addEventListener('click', () => {
    // Create the audio context on a user gesture so the chime is allowed later.
    if (!audioContext && (window.AudioContext || window.webkitAudioContext)) {
      try { audioContext = new (window.AudioContext || window.webkitAudioContext)(); } catch (error) { /* ignore */ }
    }
    if (intervalId) pauseTimer();
    else startTimer();
  });

  resetButton.addEventListener('click', () => setMode(mode));
  modeButtons.forEach((button) => button.addEventListener('click', () => setMode(button.dataset.mode)));
  paintTimer();

  /* ---------------------------------------------------------------------
     Soundtrack: animate the equaliser while the audio plays
     --------------------------------------------------------------------- */
  if (audio) {
    const audioCard = audio.closest('.audio-card');
    audio.volume = 0.7;
    audio.addEventListener('play', () => audioCard.classList.add('is-playing'));
    audio.addEventListener('pause', () => audioCard.classList.remove('is-playing'));
    audio.addEventListener('ended', () => audioCard.classList.remove('is-playing'));
  }
})();
