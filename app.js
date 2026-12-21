const $ = (id) => document.getElementById(id);
const storageKey = 'moje-vezbe';
const weekdays = ['Ponedeljak', 'Utorak', 'Sreda', 'Četvrtak', 'Petak', 'Subota', 'Nedelja'];
const groups = { day1: exerciseConfig.workouts.day1.name, day2: exerciseConfig.workouts.day2.name, rest: 'Odmor' };
const symbols = { day1: '1', day2: '2', rest: '–' };
const dateFormat = new Intl.DateTimeFormat('sr-Latn', { dateStyle: 'full' });
const monthFormat = new Intl.DateTimeFormat('sr-Latn', { month: 'long', year: 'numeric' });

function localKey(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, '0')).join('-');
}

function mondayIndex(date) {
  return (date.getDay() + 6) % 7;
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

let state = { records: {}, schedule: exerciseConfig.weeklySchedule };
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved) state = { ...state, ...saved };
} catch {
  $('notice').textContent = 'Sačuvani podaci trenutno nisu dostupni.';
}

let today = new Date();
let selectedDate = today;
let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let screen = 'today';

function save(nextState) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(nextState));
  } catch {
    $('notice').textContent = 'Promena nije sačuvana. Proveri prostor i dozvole za skladištenje.';
    return false;
  }
  state = nextState;
  $('notice').textContent = '';
  return true;
}

function scheduled(date) {
  return state.schedule[mondayIndex(date)];
}

function recordFor(date) {
  return state.records[localKey(date)] ?? { workout: null, breaks: false };
}

function updateRecord(date, change) {
  if (localKey(date) > localKey(new Date())) return false;
  const key = localKey(date);
  const records = { ...state.records };
  const record = { ...recordFor(date), ...change };
  if (record.workout || record.breaks) records[key] = record;
  else delete records[key];
  return save({ ...state, records });
}

function completionButton(label, done, onClick) {
  const button = element('button', label, done ? 'action' : 'action primary');
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}

function renderExercises(card, title, exercises, done, label, toggle) {
  card.replaceChildren();
  card.classList.toggle('done', done);
  const heading = element('div', '', 'section-heading');
  heading.append(element('h2', title), element('span', done ? '✓ Urađeno' : 'Nije urađeno', 'status'));
  const list = element('ul', '', 'exercise-list');
  for (const exercise of exercises) {
    const item = element('li', '');
    item.append(element('strong', exercise.name));
    if (exercise.amount) item.append(element('span', exercise.amount, 'amount'));
    if (exercise.instructions) item.append(element('p', exercise.instructions, 'instructions'));
    list.append(item);
  }
  card.append(heading, list, completionButton(label, done, toggle));
}

function renderToday(focusCard) {
  $('today-date').textContent = dateFormat.format(today);
  const date = today;
  const record = recordFor(date);
  const group = exerciseConfig.workouts[record.workout ?? scheduled(date)];
  const workout = $('workout');
  if (group) {
    renderExercises(workout, group.name, group.exercises, Boolean(record.workout),
      record.workout ? 'Poništi trening' : 'Označi trening kao urađen', () => {
        if (updateRecord(date, { workout: record.workout ? null : scheduled(date) })) renderToday('workout');
      });
  } else {
    workout.classList.remove('done');
    workout.replaceChildren(element('h2', scheduled(date) === 'rest' ? 'Dan za odmor' : 'Trening nije zakazan'));
    if (scheduled(date) !== 'rest') {
      workout.append(element('p', 'Izaberi trening ili odmor za svaki dan u nedeljnom rasporedu.'));
      const openSchedule = completionButton('Podesi raspored', false, () => {
        $('schedule').open = true;
        $('schedule').querySelector('select').focus();
      });
      workout.append(openSchedule);
    }
  }

  renderExercises($('breaks'), 'Vežbe za pauze', exerciseConfig.breaks, record.breaks,
    record.breaks ? 'Poništi vežbe za pauze' : 'Označi pauze kao urađene', () => {
      if (updateRecord(date, { breaks: !record.breaks })) renderToday('breaks');
    });
  if (focusCard) ($(focusCard).querySelector('button') ?? $('schedule').querySelector('summary')).focus();
}

function groupSelect(entries, value) {
  const select = document.createElement('select');
  for (const [key, label] of entries) {
    const option = element('option', label);
    option.value = key;
    select.append(option);
  }
  select.value = value ?? '';
  return select;
}

for (const [index, day] of weekdays.entries()) {
  const label = element('label', day);
  const select = groupSelect([['', 'Bez rasporeda'], ...Object.entries(groups)], state.schedule[index]);
  label.append(select);
  $('schedule-days').append(label);
}

$('schedule-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const schedule = Array.from($('schedule-days').querySelectorAll('select'), (select) => select.value || null);
  if (save({ ...state, schedule })) {
    $('schedule').open = false;
    renderToday();
    $('schedule').querySelector('summary').focus();
    $('notice').textContent = 'Raspored je sačuvan.';
  }
});

function renderSelected(focusAction) {
  const date = selectedDate;
  const record = recordFor(date);
  const plan = scheduled(date);
  const card = $('selected');
  card.replaceChildren(element('h2', dateFormat.format(date)),
    element('p', 'Raspored: ' + (groups[plan] ?? 'Bez rasporeda')));
  const label = element('label', 'Trening');
  const choice = groupSelect([['', 'Izaberi trening'], ['day1', groups.day1], ['day2', groups.day2]],
    record.workout ?? (plan === 'rest' ? null : plan));
  choice.disabled = Boolean(record.workout);
  label.append(choice);

  const workoutButton = completionButton(record.workout ? 'Poništi trening' : 'Označi trening kao urađen',
    Boolean(record.workout), () => {
      if (updateRecord(date, { workout: record.workout ? null : choice.value })) renderHistory('workout');
    });
  workoutButton.id = 'edit-workout';
  workoutButton.disabled = !record.workout && !choice.value;
  choice.addEventListener('change', () => { workoutButton.disabled = !choice.value; });
  const breaksButton = completionButton(record.breaks ? '✓ Pauze urađene · poništi' : 'Označi pauze kao urađene',
    record.breaks, () => {
      if (updateRecord(date, { breaks: !record.breaks })) renderHistory('breaks');
    });
  breaksButton.id = 'edit-breaks';
  card.append(label, workoutButton, breaksButton);
  if (focusAction) {
    const action = $('edit-' + focusAction);
    (action.disabled ? choice : action).focus();
  }
}

function renderHistory(focusAction) {
  $('month').textContent = monthFormat.format(visibleMonth);
  const calendar = $('calendar');
  calendar.replaceChildren();
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const todayKey = localKey(today);
  const selectedKey = localKey(selectedDate);
  for (let i = 0; i < mondayIndex(visibleMonth); i++) calendar.append(element('span', ''));

  const dayCount = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= dayCount; day++) {
    const date = new Date(year, month, day);
    const key = localKey(date);
    const record = recordFor(date);
    const group = record.workout ?? scheduled(date);
    const button = element('button', day, 'day');
    button.dataset.date = key;
    if (group) button.dataset.group = group;
    button.append(element('small', (symbols[group] ?? '?') + (record.workout ? ' ✓' : '')));
    if (record.breaks) button.append(element('span', '●', 'break-mark'));
    button.classList.toggle('workout-done', Boolean(record.workout));
    if (key === todayKey) {
      button.classList.add('current');
      button.setAttribute('aria-current', 'date');
    }
    button.setAttribute('aria-pressed', key === selectedKey);
    button.setAttribute('aria-label', [
      dateFormat.format(date),
      groups[group] ?? 'Bez rasporeda',
      record.workout ? 'Trening urađen' : 'Trening nije urađen',
      record.breaks ? 'Pauze urađene' : 'Pauze nisu urađene',
    ].join(', '));
    button.disabled = key > todayKey;
    button.addEventListener('click', () => {
      selectedDate = date;
      renderHistory();
      calendar.querySelector('[data-date="' + key + '"]').focus();
    });
    calendar.append(button);
  }
  const selectedInMonth = selectedDate.getMonth() === month && selectedDate.getFullYear() === year;
  $('selected').hidden = !selectedInMonth;
  if (selectedInMonth) renderSelected(focusAction);
}

function changeMonth(offset) {
  visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1);
  renderHistory();
}

$('previous').addEventListener('click', () => changeMonth(-1));
$('next').addEventListener('click', () => changeMonth(1));

for (const button of document.querySelectorAll('nav button')) {
  button.addEventListener('click', () => {
    refreshDate();
    screen = button.dataset.screen;
    for (const item of document.querySelectorAll('nav button')) {
      if (item === button) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    }
    $('today').hidden = screen !== 'today';
    $('history').hidden = screen !== 'history';
    if (screen === 'today') renderToday();
    else renderHistory();
  });
}

function refreshDate() {
  const now = new Date();
  if (localKey(now) === localKey(today)) return;
  if (localKey(selectedDate) === localKey(today)) {
    selectedDate = now;
    if (visibleMonth.getFullYear() === today.getFullYear() && visibleMonth.getMonth() === today.getMonth()) {
      visibleMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    }
  }
  today = now;
  if (screen === 'today') renderToday();
  else renderHistory();
}

renderToday();
window.addEventListener('focus', refreshDate);
document.addEventListener('visibilitychange', refreshDate);
setInterval(refreshDate, 15000);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js').catch(() => {
    $('notice').textContent = 'Rad bez interneta trenutno nije dostupan.';
  });
}
