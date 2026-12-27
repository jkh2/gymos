'use strict';
// Reusable templates. Only the public fields below go into a link or QR code.
// The cursor is the number of exercises logged on this device for this run.
function createRoutines({ G, $, DB, esc, show, save, toast, confirmBox, openSetup, openQR }) {
  const body = $('routine-body');
  const actions = $('routine-actions');
  const list = DB.routines || (DB.routines = []);
  const limits = { sets: [1, 10], reps: [1, 50], rest: [15, 600] };
  const maxSteps = 16;
  let active = null;

  function encode(plan) {
    const publicPlan = [plan.name, plan.by, ...plan.steps.map(s => [s.ex, s.sets, s.reps, s.rest])];
    const bytes = new TextEncoder().encode(JSON.stringify(publicPlan));
    return '#r1=' + btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decode(hash) {
    if (hash.length > 2048) throw Error('Long link');
    const binary = atob(hash.slice(4).replace(/-/g, '+').replace(/_/g, '/'));
    const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(binary, c => c.charCodeAt(0))));
    if (!Array.isArray(data) || data.length < 3 || data.length > maxSteps + 2) throw Error('Invalid plan');
    const [name, by, ...rows] = data;
    if ([name, by].some(t => typeof t !== 'string' || t.length > 40 || /[\x00-\x1f]/.test(t)) || !name.trim()) throw Error('Invalid name');
    const steps = rows.map(row => {
      if (!Array.isArray(row) || row.length !== 4 || typeof row[0] !== 'string' || !G.byId(row[0])) throw Error('Unknown lift');
      const step = { ex: row[0], sets: row[1], reps: row[2], rest: row[3] };
      for (const [key,[min,max]] of Object.entries(limits)) {
        if (!Number.isInteger(step[key]) || step[key] < min || step[key] > max) throw Error('Invalid target');
      }
      return step;
    });
    return { name, by, steps, done: [] };
  }

  function view(title, back, label, action) {
    show('routines');
    $('routine-heading').textContent = title;
    $('routine-back').onclick = back;
    body.scrollTop = 0;
    actions.innerHTML = '<button class="btn btn-chalk btn-wide" id="routine-primary"></button>';
    $('routine-primary').textContent = label;
    $('routine-primary').onclick = action;
  }
  function home() { show('home'); }
  function total(p, key) { return p.done.reduce((n, d) => n + d[key], 0); }
  function complete(p) { return p.done.length === p.steps.length; }
  function current(p) { return G.byId(p.steps[p.done.length].ex).name; }
  function description(p) {
    if (complete(p)) return 'Finished · ' + total(p,'sets') + ' sets · ' + total(p,'reps') + ' reps';
    return (p.done.length ? p.done.length + ' of ' + p.steps.length + ' logged' : p.steps.length + ' exercises') + ' · ' + current(p) + ' next';
  }
  function renderHome() {
    active = null;
    const p = list[0];
    $('focus-label').textContent = !p ? 'Training plan' : complete(p) ? 'Last routine' : p.done.length ? 'In progress' : 'My routine';
    $('focus-title').textContent = p ? p.name : 'Build a routine';
    $('focus-detail').textContent = p ? description(p) : 'Choose your exercises and work through them in order.';
    $('focus-go').textContent = !p ? 'Create routine' : complete(p) ? 'Review routine' : p.done.length ? 'Resume routine' : 'View routine';
    $('focus-go').onclick = () => !p ? edit(null, home) : detail(p);
    $('routines-btn').onclick = library;
  }
  function library() {
    view('My routines', home, 'Create routine', () => edit(null, library));
    body.innerHTML = list.length ? list.map((p,i) =>
      '<button class="routine-line" data-i="' + i + '"><span><b>' + esc(p.name) + '</b><small>' +
      esc(description(p)) + '</small></span><strong>›</strong></button>').join('') :
      '<div class="empty"><h3 class="h2">Plan your next workout</h3><p>Save exercises in order. A link or QR code lets someone else follow your routine with their own weights.</p></div>';
    body.querySelectorAll('button').forEach(b => b.onclick = () => detail(list[b.dataset.i]));
  }

  function edit(original, back) {
    const p = original ? JSON.parse(JSON.stringify(original)) : { name:'', by:'', steps:[], done:[] };
    view(original ? 'Edit routine' : 'New routine', back, 'Save routine', () => $('routine-form').requestSubmit());
    body.innerHTML = '<form id="routine-form">' +
      '<label class="field">Routine name<input required maxlength="40" id="routine-name" placeholder="Upper body" value="' + esc(p.name) + '"></label>' +
      '<label class="field">Gym or coach (optional)<input maxlength="40" id="routine-by" placeholder="Shown on shared plans" value="' + esc(p.by) + '"></label>' +
      '<p class="muted small">Choose sets, reps and rest in seconds. Each lifter sets their own weight.</p>' +
      '<div id="edit-steps"></div><select id="add-ex" aria-label="Add exercise"><option value="">+ Add exercise</option>' +
      G.EXERCISES.map(e => '<option value="' + e.id + '">' + esc(e.name) + '</option>').join('') + '</select></form>';
    function fields() {
      $('edit-steps').innerHTML = p.steps.map((step, i) => {
        const name = G.byId(step.ex).name;
        const tool = (action, icon, disabled) => '<button type="button" data-action="' + action + '" aria-label="' + action + ' ' + name + '"' + (disabled ? ' disabled' : '') + '>' + icon + '</button>';
        return '<div class="edit-step" data-i="' + i + '"><div class="station-tools"><b>' + (i+1) + '. ' + name + '</b><div>' +
          tool('Move up','↑', !i) + tool('Move down','↓', i === p.steps.length-1) + tool('Remove','×',false) + '</div></div><div class="numbers">' +
          Object.entries(limits).map(([k,[min,max]]) => '<label>' + (k === 'rest' ? 'Rest (s)' : k) + '<input required type="number" inputmode="numeric" data-k="' + k + '" min="' + min + '" max="' + max + '" value="' + step[k] + '"></label>').join('') + '</div></div>';
      }).join('');
      $('add-ex').disabled = p.steps.length >= maxSteps;
      $('routine-primary').disabled = !p.steps.length;
    }
    fields();
    $('edit-steps').oninput = e => {
      const el = e.target;
      p.steps[el.closest('.edit-step').dataset.i][el.dataset.k] = el.value === '' ? '' : el.valueAsNumber;
    };
    $('edit-steps').onclick = e => {
      const action = e.target.dataset.action;
      if (!action) return;
      const i = +e.target.closest('.edit-step').dataset.i;
      const [step] = p.steps.splice(i, 1);
      if (action !== 'Remove') p.steps.splice(i + (action === 'Move up' ? -1 : 1), 0, step);
      fields();
    };
    $('add-ex').onchange = e => {
      if (!e.target.value) return;
      p.steps.push({ ex:e.target.value, sets:3, reps:10, rest:90 });
      e.target.value = '';
      fields();
      body.scrollTop = body.scrollHeight;
    };
    $('routine-form').onsubmit = e => {
      e.preventDefault();
      p.name = $('routine-name').value.trim();
      p.by = $('routine-by').value.trim();
      if (!p.name) { $('routine-name').focus(); toast('Name this routine first.'); return; }
      if (!p.steps.length) return;
      function commit() {
        if (original) list.splice(list.indexOf(original), 1);
        p.done = [];
        list.unshift(p);
        save();
        detail(p);
      }
      if (p.done.length) confirmBox('Reset routine progress?', 'Editing starts a new run. Logged sets stay in history.', 'Save changes', commit);
      else commit();
    };
  }

  function start(p) {
    if (complete(p)) p.done = [];
    list.splice(list.indexOf(p), 1);
    list.unshift(p);
    save();
    const step = p.steps[p.done.length];
    openSetup(step.ex, { sets:step.sets, reps:step.reps, rest:step.rest }, p);
  }

  function detail(p, incoming = false) {
    const again = () => detail(p);
    const label = incoming ? 'Save to my routines' : complete(p) ? 'Start again' : 'Set up ' + current(p);
    view(incoming ? 'Shared routine' : 'Routine', incoming ? home : library, label, () => {
      if (!incoming) { start(p); return; }
      const match = list.find(item => encode(item) === encode(p));
      if (match) { detail(match); toast('Already in your routines.'); return; }
      list.unshift(p);
      DB.onboarded = true;
      save();
      again();
    });
    body.innerHTML = '<div class="eyebrow">' + (p.by ? esc(p.by) : 'Sentinel Spotter') + '</div><h3 class="plan-name">' + esc(p.name) +
      '</h3><p class="muted">' + esc(description(p)) + '</p>' +
      p.steps.map((step,i) => {
        const done = p.done[i], now = i === p.done.length;
        const desc = done ? done.sets + ' sets · ' + done.reps + ' reps logged' : step.sets + ' × ' + step.reps + ' reps · ' + step.rest + 's rest';
        return '<div class="station ' + (done ? 'done' : now ? 'now' : '') + '"><span class="index">' + (done ? '✓' : i+1) +
          '</span><div class="info"><b>' + G.byId(step.ex).name + '</b><small>' + desc + '</small></div></div>';
      }).join('');
    if (incoming) {
      body.innerHTML += '<p class="muted small" style="margin-top:16px">Preview only. The sender supplies the name and targets. Review each lift before starting. Your weights and results stay on this device.</p>';
      return;
    }
    body.innerHTML += '<div class="setup-actions"><button id="share-routine" class="btn btn-ghost">Share link or print QR</button>' +
      '<button id="edit-routine" class="btn btn-ghost">Edit routine</button><button id="delete-routine" class="btn btn-red">Delete routine</button></div>';
    $('share-routine').onclick = () => openQR(p, encode(p));
    $('edit-routine').onclick = () => edit(p, again);
    $('delete-routine').onclick = () => confirmBox('Delete routine?', 'Your workout history will stay on this device.', 'Delete', () => {
      list.splice(list.indexOf(p),1);
      save();
      library();
    });
  }

  return {
    renderHome,
    importLink(hash) {
      try { detail(decode(hash), true); }
      catch { home(); toast('Invalid routine link. Nothing was added.'); }
    },
    setup(p) {
      active = p;
      $('setup').querySelector('[data-go]').dataset.go = p ? 'routines' : 'home';
      if (p) $('setup-banner').innerHTML = '<div class="banner">' + esc(p.name) + ' · Exercise ' + (p.done.length+1) + ' of ' + p.steps.length + '</div>';
    },
    record(s) {
      if (!active) return;
      active.done.push({ sets:s.sets.length, reps:s.totalReps });
      s.routine = active.name;
    },
    summary() {
      if (!active) return '';
      const p = active;
      $('sum-done').insertAdjacentHTML('beforebegin', '<button class="btn btn-chalk btn-wide" id="routine-next"></button>');
      const next = $('routine-next');
      next.textContent = complete(p) ? 'Review finished routine' : 'Next · ' + current(p);
      next.onclick = () => complete(p) ? detail(p) : start(p);
      $('sum-done').textContent = 'Home';
      const message = complete(p) ? 'Routine finished. ' + total(p,'reps') + ' reps in total.' : 'Next up, ' + current(p) + '.';
      $('summary-body').insertAdjacentHTML('afterbegin','<div class="banner">' + esc(p.name) + ' · ' + p.done.length + '/' + p.steps.length + ' logged. ' + esc(message) + '</div>');
      return message;
    },
    clearProgress() { list.forEach(p => p.done = []); }
  };
}
