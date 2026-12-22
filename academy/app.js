// Everperform Academy prototype. V (videos and chapters) comes from data.js, which is generated from the final video files.
const $ = s => document.querySelector(s), main = $('#main');
const I = {
  dash: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', inbox: 'M4 5h16v14H4zM4 14h5l1.5 2.5h3L15 14h5', bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4', chart: 'M5 20v-7M12 20V5M19 20v-10', plus: 'M12 5v14M5 12h14',
  cap: 'M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.5V16c1.6 1.4 3.4 2 5.5 2s3.9-.6 5.5-2v-4.5M21.5 9.5V15', gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c1.2-3.3 4-5 7.5-5s6.3 1.7 7.5 5',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5 21 21', x: 'M6 6l12 12M18 6 6 18', left: 'M14 6l-6 6 6 6', link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', next: 'M9 6l6 6-6 6', check: 'M5 12.5l4.5 4.5L19 7.5' };
const icon = (n, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, mins = s => `${Math.round(s / 60)} min`;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('academy.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('academy.' + k, JSON.stringify(v)); } catch {} } };

const ROLES = {
  admin: { label: 'Admin', title: 'Set Everperform up and keep it running', intro: 'Two guides for admins, in short chapters. Watch them in order, or jump to the part you need.', also: ['manager', 'employee'], alsoTitle: 'What your people see', alsoText: 'Guides you can share with managers and employees.' },
  manager: { label: 'Manager', title: 'Understand your team and act on it', intro: 'Two guides for managers, in short chapters. Watch them in order, or jump to the part you need.', also: ['employee'], alsoTitle: 'What your team sees', alsoText: 'The employee guides, so you can help when someone asks.' },
  employee: { label: 'Employee', title: 'Get the most from Everperform', intro: 'Two guides for you, in short chapters. Watch them in order, or jump to the part you need.', also: [] } };
const KIND = { onboarding: 'Onboarding', enablement: 'Enablement' };
const TEXT = {
  'admin/onboarding': ['Set up and run Everperform', 'People and teams, pulses, alerts, reports and the risk register, from first sign-in to daily use.'],
  'admin/enablement': ['Set up reviews and conversations', 'Performance reviews, development reviews and manager conversations that run on their own.'],
  'manager/onboarding': ['Read your results and follow up', 'Your dashboard, pulse digest, reports and signals, and how to turn them into action.'],
  'manager/enablement': ['Better conversations with your people', 'Prepare with Elli, give clear feedback, agree goals, and set up conversations for your team.'],
  'employee/onboarding': ['Find your way around', 'Pulses, your reports, your inbox, and where to get help.'],
  'employee/enablement': ['Your reviews and goals', 'Answer a review, know who can read it, and keep your goals moving.'] };
// Questions people ask. Each one points at a real chapter, found by its title.
const ASK = {
  admin: [['How do I add a new person?', 'admin/onboarding', 'People', 'Go to settings, then people, and select the add person icon at the top right. Set who they report to, because that decides who sees their results.'],
    ['Who can read the answers in a review?', 'admin/enablement', 'Privacy, ratings and the overall score', 'It depends on the privacy setting. Partially confidential is the default: The manager and admins can read the employee\'s answers, and the employee never sees the manager\'s.'],
    ['How do I schedule a pulse?', 'admin/onboarding', 'Schedule a pulse', 'Pulses are set up in automation. Choose who gets it, how often it runs and when it opens.'],
    ['How do I see who has finished their review?', 'admin/enablement', 'Follow progress', 'Open the schedule and select status. It shows who is waiting, completed and overdue.']],
  manager: [['Can I set up a review for my own team?', 'manager/enablement', 'Set up conversations for your team', 'Yes. Go to automation, and on the enablement card, select schedule. You can include all your direct reports, or pick individuals.'],
    ['Who should I check in with first?', 'manager/onboarding', 'Who to talk to', 'Open the latest pulse report and go to who to talk to. It lists the people Elli suggests, with the scores and comments behind each one.'],
    ['What does my dashboard show?', 'manager/onboarding', 'Your dashboard', 'Your team\'s latest results, the people who may need a check-in, and the actions to work through first.'],
    ['How do I prepare for a review?', 'manager/enablement', 'Prepare with Elli', 'Open the conversation in your inbox. Elli summarises the person\'s results and gives you talking points.']],
  employee: [['Can my manager read my answers before I submit?', 'employee/enablement', 'Who sees your answers', 'It depends on the privacy setting your organisation chose. A note at the top of your review tells you who can read your saved answers.'],
    ['How do I answer a performance review?', 'employee/enablement', 'Answer a performance review', 'Open the ticket in your inbox and select open the review. Your answers save as you type, and you submit when you are ready.'],
    ['How do I add a goal?', 'employee/enablement', 'Your goals', 'Open the goals section on your conversation and select add goal. Write what you are aiming for, and check in as you go.'],
    ['Where do I find my own results?', 'employee/onboarding', 'Your own results', 'Your reports are in the menu on the left. The guide walks you through them.']] };

let role = store.get('role', 'manager'), q = '', vid = null, coachLog = [];
if (!ROLES[role]) role = 'manager';
const own = r => [`${r}/onboarding`, `${r}/enablement`], visible = () => [...own(role), ...ROLES[role].also.flatMap(own)];
let seen = id => store.get('seen.' + id, []); const pct = id => Math.round(100 * seen(id).length / V[id].ch.length);
const chIndex = (id, title) => Math.max(0, V[id].ch.findIndex(c => c[0] === title));
const who = id => ROLES[id.split('/')[0]].label, name = id => TEXT[id][0];
const go = h => { if (location.hash === h) route(); else location.hash = h; };
const href = (id, n) => `#/${id}${n ? '/' + n : ''}`;

function row(id, i, extra = '') { const c = V[id].ch[i];
  return `<button class="row" data-go="${href(id, i + 1)}"><span class="x"><b>${esc(c[0])}</b><span>${extra || `${who(id)} ${KIND[id.split('/')[1]].toLowerCase()}, chapter ${i + 1}`}</span></span>${c[2] ? '<span class="new">Updated</span>' : ''}<span class="time">${mmss(c[1])}</span></button>`; }
function results() { const w = q.toLowerCase().split(/\s+/).filter(Boolean), out = [];
  for (const id of visible()) V[id].ch.forEach((c, i) => { const hay = `${c[0]} ${c[3] || ''} ${KIND[id.split('/')[1]]}`.toLowerCase(); if (w.every(x => hay.includes(x))) out.push(row(id, i)); });
  return out; }
function guide(id) { const v = V[id], p = pct(id), pos = store.get('pos.' + id, 0), n = seen(id).length;
  const cur = pos > 5 ? v.ch.reduce((a, c, i) => (c[1] <= pos ? i : a), 0) : 0;
  return `<article class="guide"><button class="poster" data-go="${href(id, pos > 5 ? 'resume' : 1)}" aria-label="${pos > 5 ? 'Carry on with' : 'Start'} ${esc(name(id))}"><img src="media/${v.file}.jpg" alt=""><span class="play">${play}${pos > 5 ? `Carry on at chapter ${cur + 1}` : 'Start'}</span></button>
  <div class="b"><h3>${esc(name(id))}</h3><p>${esc(TEXT[id][1])}</p><p class="meta">${mins(v.dur)}, ${v.ch.length} chapters${n ? `. ${n} watched` : ''}</p><div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="Watched"><i style="width:${p}%"></i></div></div></article>`; }
function home() { const R = ROLES[role], ids = own(role);
  const fresh = ids.flatMap(id => V[id].ch.map((c, i) => c[2] ? row(id, i) : '')).join('');
  main.innerHTML = `<div class="wrap"><div class="head"><div><h2>${R.title}</h2><p>${R.intro}</p></div><label class="find">${icon('search')}<input id="q" type="search" placeholder="Find a topic, like heatmap" aria-label="Find a topic" value="${esc(q)}"></label></div>
  <div id="res"></div><div id="rest">${rewardHome()}<div class="path">${ids.map(guide).join('')}</div>
  <div class="two"><section class="sec"><h3>Questions people ask</h3><p>Go straight to the part that answers it.</p><div class="rows">${ASK[role].map(([t, id, c]) => { const i = c ? chIndex(id, c) : 0; return `<button class="row" data-go="${href(id, i + 1)}"><span class="x"><b>${esc(t)}</b></span><span class="time">${mmss(V[id].ch[i][1])}</span></button>`; }).join('')}</div></section>
  ${fresh ? `<section class="sec"><h3>Recently updated</h3><p>Chapters updated for release 3.8.5.</p><div class="rows">${fresh}</div></section>` : ''}</div>
  ${R.also.length ? `<section class="sec"><h3>${R.alsoTitle}</h3><p>${R.alsoText}</p><div class="rows">${R.also.flatMap(own).map(id => `<button class="row" data-go="${href(id, 1)}"><span class="x"><b>${esc(name(id))}</b><span>${who(id)} ${KIND[id.split('/')[1]].toLowerCase()}</span></span><span class="meta">${mins(V[id].dur)}</span></button>`).join('')}</div></section>` : ''}</div></div>`;
  const show = () => { const on = q.trim().length > 1; $('#rest').hidden = on; const r = on ? results() : []; $('#res').innerHTML = !on ? '' : r.length ? `<div class="rows">${r.join('')}</div>` : `<p class="none">No chapter matches that. Try a shorter word, or ask Coach at the bottom right.</p>`; };
  $('#q').oninput = e => { q = e.target.value; show(); }; show(); }
function watch(id, n) { const v = V[id]; const resume = n === 'resume', i0 = resume ? 0 : Math.min(v.ch.length, Math.max(1, +n || 1)) - 1;
  const t0 = resume ? store.get('pos.' + id, 0) : v.ch[i0][1]; const pair = own(id.split('/')[0]), nextId = pair[0] === id ? pair[1] : null;
  main.innerHTML = `<div class="wrap wide"><button class="back" data-go="#/">${icon('left')}Academy</button><div class="watch"><div><video id="v" controls playsinline preload="metadata" poster="media/${v.file}.jpg" src="media/${v.file}.mp4"></video><h2>${esc(name(id))}</h2><p class="now" id="now"></p>
  <div class="acts"><button class="btn" id="copy">${icon('link')}<span>Copy link to this chapter</span></button><button class="btn" id="askc">Ask Coach</button>${nextId ? `<button class="btn" data-go="${href(nextId, 1)}">Next guide: ${esc(name(nextId))}</button>` : ''}</div><div id="rwslot"></div></div>
  <aside class="chs"><header><b>Chapters</b><span class="meta" id="cnt"></span></header><ol>${v.ch.map((c, i) => `<li data-i="${i}"><button><span class="n">${i + 1}</span><span class="c">${esc(c[0])}</span><span class="s">${mmss(c[1])}</span></button></li>`).join('')}</ol></aside></div></div>`;
  vid = $('#v'); let cur = -1; const lis = [...main.querySelectorAll('.chs li')];
  const end = i => (v.ch[i + 1] ? v.ch[i + 1][1] : v.dur);
  const paint = i => { const s = seen(id); lis.forEach((l, k) => { l.classList.toggle('on', k === i); l.classList.toggle('done', s.includes(k)); l.querySelector('.n').innerHTML = s.includes(k) && k !== i ? icon('check') : k + 1; if (k === i) l.querySelector('button').setAttribute('aria-current', 'true'); else l.querySelector('button').removeAttribute('aria-current'); });
    main.querySelectorAll('.n svg').forEach(x => { x.style.width = x.style.height = '13px'; }); $('#cnt').textContent = s.length ? `${s.length} of ${v.ch.length} watched` : mins(v.dur); $('#now').textContent = `Chapter ${i + 1}: ${v.ch[i][0]}`; $('#rwslot').innerHTML = rewardWatch(id, i + 1); };
  const at = t => v.ch.reduce((a, c, i) => (c[1] <= t + .05 ? i : a), 0);
  const seek = t => { const v0 = vid, f = () => { v0.currentTime = t; }; if (v0.readyState >= 1) f(); else v0.addEventListener('loadedmetadata', f, { once: true }); };
  const mark = t => { const i = at(t), s = seen(id); if (t > end(i) - 3 && !s.includes(i)) { store.set('seen.' + id, [...new Set([...store.get('seen.' + id, []), i])]); paint(i); } };
  vid.ontimeupdate = () => { if (vid.seeking) return; const t = vid.currentTime, i = at(t); if (vid.played.length) store.set('pos.' + id, t > v.dur - 4 ? 0 : t); if (i !== cur) { cur = i; paint(i); history.replaceState(null, '', href(id, i + 1)); } if (!vid.paused) mark(t); };
  vid.onended = () => mark(v.dur - .1);
  lis.forEach((l, k) => { l.firstChild.onclick = () => { cur = k; paint(k); seek(v.ch[k][1]); vid.play().catch(() => {}); history.replaceState(null, '', href(id, k + 1)); }; });
  cur = at(t0); paint(cur); if (t0) seek(t0); const li = lis[cur]; if (li.offsetParent) li.parentNode.scrollTop = Math.max(0, li.offsetTop - 120);
  $('#copy').onclick = async e => { const s = e.currentTarget.querySelector('span'); try { await navigator.clipboard.writeText(location.href.split('#')[0] + href(id, cur + 1)); s.textContent = 'Link copied'; } catch { s.textContent = 'Copy it from the address bar'; } setTimeout(() => { s.textContent = 'Copy link to this chapter'; }, 1800); };
  $('#askc').onclick = () => coach(true); }
function nav() { const cur = location.hash.slice(2), b = (h, t) => `<button data-go="#/${h}" class="${(h ? cur.startsWith(h) : !cur) ? 'on' : ''}">${t}</button>`;
  $('#nav').innerHTML = b('', 'Home') + `<div class="lbl">Your guides</div>` + b(`${role}/onboarding`, 'Onboarding') + b(`${role}/enablement`, 'Enablement') + (ROLES[role].also.length ? ROLES[role].also.map(r => `<div class="also"><div class="lbl">For ${ROLES[r].label.toLowerCase()}s</div>` + b(`${r}/onboarding`, 'Onboarding').replace('>Onb', ` aria-label="${ROLES[r].label} onboarding">Onb`) + b(`${r}/enablement`, 'Enablement').replace('>Ena', ` aria-label="${ROLES[r].label} enablement">Ena`) + '</div>').join('') : '');
  $('#rail').innerHTML = `<img src="fonts/logo-small.svg" alt="Everperform">${(role === 'employee' ? ['inbox', 'chart'] : ['dash', 'inbox', 'bell', 'chart']).map(n => `<span>${icon(n)}</span>`).join('')}<span class="g"></span><span>${icon('plus')}</span><button class="on" id="railcap" data-go="#/" aria-label="Academy" title="Academy">${icon('cap')}</button><span>${icon('gear')}</span><span>${icon('user')}</span>`;
  rewardBar(); $('#chip').innerHTML = level() ? `${ring(level() / 3, 24)}<span>${LN[level() - 1]}</span>` : '';
  $('#roles').innerHTML = Object.entries(ROLES).map(([k, r]) => `<button data-role="${k}" aria-pressed="${k === role}">${r.label}</button>`).join(''); }
function route() { const [a, b, n] = location.hash.slice(2).split('/'), id = `${a}/${b}`; if (vid) { vid.ontimeupdate = vid.onended = null; vid.pause(); } vid = null;
  if (V[id]) { if (!visible().includes(id)) { role = a; store.set('role', role); } nav(); watch(id, n); } else { nav(); home(); } main.scrollTop = 0; }
// Coach: sample answers, each one ending on a real chapter.
function coach(open) { const c = $('#coach'); c.classList.toggle('open', open); $('#fab').setAttribute('aria-expanded', open); if (open) { if (!coachLog.length) coachLog = [['c', 'Hi. What would you like to know?']]; talk(); } }
function talk() { $('#log').innerHTML = coachLog.map(([w, t, id, i]) => w === 'v' ? `<button class="clip" data-go="${href(id, i + 1)}"><img src="media/${V[id].file}.jpg" alt=""><div><b>${esc(V[id].ch[i][0])}</b><span>Watch from ${mmss(V[id].ch[i][1])}</span></div></button>` : `<div class="m ${w}">${esc(t)}</div>`).join(''); $('#log').scrollTop = 1e6;
  const asked = coachLog.filter(x => x[0] === 'me').map(x => x[1]); const left = ASK[role].filter(x => !asked.includes(x[0])).slice(0, 3); $('#ask').innerHTML = left.length ? `<small>Try one of these</small>${left.map(x => `<button data-ask="${esc(x[0])}">${esc(x[0])}</button>`).join('')}` : ''; }
function ask(t) { const x = ASK[role].find(a => a[0] === t); coachLog.push(['me', t], ['c', x[3]], ['v', '', x[1], x[2] ? chIndex(x[1], x[2]) : 0]); talk(); }
const dlg = id => $('#' + id).showModal();
const TRY = { coach: () => { coachLog = []; coach(true); ask(ASK[role][0][0]); }, menu: () => { go('#/'); const b = $('#railcap'); b && b.animate([{ boxShadow: '0 0 0 0 rgba(56,49,250,.6)' }, { boxShadow: '0 0 0 14px rgba(56,49,250,0)' }], { duration: 900, iterations: 3 }); }, link: () => { const x = ASK[role][0]; go(href(x[1], chIndex(x[1], x[2]) + 1)); },
  welcome: () => { const id = `${role}/onboarding`; $('#wimg').src = `media/${V[id].file}.jpg`; $('#wh').textContent = 'Welcome to Everperform'; $('#wp').textContent = `${TEXT[id][1]} It takes ${mins(V[id].dur)}, in ${V[id].ch.length} short chapters, and you can stop at any point.`; $('#wgo').onclick = () => { $('#welcome').close(); go(href(id, 1)); }; dlg('welcome'); } };
document.addEventListener('click', e => { const t = e.target.closest('[data-go],[data-role],[data-dlg],[data-try],[data-ask],[data-x],[data-x2]'); if (!t) return; const d = t.dataset;
  if (d.go) { const o = t.closest('dialog'); if (o) o.close(); if (innerWidth < 820) coach(false); go(d.go); } else if (d.role) { role = d.role; store.set('role', role); q = ''; coachLog = []; coach(false); go('#/'); } else if (d.dlg) dlg(d.dlg); else if (d.try) { t.closest('dialog').close(); TRY[d.try](); } else if (d.ask) ask(d.ask); else t.closest('dialog').close(); });
$('#fab').onclick = () => coach(!$('#coach').classList.contains('open')); $('#coachx').onclick = () => coach(false); $('#coachx').innerHTML = icon('x'); document.querySelectorAll('[data-x]').forEach(b => { b.innerHTML = icon('x'); });
addEventListener('keydown', e => { if (e.key === 'Escape') coach(false); });
$('#state').innerHTML = STATE.map(([a, b]) => `<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join('');
