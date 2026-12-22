// Levels: Novice, Advanced, Expert. Watch the chapters, take a ten question quiz, and get all ten right to earn the level.
// Questions are in questions.js. Private to the person: no points, no ranking.
// Parked, to be reviewed: skills, one badge per job, earned by learning it and then doing it in Everperform. Open it from the notes.
const LN = ['Novice', 'Advanced', 'Expert'];
// Each level: guide, first and last chapter, and what the person can do once they have it.
const LV = {
  admin: [['admin/onboarding', 1, 10, 'Set up people, teams and access'], ['admin/onboarding', 11, 26, 'Run pulses and alerts, and act on the results'], ['admin/enablement', 1, 13, 'Run reviews that keep going on their own']],
  manager: [['manager/onboarding', 1, 4, 'Find your team\'s latest results'], ['manager/onboarding', 5, 13, 'Turn results into action with the right people'], ['manager/enablement', 1, 13, 'Run your own reviews and agree goals']],
  employee: [['employee/onboarding', 1, 6, 'Answer a pulse and read your digest'], ['employee/onboarding', 7, 9, 'Use your own results and your inbox'], ['employee/enablement', 1, 11, 'Get the most from your reviews and goals']] };
// Skills: name, guide, chapters to learn from, what to do in the product, button.
const SK = {
  admin: [['Add your people', 'admin/onboarding', [5, 6], 'Add a person and set who they report to', 'Open people'], ['Run a pulse', 'admin/onboarding', [12], 'Schedule your first pulse', 'Open automation'], ['Catch risks early', 'admin/onboarding', [14, 24], 'Turn on a smart alert', 'Open automation'],
    ['Read the big picture', 'admin/onboarding', [20], 'Open your latest pulse report', 'Open reports'], ['Set up reviews', 'admin/enablement', [3, 4, 5], 'Schedule a performance review', 'Open automation'], ['Keep reviews moving', 'admin/enablement', [10], 'Check the status of a review cycle', 'Open enablement']],
  manager: [['Read your results', 'manager/onboarding', [5, 7], 'Open your latest pulse report', 'Open reports'], ['Know who needs support', 'manager/onboarding', [6, 13], 'Look at your team\'s signals', 'Open signals'], ['Turn results into action', 'manager/onboarding', [10], 'Create a ticket from a recommendation', 'Open the report'],
    ['Prepare with Elli', 'manager/enablement', [3], 'Ask Elli about a conversation', 'Open inbox'], ['Agree goals', 'manager/enablement', [10, 11], 'Add one goal with a team member', 'Open goals'], ['Run your own reviews', 'manager/enablement', [12], 'Set up a conversation for your team', 'Open automation']],
  employee: [['Find your results', 'employee/onboarding', [7], 'Open your scorecard', 'Open reports'], ['Use your inbox', 'employee/onboarding', [8], 'Open a ticket and ask Elli a question', 'Open inbox'], ['Know who reads what', 'employee/enablement', [3], 'Find the privacy note on a review', 'Open inbox'],
    ['Answer a review well', 'employee/enablement', [4, 5], 'Write a draft answer', 'Open inbox'], ['Keep goals moving', 'employee/enablement', [8], 'Check in on one goal', 'Open goals'], ['Get help yourself', 'employee/enablement', [11], 'Ask Coach a question', 'Ask Coach']] };
const NEED = [1, 3, 6]; // skills for Novice, Advanced, Expert

let mode = 'levels', demo = store.get('demo', 'real');
const realSeen = seen; // demo states only change what is shown, never what is saved
seen = id => { const n = V[id].ch.length, k = own(role).indexOf(id); if (demo === 'real' || k < 0) return realSeen(id); return [...Array(demo === 'done' ? n : k ? Math.floor(n / 3) : n).keys()]; };
let preview = {}; // what you do while looking at a preview state, forgotten when you switch
const earned = k => demo === 'real' ? store.get(k, 0) : preview[k] || 0, earn = k => { if (demo === 'real') store.set(k, 1); else preview[k] = 1; };
// Quiz progress: one entry per question, 1 right, 2 missed. Closing the quiz keeps it.
const quiz = i => { const k = `quiz.${role}.${i}`; return (demo === 'real' ? store.get(k, null) : preview[k]) || Array(10).fill(0); };
const saveQuiz = (i, a) => { const k = `quiz.${role}.${i}`; if (demo === 'real') store.set(k, a); else preview[k] = a; };
const right = i => quiz(i).filter(x => x === 1).length;
const quizBtn = i => quiz(i).some(Boolean) ? 'Carry on with the quiz' : 'Take the quiz';
const passed = i => demo === 'done' || (demo === 'half' && i < 2) || earned(`pass.${role}.${i}`);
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
      return `<li class="${ok ? 'ok' : cur ? 'cur' : ''}">${ring((i + 1) / 3, 40, ok)}<div><b>${LN[i]}</b><p>${can}</p><p class="meta">${ok ? 'Earned, 10 out of 10' : `${s} of ${n} chapters watched, ${mins(secs(id, a, b))} in all${quiz(i).some(Boolean) ? `<br>Quiz: ${right(i)} of 10 right` : ''}`}</p>${ok ? '' : cur ? `<div class="acts2">${s < n ? `<button class="btn" data-go="${href(id, a + [...Array(n).keys()].findIndex(k => !seen(id).includes(a - 1 + k)))}">${s ? 'Carry on' : 'Start'}</button>` : ''}<button class="btn ${s < n ? '' : 'p'}" data-check="${i}">${quizBtn(i)}</button></div>` : ''}</div></li>`; }).join('')}</ol></section>`; }
  const k = skills(), need = NEED[L];
  return `<section class="rw"><div class="rwh">${ring(k / 6, 64)}<div><h3>${title}</h3><p>${k} of 6 skills. ${L < 3 ? `${need - k} more ${need - k === 1 ? 'skill makes' : 'skills make'} you ${LN[L] === 'Novice' ? 'a' : 'an'} ${LN[L]} ${roleWord()}.` : 'You can do all of it on your own.'}</p></div></div><ul class="sk">${SK[role].map(([t, id, chs, todo, b], i) => { const l = learnt(i), d = did(i), ok = l && d; const nx = chs.find(n => !seen(id).includes(n - 1)) || chs[0];
    return `<li class="${ok ? 'ok' : ''}">${ring((l + d) / 2 || 0, 40, ok)}<div><b>${t}</b><button class="step ${l ? 'did' : ''}" data-go="${href(id, nx)}"><i>${l ? icon('check') : ''}</i><span>Learn it. ${mins(Math.max(60, chs.reduce((a, n) => a + secs(id, n, n), 0)))}</span></button><button class="step ${d ? 'did' : ''}" data-do="${i}"><i>${d ? icon('check') : ''}</i><span>Do it. ${todo}</span></button></div></li>`; }).join('')}</ul></section>`; }

function rewardWatch(id, ch) { if (!own(role).includes(id)) return '';
  if (mode === 'levels') { const i = LV[role].findIndex(([x, a, b]) => x === id && ch >= a && ch <= b); if (i < 0) return ''; const [, a, b, can] = LV[role][i], s = lvSeen(i), n = b - a + 1;
    return `<div class="rwb">${ring(i < level() ? 1 : s / n, 40, i < level())}<div><b>${i < level() ? `${LN[i]} earned` : `Counts towards ${LN[i]}`}</b><p>${i < level() ? can : `${s} of ${n} chapters watched. ${quiz(i).some(Boolean) ? `Quiz: ${right(i)} of 10 right.` : `${can}.`}`}</p></div>${i === level() ? `<button class="btn ${s === n ? 'p' : ''}" data-check="${i}">${quizBtn(i)}</button>` : ''}</div>`; }
  const i = SK[role].findIndex(s => s[1] === id && s[2].includes(ch)); if (i < 0) return ''; const s = SK[role][i], ok = got(i);
  return `<div class="rwb">${ring((learnt(i) + did(i)) / 2 || 0, 40, ok)}<div><b>${ok ? 'Skill earned' : 'Part of a skill'}: ${s[0]}</b><p>${did(i) ? 'You have done this in Everperform.' : `Now do it for real. ${s[3]}.`}</p></div>${did(i) ? '' : `<button class="btn p" data-do="${i}">${s[4]}</button>`}</div>`; }

const box = $('#rwd'), body = $('#rwdb');
function celebrate(big, can, next, btns) { body.innerHTML = `<div class="cel">${ring(level() / 3, 120)}<h2>${big}</h2><p>${can}</p><div class="acts" style="justify-content:center">${btns || `<button class="btn p" data-x3>${next}</button>`}</div></div>`; if (btns) body.insertAdjacentHTML('afterbegin', `<div class="qh"><b></b>${X}</div>`); show();
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) body.querySelector('.ring').animate([{ transform: 'scale(.6) rotate(-120deg)', opacity: 0 }, { transform: 'scale(1.06) rotate(6deg)', opacity: 1, offset: .75 }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
const X = '<button class="qx" data-x3 aria-label="Close the quiz">' + icon('x') + '</button>';
const top3 = (i, a, now) => `<div class="qh"><b>${LN[i]} quiz</b>${X}</div><div class="segs" role="img" aria-label="${a.filter(x => x === 1).length} of 10 right">${a.map((x, k) => `<i class="${x === 1 ? 'g' : x === 2 ? 'ms' : ''}${k === now ? ' c' : ''}"></i>`).join('')}</div>`;
const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const moving = () => !matchMedia('(prefers-reduced-motion:reduce)').matches;
const seeBtn = (i, k, t) => { const id = LV[role][i][0], n = CK[role][i][k][3]; return `<button class="btn" data-go="${href(id, n)}">${t} ${mmss(V[id].ch[n - 1][1])}</button>`; };
const show = () => { if (vid) vid.pause(); if (!box.open) box.showModal(); const h = body.querySelector('h2'); h.tabIndex = -1; h.focus(); };
// Each question gets one answer. Missed ones come back at the end, until all ten are right.
function check(i) { const a = quiz(i), open = [...a.keys()].filter(k => !a[k]); if (open.length) ask1(i, open, 0); else score(i); }
function ask1(i, list, p) { const a = quiz(i), k = list[p], [t, opts, why] = CK[role][i][k], again = a[k] === 2;
  body.innerHTML = `${top3(i, a, k)}<p class="meta">${again ? `Another go, ${p + 1} of ${list.length}` : `Question ${k + 1} of 10`}</p><h2>${esc(t)}</h2><div class="opts">${mix(opts).map(o => `<button data-ok="${o === opts[0] ? 1 : 0}">${esc(o)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`; show();
  const all = body.querySelectorAll('.opts button'); all.forEach(b => { b.onclick = () => { const ok = b.dataset.ok === '1'; a[k] = ok ? 1 : 2; saveQuiz(i, a); const n = right(i), last = p + 1 === list.length;
    all.forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('y'); }); if (!ok) b.classList.add('n');
    const seg = body.querySelectorAll('.segs i')[k]; seg.className = ok ? 'g' : 'ms'; if (ok && moving()) seg.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(2.4)' }, { transform: 'scaleY(1)' }], { duration: 420, easing: 'ease-out' });
    $('#fb').innerHTML = `<p><b>${ok ? (n === 5 && !again ? 'That\'s right. Halfway to 10.' : ['That\'s right.', 'Spot on.', 'Correct.'][k % 3]) : 'Not quite.'}</b> ${esc(why)}${ok ? '' : ' You can try this one again at the end.'}</p><div class="acts"><button class="btn p" id="nx">${last ? 'See your score' : 'Next question'}</button>${ok ? '' : seeBtn(i, k, 'Watch from')}</div>`; $('#nx').focus();
    $('#nx').onclick = () => last ? score(i) : ask1(i, list, p + 1); }; }); }
function score(i) { const a = quiz(i), n = right(i), miss = [...a.keys()].filter(k => a[k] === 2);
  if (n === 10) { earn(`pass.${role}.${i}`); refresh(); const nx = LV[role][i + 1]; celebrate('10 out of 10', `You are now ${/^[AE]/.test(LN[i]) ? 'an' : 'a'} <b>${LN[i]} ${roleWord()}</b>.`, '', nx ? `<button class="btn p" data-go="${href(nx[0], nx[1])}">Start ${LN[i + 1]}</button><button class="btn" data-x3>Close</button>` : '<button class="btn p" data-x3>Done</button>'); confetti(); return; }
  body.innerHTML = `${top3(i, a, -1)}<div class="cel">${ring(n / 10, 96)}<h2>${n} out of 10</h2><p>${miss.length === 1 ? 'One to go.' : `${miss.length} to go.`} Get all 10 to reach ${LN[i]}.</p></div><ul class="miss">${miss.map(k => `<li><span>${esc(CK[role][i][k][0])}</span>${seeBtn(i, k, 'Watch')}</li>`).join('')}</ul><div class="acts" style="justify-content:center"><button class="btn p" id="again">${miss.length === 1 ? 'Try it again' : `Try those ${miss.length} again`}</button><button class="btn" data-x3>Later</button></div>`; show();
  $('#again').onclick = () => ask1(i, miss, 0); }
function confetti() { if (!moving()) return; const c = document.createElement('div'); c.className = 'conf'; c.setAttribute('aria-hidden', 'true'); body.append(c);
  for (let n = 0; n < 46; n++) { const e = document.createElement('i'), x = (Math.random() - .5) * 460, y = -60 - Math.random() * 150; e.style.background = ['#3831FA', '#AD3EF7', '#1957CE', '#9aaeff', '#dcfce7'][n % 5]; c.append(e);
    e.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${x * .8}px,${y}px) rotate(${x}deg)`, opacity: 1, offset: .35 }, { transform: `translate(${x}px,${y + 330}px) rotate(${x * 3}deg)`, opacity: 0 }], { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' }); }
  setTimeout(() => c.remove(), 2200); }
// Redraws what shows progress, without restarting a video that is open.
function refresh() { const [a, b, n] = location.hash.slice(2).split('/'), slot = $('#rwslot'); if (slot && V[`${a}/${b}`]) { slot.innerHTML = rewardWatch(`${a}/${b}`, +n || 1); nav(); } else { const y = main.scrollTop; route(); main.scrollTop = y; } }
box.addEventListener('close', refresh); box.addEventListener('click', e => { if (e.target === box) box.close(); });
function doIt(i) { const s = SK[role][i], before = level(); if (did(i)) return;
  body.innerHTML = `<p class="meta">Do it in Everperform</p><h2>${s[3]}</h2><p style="color:var(--sub);margin-top:8px">In the real product this button opens the right page, and the step is ticked once Everperform sees you do it. In this prototype you can tick it yourself.</p><div class="acts"><button class="btn p" id="tick">Tick it for me</button><button class="btn" data-x3>Not now</button></div>`; box.showModal();
  $('#tick').onclick = () => { earn(`did.${role}.${i}`); route(); const L = level(); if (!got(i)) { box.close(); return; } celebrate(L > before ? `${LN[L - 1]} ${roleWord()}` : s[0], L > before ? `${skills()} skills earned. You did this one for real.` : 'Skill earned. You learned it, then did it for real.', 'Carry on'); }; }
function rewardBar() { const b = (k, v, t, cur) => `<button data-${k}="${v}" aria-pressed="${v === cur}">${t}</button>`;
  $('#modes').innerHTML = mode === 'skills' ? '<span class="t">Previewing skills, to be reviewed</span> <button class="link" data-mode="levels">Back to levels</button>' : ''; $('#demo').innerHTML = b('demo', 'real', 'My own', demo) + b('demo', 'half', 'Halfway', demo) + b('demo', 'done', 'Finished', demo); }
document.addEventListener('click', e => { const t = e.target.closest('[data-mode],[data-demo],[data-check],[data-do],[data-x3]'); if (!t) return; const d = t.dataset;
  if (d.mode) { mode = d.mode; const o = t.closest('dialog'); if (o) o.close(); go('#/'); route(); } else if (d.demo) { demo = d.demo; preview = {}; store.set('demo', demo); route(); } else if (d.check) check(+d.check); else if (d.do) doIt(+d.do); else box.close(); });
