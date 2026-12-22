// Two ways to reward learning, side by side. levels: Novice, Advanced, Expert, each earned with a short check.
// skills: one badge per job, earned by learning it and then doing it in Everperform. No points, no ranking, private to the person.
const LN = ['Novice', 'Advanced', 'Expert'];
// Each level: guide, first and last chapter, and what the person can do once they have it.
const LV = {
  admin: [['admin/onboarding', 1, 10, 'Set up people, teams and access'], ['admin/onboarding', 11, 26, 'Run pulses and alerts, and act on the results'], ['admin/enablement', 1, 13, 'Run reviews that keep going on their own']],
  manager: [['manager/onboarding', 1, 4, 'Find your team\'s latest results'], ['manager/onboarding', 5, 13, 'Turn results into action with the right people'], ['manager/enablement', 1, 13, 'Run your own reviews and agree goals']],
  employee: [['employee/onboarding', 1, 6, 'Answer a pulse and read your digest'], ['employee/onboarding', 7, 9, 'Use your own results and your inbox'], ['employee/enablement', 1, 11, 'Get the most from your reviews and goals']] };
// Checks: [question, options, right answer, why, guide, chapter that explains it]. Answers come from the video scripts.
const CK = {
  admin: [[['What gives someone a dashboard and team reports?', ['Someone reports to them', 'They join a team', 'They have the guest role'], 0, 'A person becomes a manager as soon as someone reports to them.', 'admin/onboarding', 'People'],
      ['Someone who left has come back. What should you do?', ['Invite them again with a new email', 'Restore them from the deleted tab', 'Ask support to add them'], 1, 'Restoring brings back their teams and their place on your pulses.', 'admin/onboarding', 'People']],
    [['Which number tells you how far to trust the results?', ['The number of tickets', 'The number of teams', 'Participation'], 2, 'The more of your people who respond, the more you can trust everything else.', 'admin/onboarding', 'Your dashboard'],
      ['Where do you schedule pulses and smart alerts?', ['Automation', 'Reports', 'Register'], 0, 'Automation holds everything Everperform runs for you.', 'admin/onboarding', 'Automation']],
    [['A review is partially confidential. Who can read the employee\'s answers?', ['Only admins', 'The manager and admins', 'Nobody until both submit'], 1, 'The manager and admins can read them as they are saved. The employee never sees the manager\'s.', 'admin/enablement', 'Privacy, ratings and the overall score'],
      ['A manager wants to change feedback they have submitted. What has to be on?', ['Enable resubmission', 'Overall score', 'Weekly progress summary'], 0, 'With it on, admins and managers can reopen a response.', 'admin/enablement', 'Privacy, ratings and the overall score']]],
  manager: [[['You want your dashboard to cover the last six months. Where do you change that?', ['In your inbox', 'In dates, on the left', 'In settings'], 1, 'Dates sets the period. The default is the last three months.', 'manager/onboarding', 'Your dashboard'],
      ['A pulse has just closed. What tells you the results without signing in?', ['The pulse digest', 'The scorecard', 'The heatmap'], 0, 'Everperform emails you a digest when a pulse closes.', 'manager/onboarding', 'Pulses and your pulse digest']],
    [['What sits behind each name in who to talk to?', ['Their job title', 'A colleague\'s opinion', 'Their scores and comments'], 2, 'Elli lists people with the scores and comments behind each suggestion.', 'manager/onboarding', 'Who to talk to'],
      ['A recommendation needs doing. How do you keep track of it?', ['Select action, which creates a ticket', 'Reply to the digest', 'Export the report'], 0, 'Once it is a ticket, the dashboard shows ticket created.', 'manager/onboarding', 'Your dashboard']],
    [['You want to set up a review for one person. What do you choose under scope?', ['Direct reports', 'Individuals', 'Organisation'], 1, 'Direct reports reaches everyone who reports to you. Individuals lets you pick.', 'manager/enablement', 'Set up conversations for your team'],
      ['You select send now twice in the same period. What happens?', ['The first tickets are always deleted', 'Nothing', 'You choose what happens to the first tickets'], 2, 'You can delete them, archive them, or keep both.', 'manager/enablement', 'Set up conversations for your team']]],
  employee: [[['A pulse question doesn\'t apply to you. What do you do?', ['Guess', 'Tick not applicable', 'Close the pulse'], 1, 'Not applicable keeps your answers accurate.', 'employee/onboarding', 'Answering a pulse'],
      ['How is your team shown in your pulse digest?', ['As a group', 'Person by person', 'It isn\'t shown'], 0, 'It is shown as a group, and never linked to anyone\'s answers.', 'employee/onboarding', 'Your pulse digest']],
    [['You\'re not sure what a column in your results means. What is quickest?', ['Select the tooltip on its heading', 'Export it', 'Ask your manager'], 0, 'Every heading has a tooltip. You can also ask Coach.', 'employee/onboarding', 'Your own results'],
      ['Who can see a ticket you raise?', ['Everyone in your organisation', 'Only you', 'Your manager and your admins'], 2, 'Your manager and your organisation\'s admins can see it.', 'employee/onboarding', 'Raising something']],
    [['Can your manager read your answers before you submit?', ['Never', 'It depends on the privacy setting', 'Always'], 1, 'The note at the top of your review tells you who can read them.', 'employee/enablement', 'Who sees your answers'],
      ['You submitted a review and spotted a mistake. What now?', ['Ask your manager or an admin to reopen it', 'Edit it yourself', 'Start a new review'], 0, 'You can\'t edit after you submit, but they can reopen it.', 'employee/enablement', 'Score and submit']]] };
// Skills: name, guide, chapters to learn from, what to do in the product, button.
const SK = {
  admin: [['Add your people', 'admin/onboarding', [5, 6], 'Add a person and set who they report to', 'Open people'], ['Run a pulse', 'admin/onboarding', [12], 'Schedule your first pulse', 'Open automation'], ['Catch risks early', 'admin/onboarding', [14, 24], 'Turn on a smart alert', 'Open automation'],
    ['Read the big picture', 'admin/onboarding', [20], 'Open your latest pulse report', 'Open reports'], ['Set up reviews', 'admin/enablement', [3, 4, 5], 'Schedule a performance review', 'Open automation'], ['Keep reviews moving', 'admin/enablement', [10], 'Check the status of a review cycle', 'Open enablement']],
  manager: [['Read your results', 'manager/onboarding', [5, 7], 'Open your latest pulse report', 'Open reports'], ['Know who needs support', 'manager/onboarding', [6, 13], 'Look at your team\'s signals', 'Open signals'], ['Turn results into action', 'manager/onboarding', [10], 'Create a ticket from a recommendation', 'Open the report'],
    ['Prepare with Elli', 'manager/enablement', [3], 'Ask Elli about a conversation', 'Open inbox'], ['Agree goals', 'manager/enablement', [10, 11], 'Add one goal with a team member', 'Open goals'], ['Run your own reviews', 'manager/enablement', [12], 'Set up a conversation for your team', 'Open automation']],
  employee: [['Find your results', 'employee/onboarding', [7], 'Open your scorecard', 'Open reports'], ['Use your inbox', 'employee/onboarding', [8], 'Open a ticket and ask Elli a question', 'Open inbox'], ['Know who reads what', 'employee/enablement', [3], 'Find the privacy note on a review', 'Open inbox'],
    ['Answer a review well', 'employee/enablement', [4, 5], 'Write a draft answer', 'Open inbox'], ['Keep goals moving', 'employee/enablement', [8], 'Check in on one goal', 'Open goals'], ['Get help yourself', 'employee/enablement', [11], 'Ask Coach a question', 'Ask Coach']] };
const NEED = [1, 3, 6]; // skills for Novice, Advanced, Expert

let mode = store.get('mode', 'levels'), demo = store.get('demo', 'real');
const realSeen = seen; // demo states only change what is shown, never what is saved
seen = id => { const n = V[id].ch.length, k = own(role).indexOf(id); if (demo === 'real' || k < 0) return realSeen(id); return [...Array(demo === 'done' ? n : k ? Math.floor(n / 3) : n).keys()]; };
let preview = {}; // what you do while looking at a preview state, forgotten when you switch
const earned = k => demo === 'real' ? store.get(k, 0) : preview[k] || 0, earn = k => { if (demo === 'real') store.set(k, 1); else preview[k] = 1; };
const passed = i => demo === 'done' || (demo === 'half' && i < 2) || earned(`check.${role}.${i}`);
const did = i => demo === 'done' || (demo === 'half' && i < 3) || earned(`did.${role}.${i}`);
const learnt = i => { const s = SK[role][i], w = seen(s[1]); return demo === 'done' || (demo === 'half' && i < 4) || s[2].every(n => w.includes(n - 1)); };
const got = i => learnt(i) && did(i), skills = () => SK[role].filter((_, i) => got(i)).length;
const level = () => mode === 'levels' ? [0, 1, 2].reduce((a, i) => (passed(i) && a === i ? i + 1 : a), 0) : NEED.filter(n => skills() >= n).length;
const lvSeen = i => { const [id, a, b] = LV[role][i]; return seen(id).filter(n => n >= a - 1 && n < b).length; };
const secs = (id, a, b) => (V[id].ch[b] ? V[id].ch[b][1] : V[id].dur) - V[id].ch[a - 1][1];
// The Everperform ring, filled by how far the person has come.
let rid = 0;
const ring = (f, size = 48, on = true) => { const c = 2 * Math.PI * 18, g = 'rg' + (++rid); return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#AD3EF7"/><stop offset="1" stop-color="#1957CE"/></linearGradient></defs><circle cx="24" cy="24" r="18" fill="none" stroke="#dfe5f5" stroke-width="9"/>${f > 0 ? `<circle cx="24" cy="24" r="18" fill="none" stroke="${on ? `url(#${g})` : '#9aaeff'}" stroke-width="9" stroke-dasharray="${(c * Math.min(1, f)).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 24 24)"/>` : ''}</svg>`; };
const roleWord = () => ROLES[role].label.toLowerCase();

function rewardHome() { const L = level();
  const title = L ? `${LN[L - 1]} ${roleWord()}` : 'Your first level is close';
  if (mode === 'levels') { const next = L < 3 ? LV[role][L] : null;
    return `<section class="rw"><div class="rwh">${ring(L / 3, 64)}<div><h3>${title}</h3><p>${next ? `Next is ${LN[L]}: ${next[3]}.` : 'You know your way around all of it. Coach is there for anything new.'}</p></div></div><ol class="lv">${LV[role].map(([id, a, b, can], i) => { const s = lvSeen(i), n = b - a + 1, ok = i < L, cur = i === L;
      return `<li class="${ok ? 'ok' : cur ? 'cur' : ''}">${ring((i + 1) / 3, 40, ok)}<div><b>${LN[i]}</b><p>${can}</p><p class="meta">${ok ? 'Earned' : `${s} of ${n} chapters watched, ${mins(secs(id, a, b))} in all`}</p>${ok ? '' : cur ? `<div class="acts2">${s < n ? `<button class="btn" data-go="${href(id, a + [...Array(n).keys()].findIndex(k => !seen(id).includes(a - 1 + k)))}">${s ? 'Carry on' : 'Start'}</button>` : ''}<button class="btn ${s < n ? '' : 'p'}" data-check="${i}">${s < n ? 'I know this, check me' : 'Take the check'}</button></div>` : ''}</div></li>`; }).join('')}</ol></section>`; }
  const k = skills(), need = NEED[L];
  return `<section class="rw"><div class="rwh">${ring(k / 6, 64)}<div><h3>${title}</h3><p>${k} of 6 skills. ${L < 3 ? `${need - k} more ${need - k === 1 ? 'skill makes' : 'skills make'} you ${LN[L] === 'Novice' ? 'a' : 'an'} ${LN[L]} ${roleWord()}.` : 'You can do all of it on your own.'}</p></div></div><ul class="sk">${SK[role].map(([t, id, chs, todo, b], i) => { const l = learnt(i), d = did(i), ok = l && d; const nx = chs.find(n => !seen(id).includes(n - 1)) || chs[0];
    return `<li class="${ok ? 'ok' : ''}">${ring((l + d) / 2 || 0, 40, ok)}<div><b>${t}</b><button class="step ${l ? 'did' : ''}" data-go="${href(id, nx)}"><i>${l ? icon('check') : ''}</i><span>Learn it. ${mins(Math.max(60, chs.reduce((a, n) => a + secs(id, n, n), 0)))}</span></button><button class="step ${d ? 'did' : ''}" data-do="${i}"><i>${d ? icon('check') : ''}</i><span>Do it. ${todo}</span></button></div></li>`; }).join('')}</ul></section>`; }

function rewardWatch(id, ch) { if (!own(role).includes(id)) return '';
  if (mode === 'levels') { const i = LV[role].findIndex(([x, a, b]) => x === id && ch >= a && ch <= b); if (i < 0) return ''; const [, a, b, can] = LV[role][i], s = lvSeen(i), n = b - a + 1;
    return `<div class="rwb">${ring(i < level() ? 1 : s / n, 40, i < level())}<div><b>${i < level() ? `${LN[i]} earned` : `Counts towards ${LN[i]}`}</b><p>${i < level() ? can : `${s} of ${n} chapters watched. ${can}.`}</p></div>${i === level() ? `<button class="btn ${s === n ? 'p' : ''}" data-check="${i}">Take the check</button>` : ''}</div>`; }
  const i = SK[role].findIndex(s => s[1] === id && s[2].includes(ch)); if (i < 0) return ''; const s = SK[role][i], ok = got(i);
  return `<div class="rwb">${ring((learnt(i) + did(i)) / 2 || 0, 40, ok)}<div><b>${ok ? 'Skill earned' : 'Part of a skill'}: ${s[0]}</b><p>${did(i) ? 'You have done this in Everperform.' : `Now do it for real. ${s[3]}.`}</p></div>${did(i) ? '' : `<button class="btn p" data-do="${i}">${s[4]}</button>`}</div>`; }

const box = $('#rwd'), body = $('#rwdb');
function celebrate(big, can, next) { body.innerHTML = `<div class="cel">${ring(level() / 3, 120)}<h2>${big}</h2><p>${can}</p><div class="acts" style="justify-content:center"><button class="btn p" data-x3>${next}</button></div></div>`; if (!box.open) box.showModal();
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) body.querySelector('.ring').animate([{ transform: 'scale(.6) rotate(-120deg)', opacity: 0 }, { transform: 'scale(1.06) rotate(6deg)', opacity: 1, offset: .75 }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
function check(i, q = 0) { const [t, opts, right, why, id, ct] = CK[role][i][q], c = chIndex(id, ct);
  body.innerHTML = `<p class="meta">${LN[i]} check, question ${q + 1} of ${CK[role][i].length}</p><h2>${esc(t)}</h2><div class="opts">${opts.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`; if (!box.open) box.showModal();
  body.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => { const ok = +b.dataset.k === right; b.classList.add(ok ? 'y' : 'n'); const fb = $('#fb');
    if (!ok) { b.disabled = true; fb.innerHTML = `<p>Not quite. Have another go, or watch the part that explains it.</p><button class="btn" data-go="${href(id, c + 1)}">Watch from ${mmss(V[id].ch[c][1])}</button>`; return; }
    body.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; }); const last = q + 1 === CK[role][i].length; fb.innerHTML = `<p>That's right. ${esc(why)}</p><button class="btn p" id="nx">${last ? 'Finish' : 'Next question'}</button>`; $('#nx').focus();
    $('#nx').onclick = () => { if (!last) return check(i, q + 1); earn(`check.${role}.${i}`); route(); celebrate(`${LN[i]} ${roleWord()}`, `You can now: ${LV[role][i][3]}.`, i < 2 ? `Next: ${LN[i + 1]}` : 'Done'); }; }; }); }
function doIt(i) { const s = SK[role][i], before = level(); if (did(i)) return;
  body.innerHTML = `<p class="meta">Do it in Everperform</p><h2>${s[3]}</h2><p style="color:var(--sub);margin-top:8px">In the real product this button opens the right page, and the step is ticked once Everperform sees you do it. In this prototype you can tick it yourself.</p><div class="acts"><button class="btn p" id="tick">Tick it for me</button><button class="btn" data-x3>Not now</button></div>`; box.showModal();
  $('#tick').onclick = () => { earn(`did.${role}.${i}`); route(); const L = level(); if (!got(i)) { box.close(); return; } celebrate(L > before ? `${LN[L - 1]} ${roleWord()}` : s[0], L > before ? `${skills()} skills earned. You did this one for real.` : 'Skill earned. You learned it, then did it for real.', 'Carry on'); }; }
function rewardBar() { const b = (k, v, t, cur) => `<button data-${k}="${v}" aria-pressed="${v === cur}">${t}</button>`;
  $('#modes').innerHTML = b('mode', 'levels', 'A: Levels', mode) + b('mode', 'skills', 'B: Skills', mode); $('#demo').innerHTML = b('demo', 'real', 'My own', demo) + b('demo', 'half', 'Halfway', demo) + b('demo', 'done', 'Finished', demo); }
document.addEventListener('click', e => { const t = e.target.closest('[data-mode],[data-demo],[data-check],[data-do],[data-x3]'); if (!t) return; const d = t.dataset;
  if (d.mode) { mode = d.mode; store.set('mode', mode); route(); } else if (d.demo) { demo = d.demo; preview = {}; store.set('demo', demo); route(); } else if (d.check) check(+d.check); else if (d.do) doIt(+d.do); else box.close(); });
