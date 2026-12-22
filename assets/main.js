// NOVA website: interactive sections. Nothing here sends or stores data.
const $ = (id) => document.getElementById(id), all = (q, r = document) => [...r.querySelectorAll(q)];
const svg = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

// Which framework matches which place and activity. "any" matches every place.
const WHERE = ['European Union', 'United Kingdom', 'United States', 'India'];
const WHAT = ['Use or build AI', 'Handle personal data', 'Work in finance', 'Sell software', 'Handle health data'];
const RULES = [
  ['EU AI Act', 'Risk-based rules for AI systems used in the EU.', [0], [0]],
  ['GDPR', 'How personal data is collected, used and deleted.', [0], [1, 4]],
  ['DORA', 'Digital resilience for finance firms and their suppliers.', [0], [2]],
  ['UK GDPR', 'The UK version of the personal data rules.', [1], [1, 4]],
  ['HIPAA', 'Protection of health information in the US.', [2], [4]],
  ['DPDP Act', 'India’s law on digital personal data.', [3], [1, 4]],
  ['SOC 2', 'An audit report on security controls.', 'any', [3]],
  ['ISO/IEC 27001', 'The standard for managing information security.', 'any', [2, 3, 4]],
  ['ISO/IEC 42001', 'The management standard for AI.', 'any', [0]],
  ['NIST AI RMF', 'A voluntary guide for managing AI risk.', 'any', [0]],
];
const checks = (id, list, on) => { $(id).innerHTML = list.map((t, i) => `<label class="ck"><input type="checkbox" value="${i}"${on.includes(i) ? ' checked' : ''}><span>${t}</span></label>`).join(''); };
const picked = (id) => all(':checked', $(id)).map((c) => +c.value);
const match = () => { const w = picked('where'), a = picked('what'); return RULES.map((r) => w.length > 0 && (r[2] === 'any' || r[2].some((x) => w.includes(x))) && r[3].some((x) => a.includes(x))); };

if ($('frames')) {
  checks('where', WHERE, [0]); checks('what', WHAT, [0, 1]);
  const draw = () => {
    const m = match(), n = m.filter(Boolean).length;
    $('frames').innerHTML = RULES.map((r, i) => `<li class="${m[i] ? 'on' : ''}"><b>${r[0]}${m[i] ? '<span class="sr"> matches</span>' : ''}</b><span>${r[1]}</span></li>`).join('');
    $('count').textContent = n ? `${n} framework${n > 1 ? 's' : ''} to look at` : 'Choose a place and an activity to see your frameworks';
  };
  $('where').onchange = $('what').onchange = draw; draw();
}

// Hero: one rule change becomes one action
if ($('scan')) {
  const SC = [
    '<div><small>EU AI Act, today</small><h3>New logging duty for high-risk AI</h3><div class="bx"><small>Before</small>Keep records <del>by hand</del>.</div><div class="bx n"><small>After</small>Keep records <ins>automatically</ins>.</div></div>',
    '<div><small>Checked 9 models</small><h3>Two models do not keep logs</h3><div class="kv"><span>Hiring model</span><span class="s red">Needs logs</span></div><div class="kv"><span>Credit scoring model</span><span class="s red">Needs logs</span></div><div class="kv"><span>Support assistant</span><span class="s green">Covered</span></div></div>',
    '<div><small>One action, one owner, one date</small><h3>Turn on automatic logs</h3><div class="kv"><span>Owner</span><span>Arjun Mehta</span></div><div class="kv"><span>Due</span><span>26 January</span></div><div class="kv"><span>Evidence</span><span>Saved when done</span></div></div>',
  ];
  let t, at = 0;
  const show = (n) => { at = n; $('scene').innerHTML = SC[n]; all('li', $('scan')).forEach((l, i) => { l.className = i < n ? 'ok' : i === n ? 'now' : ''; l.firstElementChild.setAttribute('aria-current', i === n ? 'step' : 'false'); }); };
  const run = () => { clearInterval(t); show(0); t = setInterval(() => { if (at === 2) clearInterval(t); else show(at + 1); }, 2400); };
  all('li', $('scan')).forEach((l, i) => { l.firstElementChild.onclick = () => { clearInterval(t); show(i); }; });
  $('replay').onclick = run;
  show(0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: 0.6 }).observe($('scan'));
}

// Platform tabs
if ($('tabs')) {
  const F = [
    ['Monitor regulations', 'See every change in plain language, old text beside new.', 'M3 12a9 9 0 0 1 18 0M7 12a5 5 0 0 1 10 0M12 12v9'],
    ['Detect risks', 'Your models, vendors and policies are checked against each rule.', 'M4 20V10h6v10zM14 14V4h6v10z'],
    ['Assign actions', 'Each gap becomes one clear task with an owner and a date.', 'M3 20h6v-6h6V8h6V3'],
    ['Collect evidence', 'Proof is stored with its date, ready for the auditor.', 'M3 6h7l2 3h9v11H3z'],
  ];
  const P = [
    () => `<div class="card"><small>DORA, sample text</small><h3>Clearer wording on supplier exit plans</h3><div class="seg" role="group" aria-label="Text version"><button type="button" data-t="0" aria-pressed="false">Before</button><button type="button" data-t="1" aria-pressed="true">After</button></div><p class="bx n" id="tx" style="margin:12px 0 0;min-height:66px"></p></div>`,
    () => `<div class="card"><small>3 gaps found</small><h3>Open a gap to see why</h3>${[['Hiring model has no human review', 'red', 'High', 'A person must be able to check and change the result.'], ['CloudVault has no exit plan', 'blue', 'Medium', 'A critical supplier needs a tested way out.'], ['Chat logs have no end date', 'blue', 'Medium', 'Personal data needs a clear deletion date.']].map(([t, c, s, w], i) => `<button type="button" class="rk" aria-expanded="${!i}"><span>${t}</span><span class="s ${c}">${s}</span></button><div${i ? ' hidden' : ''}>${w}</div>`).join('')}</div>`,
    () => `<div class="card"><small id="pt"></small><div class="mt"><i id="pb"></i></div>${[['Approve the data policy', '12 Jan', 1], ['Add a reviewer to the hiring model', '14 Jan', 0], ['Test the CloudVault exit plan', '22 Jan', 0], ['Set an end date for chat logs', '30 Jan', 0]].map(([t, d, k]) => `<label class="tk"><input type="checkbox"${k ? ' checked' : ''}><span>${t}</span><em>${d}</em></label>`).join('')}</div>`,
    () => `<div class="card"><small>Evidence for</small><div class="seg" role="group" aria-label="Framework" style="margin:8px 0 12px">${['EU AI Act', 'GDPR', 'SOC 2'].map((f, i) => `<button type="button" data-e="${i}" aria-pressed="${!i}">${f}</button>`).join('')}</div><div id="ev"></div></div>`,
  ];
  const TX = ['Have an exit plan for <del>important</del> suppliers.', 'Have a <ins>tested</ins> exit plan for <ins>every critical</ins> supplier.'];
  const EV = [[['Bias test, fraud alerts.pdf', '20 Nov'], ['Model register.xlsx', '15 Dec']], [['Data map 2026.xlsx', '2 Oct'], ['Staff training record.pdf', '10 Dec'], ['Privacy notice v4.pdf', '9 Jan']], [['Access review Q3.csv', '28 Sep'], ['Security test summary.pdf', '3 Dec']]];
  const tabs = $('tabs'), pn = $('panel');
  tabs.innerHTML = F.map((f, i) => `<button type="button" role="tab" id="t${i}" aria-controls="panel"><b>${svg(f[2])}${f[0]}</b><span>${f[1]}</span></button>`).join('');
  const T = all('[role=tab]', tabs), press = (b) => all('button', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === b));
  const ev = (i) => { $('ev').innerHTML = EV[i].map(([n, d]) => `<div class="kv"><span style="color:var(--ink)">${n}</span><span style="color:var(--gry)">${d}</span></div>`).join(''); };
  const prog = () => { const c = all('input', pn), n = c.filter((x) => x.checked).length; $('pt').textContent = `${n} of ${c.length} actions done`; $('pb').style.width = 100 * n / c.length + '%'; };
  const pick = (n, f) => { T.forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; }); if (f) T[n].focus(); pn.setAttribute('aria-labelledby', 't' + n); pn.innerHTML = P[n](); if (!n) $('tx').innerHTML = TX[1]; if (n === 2) prog(); if (n === 3) ev(0); };
  T.forEach((b, i) => { b.onclick = () => pick(i); b.onkeydown = (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + T.length) % T.length, true); } }; });
  pn.onchange = prog;
  pn.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) { press(b); $('tx').innerHTML = TX[b.dataset.t]; } else if (b.dataset.e) { press(b); ev(b.dataset.e); } else if (b.classList.contains('rk')) { const o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.nextElementSibling.hidden = !o; } };
  pick(0);

  // Teams
  const R = {
    Compliance: ['Spend less time reading, more time deciding', 'The weekly rule check becomes a short list of what matters to you.', [['One inbox for rule changes', 'Filtered to the frameworks you follow.'], ['Readiness at a glance', 'See each framework as a simple percentage.'], ['Reports in one click', 'Export the status for your board.']]],
    Legal: ['See the exact words that changed', 'Old and new text sit side by side, so you can judge the effect quickly.', [['Marked-up text', 'Added and removed words stand out.'], ['Contract gaps', 'Find suppliers without the right clause.'], ['A clear record', 'Who decided what, and when.']]],
    Security: ['Controls that stay in place', 'Know which checks are due and which have slipped, before the audit does.', [['Access reviews', 'Reminders for each review date.'], ['Vendor documents', 'Request and track missing reports.'], ['Dated evidence', 'Files show when they expire.']]],
    'AI and product': ['Ship AI with the checks built in', 'Each model has a card with its purpose, owner, risk class and checks.', [['Model register', 'One list of every model in use.'], ['Four simple checks', 'Human review, data, logs and bias.'], ['Early warning', 'Learn about a new rule before launch.']]],
  };
  $('roles').innerHTML = Object.keys(R).map((k, i) => `<button type="button" aria-pressed="${!i}">${k}</button>`).join('');
  const role = (k) => { const [h, p, l] = R[k]; $('role').innerHTML = `<div><h3>${h}</h3><p>${p}</p></div><div><ul>${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>`; };
  $('roles').onclick = (e) => { const b = e.target.closest('button'); if (b) { press(b); role(b.textContent); } }; role('Compliance');

  // Calculator
  const wk = $('wk'), w = (n) => `${n} week${n === 1 ? '' : 's'}`;
  const calc = () => { const n = +wk.value, m = Math.max(1, Math.round(n * 0.3)); $('b1').style.width = 100 * n / 26 + '%'; $('b2').style.width = 100 * m / 26 + '%'; $('n1').textContent = w(n); $('n2').textContent = w(m); $('wkt').textContent = `${w(n)} today, about ${w(m)} with NOVA.`; wk.setAttribute('aria-valuetext', w(n)); };
  wk.oninput = calc; calc();

  // Answers
  $('fs').oninput = () => { const q = $('fs').value.trim().toLowerCase(); let n = 0; all('details', $('fl')).forEach((d) => { const ok = d.textContent.toLowerCase().includes(q); d.hidden = !ok; n += ok; if (q) d.open = ok && q.length > 2; }); $('nf').hidden = n > 0; };

  // Menu and current section
  const nav = $('nav'), menu = (o) => { nav.classList.toggle('open', o); $('bur').setAttribute('aria-expanded', o); };
  $('bur').onclick = () => menu(!nav.classList.contains('open')); nav.onclick = (e) => { if (e.target.closest('a')) menu(false); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });
  const io = new IntersectionObserver((es) => es.forEach((x) => { const a = nav.querySelector(`[href="#${x.target.id}"]`); if (a) a.classList.toggle('on', x.isIntersecting); }), { rootMargin: '-45% 0px -54% 0px' });
  all('section[id]').forEach((s) => io.observe(s));
}

// Get started, three steps
if ($('wiz')) {
  checks('where', WHERE, []); checks('what', WHAT, []);
  let s = 0;
  const go = (n) => {
    s = n; all('[data-step]').forEach((x) => { x.hidden = +x.dataset.step !== n; }); all('.prog i').forEach((x, i) => { x.className = i < n ? 'on' : i === n ? 'now' : ''; });
    $('err').textContent = ''; $('bk').hidden = !n; $('wa').hidden = n === 3; $('nx').textContent = n === 2 ? 'Save my list' : 'Continue';
    if (n === 2) { const m = RULES.filter((_, i) => match()[i]); $('res').textContent = `${m.length} framework${m.length === 1 ? '' : 's'} to look at`; $('resp').textContent = m.length ? 'A starting point for your workspace, not legal advice.' : 'No framework matches yet. Go back and add an activity.'; $('mine').innerHTML = m.map((r) => `<li><b>${r[0]}</b>${r[1]}</li>`).join(''); }
    document.querySelector(`[data-step="${n}"] h1`).focus({ preventScroll: true });
  };
  $('wiz').onsubmit = (e) => { e.preventDefault(); if (s < 2) { if (!picked(s ? 'what' : 'where').length) { $('err').textContent = 'Choose at least one.'; return; } go(s + 1); } else { const m = $('em'); if (!m.value || !m.checkValidity()) { $('err').textContent = 'Enter an email address, such as you@company.com.'; m.focus(); return; } go(3); } };
  $('bk').onclick = () => go(s - 1);
  all('.prog i')[0].className = 'now';
}
