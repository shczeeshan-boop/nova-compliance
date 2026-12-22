// NOVA dashboard demo. All data is sample data and stays in this browser.
const TODAY = '2027-01-12';
const seed = () => ({
  fw: { 'EU AI Act': [18, 25], GDPR: [38, 40], DORA: [24, 30], 'SOC 2': [45, 50] },
  risks: [
    { id: 1, t: 'Hiring model has no human review step', f: 'EU AI Act', s: 'High', o: 'Arjun Mehta', d: '2027-01-14', st: 'To do', n: '' },
    { id: 2, t: 'Vendor contract missing exit plan', f: 'DORA', s: 'Medium', o: 'Lena Fischer', d: '2027-01-22', st: 'In progress', n: 'Draft clause sent to CloudVault on 8 January.' },
    { id: 3, t: 'Retention period not set for chat logs', f: 'GDPR', s: 'Medium', o: 'Sara Khan', d: '2027-01-30', st: 'To do', n: '' },
    { id: 4, t: 'Access review overdue for two admins', f: 'SOC 2', s: 'Low', o: 'Tom Okafor', d: '2027-02-06', st: 'To do', n: '' },
    { id: 5, t: 'Credit scoring model has no bias test', f: 'EU AI Act', s: 'High', o: 'Arjun Mehta', d: '2027-01-19', st: 'In progress', n: '' },
    { id: 6, t: 'Backup restore not tested this quarter', f: 'DORA', s: 'Medium', o: 'Tom Okafor', d: '2027-02-12', st: 'To do', n: '' },
    { id: 7, t: 'Privacy notice does not mention the chatbot', f: 'GDPR', s: 'Low', o: 'Sara Khan', d: '2027-01-09', st: 'Done', n: '' },
  ],
  rules: [
    { id: 1, t: 'New logging duty for high-risk AI systems', f: 'EU AI Act', d: '2027-01-12', seen: false, act: false, a: 'Keep records of model versions. Records may be kept [by hand] and shared [on request].', b: 'Keep records of model versions. Records must be kept [automatically] and stored [for the full life of the system].', m: 'Two systems need automatic logs. One is already covered.', x: ['Hiring model', 'Credit scoring model', 'Support assistant'], w: 'Turn on automatic logs for high-risk models' },
    { id: 2, t: 'Clearer wording on supplier exit plans', f: 'DORA', d: '2027-01-11', seen: false, act: false, a: 'Have an exit plan for [important] suppliers.', b: 'Have a [tested] exit plan for [every critical] supplier.', m: 'One critical supplier has a plan that was never tested.', x: ['CloudVault', 'PayBridge'], w: 'Test the exit plan for critical suppliers' },
    { id: 3, t: 'Shorter reply time for data requests', f: 'GDPR', d: '2027-01-08', seen: false, act: false, a: 'Reply to a request [within the legal deadline].', b: 'Reply to a request [within the legal deadline, and confirm receipt in 3 days].', m: 'Your support process does not send a receipt yet.', x: ['Support assistant', 'HelpHub'], w: 'Send a receipt for each data request' },
    { id: 4, t: 'Access reviews move to every quarter', f: 'SOC 2', d: '2026-12-18', seen: true, act: false, a: 'Review admin access [twice a year].', b: 'Review admin access [every quarter].', m: 'Your next review is due in February.', x: ['CloudVault'], w: 'Schedule quarterly access reviews' },
    { id: 5, t: 'Users must be told they are talking to AI', f: 'EU AI Act', d: '2026-12-10', seen: true, act: true, a: 'Tell users about AI [in the terms of use].', b: 'Tell users about AI [at the start of the chat].', m: 'The support assistant already does this.', x: ['Support assistant'], w: 'Add an AI notice to the chat' },
    { id: 6, t: 'Incident reports need a named contact', f: 'DORA', d: '2026-12-02', seen: true, act: true, a: 'Send an incident report [from any address].', b: 'Send an incident report [with one named contact].', m: 'Tom Okafor is your named contact.', x: ['CloudVault', 'LogKeeper'], w: 'Name an incident contact' },
  ],
  models: [
    { id: 1, t: 'Hiring model', p: 'Ranks job applications', o: 'Arjun Mehta', c: 'High', k: [0, 1, 0, 0] },
    { id: 2, t: 'Credit scoring model', p: 'Suggests credit limits', o: 'Lena Fischer', c: 'High', k: [1, 1, 0, 0] },
    { id: 3, t: 'Support assistant', p: 'Answers customer questions', o: 'Sara Khan', c: 'Medium', k: [1, 1, 1, 1] },
    { id: 4, t: 'Fraud alerts', p: 'Flags unusual payments', o: 'Tom Okafor', c: 'Medium', k: [1, 1, 1, 0] },
    { id: 5, t: 'Document search', p: 'Finds internal files', o: 'Maya Rao', c: 'Low', k: [1, 0, 1, 1] },
    { id: 6, t: 'Meeting notes', p: 'Writes short summaries', o: 'Maya Rao', c: 'Low', k: [0, 0, 1, 1] },
    { id: 7, t: 'Invoice reader', p: 'Reads supplier invoices', o: 'Lena Fischer', c: 'Low', k: [1, 1, 1, 1] },
    { id: 8, t: 'Identity check', p: 'Matches ID photos', o: 'Tom Okafor', c: 'High', k: [1, 1, 1, 1] },
    { id: 9, t: 'Demand forecast', p: 'Predicts monthly orders', o: 'Lena Fischer', c: 'Low', k: [1, 1, 0, 1] },
  ],
  vendors: [
    { id: 1, t: 'CloudVault', p: 'Cloud hosting', c: 'High', d: '2027-06-30', k: ['Yes', 'Yes', 'No'] },
    { id: 2, t: 'PayBridge', p: 'Payments', c: 'High', d: '2027-03-31', k: ['Yes', 'Yes', 'Yes'] },
    { id: 3, t: 'HelpHub', p: 'Customer support', c: 'Medium', d: '2027-09-15', k: ['Yes', 'No', 'Yes'] },
    { id: 4, t: 'PeopleDesk', p: 'HR records', c: 'Medium', d: '2027-02-28', k: ['Yes', 'Yes', 'No'] },
    { id: 5, t: 'MailRoom', p: 'Email sending', c: 'Low', d: '2027-11-01', k: ['No', 'Yes', 'Yes'] },
    { id: 6, t: 'SignFast', p: 'Contract signing', c: 'Low', d: '2027-08-20', k: ['Yes', 'Yes', 'Yes'] },
    { id: 7, t: 'LogKeeper', p: 'System logs', c: 'High', d: '2027-12-31', k: ['Yes', 'Yes', 'Yes'] },
    { id: 8, t: 'FormFlow', p: 'Online forms', c: 'Low', d: '2027-05-15', k: ['Yes', 'No', 'Yes'] },
    { id: 9, t: 'TalentBase', p: 'Recruitment', c: 'Medium', d: '2027-04-30', k: ['Yes', 'Yes', 'Yes'] },
    { id: 10, t: 'ChatWorks', p: 'Team chat', c: 'Medium', d: '2027-10-10', k: ['Yes', 'Yes', 'Yes'] },
  ],
  files: [
    { id: 1, t: 'Bias test, fraud alerts.pdf', f: 'EU AI Act', o: 'Tom Okafor', d: '2026-11-20', e: '2027-11-20' },
    { id: 2, t: 'Data map 2026.xlsx', f: 'GDPR', o: 'Sara Khan', d: '2026-10-02', e: '2027-10-02' },
    { id: 3, t: 'Backup policy.docx', f: 'DORA', o: 'Tom Okafor', d: '2026-02-01', e: '2027-02-01' },
    { id: 4, t: 'Access review Q3.csv', f: 'SOC 2', o: 'Tom Okafor', d: '2026-09-28', e: '2027-01-28' },
    { id: 5, t: 'Staff training record.pdf', f: 'GDPR', o: 'Maya Rao', d: '2026-12-10', e: '2027-12-10' },
    { id: 6, t: 'Incident drill notes.pdf', f: 'DORA', o: 'Lena Fischer', d: '2026-08-14', e: '2027-08-14' },
    { id: 7, t: 'Security test summary.pdf', f: 'SOC 2', o: 'Tom Okafor', d: '2026-12-03', e: '2027-12-03' },
    { id: 8, t: 'Model register.xlsx', f: 'EU AI Act', o: 'Maya Rao', d: '2026-12-15', e: '2027-12-15' },
    { id: 9, t: 'Supplier list.csv', f: 'DORA', o: 'Lena Fischer', d: '2026-11-05', e: '2027-11-05' },
    { id: 10, t: 'Privacy notice v4.pdf', f: 'GDPR', o: 'Sara Khan', d: '2027-01-09', e: '2028-01-09' },
  ],
  team: [
    { id: 1, t: 'Maya Rao', p: 'Head of Compliance', r: 'Admin' },
    { id: 2, t: 'Arjun Mehta', p: 'People operations', r: 'Editor' },
    { id: 3, t: 'Lena Fischer', p: 'Procurement', r: 'Editor' },
    { id: 4, t: 'Sara Khan', p: 'Support', r: 'Editor' },
    { id: 5, t: 'Tom Okafor', p: 'IT security', r: 'Editor' },
    { id: 6, t: 'Nora Lind', p: 'External auditor', r: 'Viewer' },
  ],
  log: [
    ['Lena Fischer', 'sent a draft clause to', 'CloudVault', '1 hour ago'], ['Sara Khan', 'closed', 'Privacy notice does not mention the chatbot', '3 days ago'],
    ['Sara Khan', 'added the file', 'Privacy notice v4.pdf', '3 days ago'], ['Tom Okafor', 'tested', 'Fraud alerts', '5 days ago'], ['Maya Rao', 'updated', 'Model register.xlsx', '28 days ago'],
  ],
});
// Share of controls in place, last 12 months. The current month is always worked out from the live data.
const PAST = {
  'EU AI Act': [12, 16, 20, 28, 32, 40, 44, 52, 56, 60, 68], GDPR: [70, 72, 75, 78, 80, 82, 85, 88, 90, 92, 95],
  DORA: [40, 43, 47, 50, 53, 57, 60, 67, 70, 73, 77], 'SOC 2': [64, 66, 70, 72, 74, 78, 80, 82, 84, 86, 88],
};
const MONTHS = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
const CHECKS = ['Human review', 'Data documented', 'Automatic logs', 'Bias test'], DOCS = ['Data agreement', 'Security report', 'Exit plan'];
const COL = { High: 'var(--red)', Medium: 'var(--bl)', Low: 'var(--low)' };
// Risks opened and closed, Aug to Dec. January comes from the live data.
const FLOW = [[9, 5], [7, 8], [10, 7], [6, 9], [8, 10]];
const TINT = ['#dcebfd', '#fde3db', '#dff3ea', '#fdefd2', '#e6e4fb', '#d9f2fb'];
const NAV = [['overview', 'Overview', 'M4 4h7v9H4zM13 4h7v5h-7zM4 15h7v5H4zM13 11h7v9h-7z'], ['rules', 'Rule changes', 'M6 3h9l4 4v14H6zM9 11h7M9 15h7'], ['risks', 'Risks', 'M4 20V10h6v10zM14 14V4h6v10z'], ['models', 'AI models', 'M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7'], ['vendors', 'Vendors', 'M3 21V9l9-6 9 6v12zM9 21v-7h6v7'], ['evidence', 'Evidence', 'M3 6h7l2 3h9v11H3z'], ['reports', 'Reports', 'M4 21V12h4v9M10 21V7h4v14M16 21V3h4v18'], ['team', 'Team', 'M5 21v-5h14v5M8 4h8v8H8z']];

const KEY = 'nova-demo-3';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || !S.fw || !S.team || !S.log) S = seed();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };
const U = { risks: { st: 'Open', f: '', s: '', view: 'Table', sel: 1 }, rules: { tab: 'All', sel: 1, one: false }, models: { c: 'All', sel: 1 }, vendors: { c: 'All', sel: 1 }, evidence: { f: 'All', q: '' }, reports: { f: 'All', n: 12 } };

const el = (id) => document.getElementById(id), view = el('view');
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (d, s = 17) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${d}"/></svg>`;
const day = (d) => { const [y, m, n] = d.split('-').map(Number); return `${n} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]}${y !== 2027 ? ' ' + y : ''}`; };
const by = (list, id) => S[list].find((x) => x.id === +id);
const nid = (list) => Math.max(0, ...S[list].map((x) => x.id)) + 1;
const open = () => S.risks.filter((r) => r.st !== 'Done');
const pct = (f) => { const l = f === 'All' ? Object.values(S.fw) : [S.fw[f]]; return Math.round(100 * l.reduce((a, x) => a + x[0], 0) / l.reduce((a, x) => a + x[1], 0)); };
const chip = (t, c = '') => `<span class="s ${c}">${t}</span>`;
const sev = (s) => chip(s, { High: 'red', Medium: 'blue' }[s]);
const stat = (s) => chip(s, { Done: 'green', 'In progress': 'blue' }[s]);
const av = (n) => `<span class="av" style="--t:${TINT[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % 6]}" aria-hidden="true">${esc(n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase())}</span>`;
const log = (a, t) => { S.log.unshift(['Maya Rao', a, t, 'Just now']); S.log.length = Math.min(S.log.length, 12); };
const opts = (l, v) => l.map((x) => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('');
const seg = (name, l, v, label) => `<div class="seg" role="group" aria-label="${label}">${l.map((x) => `<button type="button" data-seg="${name}" data-v="${x}" aria-pressed="${x === v}">${x}</button>`).join('')}</div>`;
const FW = () => Object.keys(S.fw), PEOPLE = () => S.team.filter((t) => t.r !== 'Viewer').map((t) => t.t);
const sort = (l) => [...l].sort((a, b) => a.d.localeCompare(b.d));
let tt;
const toast = (m) => { const t = el('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };

function setStatus(r, st) {
  if (r.st === st) return;
  const c = S.fw[r.f];
  if (st === 'Done') c[0] = Math.min(c[1], c[0] + 1); else if (r.st === 'Done') c[0] = Math.max(0, c[0] - 1);
  r.st = st; log(st === 'Done' ? 'closed' : st === 'To do' ? 'opened again' : 'started', r.t);
  toast(st === 'Done' ? `Done. ${r.f} is now at ${pct(r.f)}%.` : `Moved to ${st.toLowerCase()}.`);
}
function addRisk(t, f, s, o, d) { const id = nid('risks'); S.risks.push({ id, t, f, s, o, d, st: 'To do', n: '' }); log('added the risk', t); return id; }

function means(r) {
  if (r.id === 1) { const n = r.x.filter((t) => !S.models.find((m) => m.t === t).k[2]).length; return n ? `${n} of ${r.x.length} systems still need automatic logs.` : 'All systems have automatic logs.'; }
  if (r.id === 2) { const l = r.x.filter((t) => S.vendors.find((v) => v.t === t).k[2] !== 'Yes'); return l.length ? `${l.join(' and ')} ${l.length > 1 ? 'have' : 'has'} no exit plan on file yet.` : 'Every critical supplier has an exit plan on file.'; }
  return r.m;
}
const V = {
  overview() {
    const o = sort(open()), nr = S.rules.filter((r) => !r.seen).length, late = o.filter((r) => r.d <= '2027-01-19').length;
    const flow = [...FLOW, [S.risks.length, S.risks.length - o.length]], top = Math.max(...flow.flat());
    const K = [[o.length, 'Open risks', 'risks', '#ffd3c6', NAV[2][2]], [late, 'Due this week', 'risks', '#ffe9b8', 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'], [nr, 'Rules to read', 'rules', '#c3e4ff', NAV[1][2]], [pct('All') + '%', 'Controls in place', 'reports', '#c6f0fb', 'M4 12l5 5L20 6']];
    return `<div class="ov"><div class="hi"><h2>Good morning, Maya</h2><p>${nr ? `${nr} rule change${nr > 1 ? 's' : ''} to read today.` : 'You are up to date.'}</p></div>
    <div class="ks">${K.map(([a, b, h, g, d]) => `<a class="k" href="#${h}" style="--g:${g}"><span class="tile">${ico(d)}</span><div><b>${a}</b><span>${b}</span></div></a>`).join('')}</div>
    <div class="row2"><section class="p"><div class="ph"><h2>Risk flow<small>Opened and closed each month</small></h2><div class="lg"><span><i style="--c:#b9d6f8"></i>Opened</span><span><i style="--c:var(--bl)"></i>Closed</span></div></div><div class="gb">${flow.map(([x, y], i) => `<button type="button" aria-label="${MONTHS[i + 6]}: ${x} opened, ${y} closed"><span><u style="--c:#b9d6f8;--d:#dbeafc;height:${88 * x / top}%"></u><u style="--c:#3d8df5;--d:#84baf9;height:${88 * y / top}%"></u></span><span>${MONTHS[i + 6]}</span><em>${x} opened<br>${y} closed</em></button>`).join('')}</div></section>
    <section class="p"><div class="ph"><h2>Recent activity<small>What the team did</small></h2></div><div class="pb" style="padding-block:6px">${S.log.map(([n, a, t, w]) => `<div class="li">${av(n)}<span><b>${esc(n)}</b> <span class="mut">${a}</span> ${esc(t)}</span><time>${w}</time></div>`).join('')}</div></section></div>
    <div class="row3"><section class="p"><div class="ph"><h2>Next risks to close<small>Sorted by due date</small></h2><a class="btn alt" href="#risks" style="text-decoration:none">All risks</a></div><div class="pb">${o.length ? `<table><thead><tr><th scope="col">Risk</th><th scope="col">Owner</th><th scope="col">Severity</th><th scope="col">Status</th><th scope="col">Due</th><th scope="col"><span class="sr">Action</span></th></tr></thead><tbody>${o.map((r) => `<tr><th scope="row"><button class="row" type="button" data-go="risks" data-id="${r.id}">${esc(r.t)}</button></th><td><span style="display:flex;gap:8px;align-items:center;white-space:nowrap">${av(r.o)}${esc(r.o)}</span></td><td>${sev(r.s)}</td><td>${stat(r.st)}</td><td style="white-space:nowrap">${day(r.d)}</td><td><button class="link" type="button" data-done="${r.id}">Mark done</button></td></tr>`).join('')}</tbody></table>` : '<p class="none">No open risks. Nice work.</p>'}</div></section>
    <section class="p"><div class="ph"><h2>Readiness<small>Controls in place</small></h2></div><div class="pb" style="padding-block:6px">${FW().map((f) => `<button class="rd" type="button" data-fw="${f}"><span><b>${f}</b><span class="mut">${S.fw[f][0]} of ${S.fw[f][1]}</span></span><div class="bar" style="--c:${pct(f) < 75 ? 'var(--red)' : 'var(--bl)'}"><i style="width:${pct(f)}%"></i></div></button>`).join('')}</div></section></div></div>`;
  },
  risks() {
    const u = U.risks, base = S.risks.filter((r) => (!u.f || r.f === u.f) && (!u.s || r.s === u.s));
    const l = sort(base.filter((r) => u.st === 'All' || (u.st === 'Done') === (r.st === 'Done'))), r = by('risks', u.sel);
    const table = l.length ? `<div class="pb"><table><thead><tr><th scope="col">Risk</th><th scope="col">Framework</th><th scope="col">Severity</th><th scope="col">Status</th><th scope="col">Due</th></tr></thead><tbody>${l.map((x) => `<tr class="${x.id === u.sel ? 'sel' : ''}"><th scope="row"><button class="row" type="button" data-sel="${x.id}">${esc(x.t)}</button></th><td>${x.f}</td><td>${sev(x.s)}</td><td>${stat(x.st)}</td><td style="white-space:nowrap">${day(x.d)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="none">No risks match these filters.</p>';
    const board = `<div class="board">${['To do', 'In progress', 'Done'].map((c) => { const k = sort(base.filter((x) => x.st === c)); return `<div class="col" data-col="${c}"><h3>${c} <span class="mut">${k.length}</span></h3><div>${k.map((x) => `<button type="button" draggable="true" class="kc ${x.id === u.sel ? 'sel' : ''}" data-sel="${x.id}"><b>${esc(x.t)}</b><span>${sev(x.s)}<time>${day(x.d)}</time></span></button>`).join('')}</div></div>`; }).join('')}</div>`;
    return `<div class="split"><section class="p"><div class="ph">${u.view === 'Table' ? seg('risks.st', ['Open', 'Done', 'All'], u.st, 'Status') : '<h2>Drag a card to change its status</h2>'}<select data-f="risks.f" aria-label="Framework" style="margin-left:auto"><option value="">All frameworks</option>${opts(FW(), u.f)}</select><select data-f="risks.s" aria-label="Severity"><option value="">Any severity</option>${opts(['High', 'Medium', 'Low'], u.s)}</select>${seg('risks.view', ['Table', 'Board'], u.view, 'Layout')}</div>${u.view === 'Table' ? table : board}</section>
    <section class="p"><div class="ph"><h2>Details</h2>${r ? sev(r.s) : ''}</div><div class="pb pad">${r ? `<div class="d"><h3>${esc(r.t)}</h3><p class="mut">${r.f}</p><div class="two"><div class="f"><label for="e1">Status</label><select id="e1" data-e="st">${opts(['To do', 'In progress', 'Done'], r.st)}</select></div><div class="f"><label for="e2">Severity</label><select id="e2" data-e="s">${opts(['High', 'Medium', 'Low'], r.s)}</select></div></div><div class="f"><label for="e3">Owner</label><select id="e3" data-e="o">${opts([...new Set([...PEOPLE(), r.o])], r.o)}</select></div><div class="f"><label for="e4">Due date</label><input id="e4" type="date" data-e="d" value="${r.d}"></div><div class="f"><label for="e5">Notes</label><textarea id="e5" rows="4" data-e="n" placeholder="Add a note">${esc(r.n)}</textarea></div><div class="act">${r.st !== 'Done' ? `<button class="btn" type="button" data-done="${r.id}">Mark done</button>` : `<button class="btn alt" type="button" data-undo="${r.id}">Open again</button>`}<button class="btn alt" type="button" data-del="${r.id}">Delete</button></div></div>` : '<p class="none">Choose a risk to see its details.</p>'}</div></section></div>`;
  },
  rules() {
    const u = U.rules, l = S.rules.filter((r) => u.tab === 'All' || (u.tab === 'New') === !r.seen), r = by('rules', u.sel);
    const mark = (t, tag) => t.replace(/\[(.+?)\]/g, `<${tag}>$1</${tag}>`);
    const cov = r.id === 1 ? S.models : null;
    return `<div class="rl"><section class="p"><div class="ph">${seg('rules.tab', ['All', 'New', 'Read'], u.tab, 'Show')}</div><div style="overflow:auto;flex:1">${l.map((x) => `<button class="ri" type="button" data-sel="${x.id}"${x.id === u.sel ? ' aria-current="true"' : ''}><b>${x.t}</b><span><span>${x.f}, ${day(x.d)}</span>${x.seen ? '<span>Read</span>' : chip('New', 'blue')}</span></button>`).join('') || '<p class="none">Nothing here.</p>'}</div></section>
    <section class="p"><div class="ph"><h2>${r.t}</h2><button class="btn alt" type="button" data-read="${r.id}">${r.seen ? 'Mark as new' : 'Mark as read'}</button><button class="btn" type="button" data-action="${r.id}"${r.act ? ' disabled' : ''}>${r.act ? 'Action created' : 'Create action'}</button></div><div class="pb pad"><div class="d"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><p class="mut">${r.f}, changed ${day(r.d)}. Sample text, not the real rule.</p>${seg('rules.one', ['Compare', 'New text'], u.one ? 'New text' : 'Compare', 'Text view')}</div>
    <div class="cmp ${u.one ? 'one' : ''}">${u.one ? '' : `<div><small>Before</small><p>${mark(r.a, 'del')}</p></div>`}<div><small>${u.one ? 'New text' : 'After'}</small><p>${mark(r.b, 'ins')}</p></div></div>
    <div class="mean"><h3 style="font-size:14px;margin-bottom:4px">What it means for you</h3><p style="font-size:14px">${means(r)}</p></div>
    <div><h3 style="font-size:14px;margin-bottom:4px">What it touches</h3>${r.x.map((n) => { const m = S.models.find((q) => q.t === n), v = S.vendors.find((q) => q.t === n); let ok, w; if (m) { ok = cov ? m.k[2] : m.k.every(Boolean); w = cov ? (ok ? 'Logs are on' : 'Needs logs') : (ok ? 'Ready' : 'Checks missing'); } else { ok = v.k.every((q) => q === 'Yes'); w = ok ? 'Documents complete' : 'Documents missing'; } return `<button class="li" type="button" data-go="${m ? 'models' : 'vendors'}" data-id="${(m || v).id}"><span class="bl" style="--c:${ok ? '#2fa36b' : 'var(--red)'}"></span><span>${n}</span><em>${w}</em></button>`; }).join('')}</div></div></div></section></div>`;
  },
  models() {
    const u = U.models, l = S.models.filter((m) => u.c === 'All' || m.c === u.c), m = by('models', u.sel), n = (x) => x.k.filter(Boolean).length;
    return `<div class="split"><section class="p"><div class="ph"><h2>${S.models.length} models in use</h2>${seg('models.c', ['All', 'High', 'Medium', 'Low'], u.c, 'Risk class')}</div><div class="cards">${l.map((x) => `<button class="mc" type="button" data-sel="${x.id}" aria-pressed="${x.id === u.sel}"><b>${x.t}</b><span>${x.p}</span><div class="bar" style="--c:${n(x) < 3 ? 'var(--red)' : 'var(--bl)'}"><i style="width:${n(x) * 25}%"></i></div><span>${sev(x.c)}<span>${n(x)} of 4 checks</span></span></button>`).join('')}</div></section>
    <section class="p"><div class="ph"><h2>${m.t}</h2>${sev(m.c)}</div><div class="pb pad"><div class="d"><p>${m.p}. ${n(m) === 4 ? 'All checks are in place.' : `${4 - n(m)} check${n(m) === 3 ? '' : 's'} still missing.`}</p><div>${CHECKS.map((c, i) => `<label class="tg"><span>${c}</span><input type="checkbox" data-check="${i}"${m.k[i] ? ' checked' : ''}></label>`).join('')}</div><div class="two"><div class="f"><label for="m1">Risk class</label><select id="m1" data-m="c">${opts(['High', 'Medium', 'Low'], m.c)}</select></div><div class="f"><label for="m2">Owner</label><select id="m2" data-m="o">${opts([...new Set([...PEOPLE(), m.o])], m.o)}</select></div></div>${n(m) < 4 ? `<button class="btn" type="button" data-mrisk="${m.id}">Create risk for missing checks</button>` : ''}</div></div></section></div>`;
  },
  vendors() {
    const u = U.vendors, l = S.vendors.filter((v) => u.c === 'All' || v.c === u.c), v = by('vendors', u.sel), miss = v.k.filter((x) => x !== 'Yes').length;
    return `<div class="split"><section class="p"><div class="ph"><h2>${S.vendors.length} vendors</h2>${seg('vendors.c', ['All', 'High', 'Medium', 'Low'], u.c, 'Importance')}</div><div class="pb"><table><thead><tr><th scope="col">Vendor</th><th scope="col">Service</th><th scope="col">Importance</th><th scope="col">Documents</th><th scope="col">Contract ends</th></tr></thead><tbody>${sort(l).map((x) => `<tr class="${x.id === u.sel ? 'sel' : ''}"><th scope="row"><button class="row" type="button" data-sel="${x.id}">${x.t}</button></th><td>${x.p}</td><td>${sev(x.c)}</td><td><span style="display:flex;gap:9px;align-items:center">${x.k.filter((q) => q === 'Yes').length} of 3<span class="bar" style="width:70px;--c:${x.k.every((q) => q === 'Yes') ? 'var(--bl)' : 'var(--red)'}"><i style="width:${100 * x.k.filter((q) => q === 'Yes').length / 3}%"></i></span></span></td><td>${day(x.d)}</td></tr>`).join('')}</tbody></table></div></section>
    <section class="p"><div class="ph"><h2>${v.t}</h2>${sev(v.c)}</div><div class="pb pad"><div class="d"><p>${v.p}. ${miss ? `${miss} document${miss > 1 ? 's' : ''} missing.` : 'All documents received.'}</p><div>${DOCS.map((n, i) => `<div class="tg" style="cursor:default"><span>${n}</span>${v.k[i] === 'Yes' ? chip('Received', 'green') : v.k[i] === 'Asked' ? `<button class="link" type="button" data-doc="${i}" data-to="Yes">Mark received</button>` : `<button class="link" type="button" data-doc="${i}" data-to="Asked">Request</button>`}</div>`).join('')}</div><div class="f"><label for="v1">Contract end date</label><input id="v1" type="date" data-vd value="${v.d}"></div><div class="f"><label for="v2">Importance</label><select id="v2" data-vc>${opts(['High', 'Medium', 'Low'], v.c)}</select></div></div></div></section></div>`;
  },
  evidence() {
    const u = U.evidence, q = u.q.toLowerCase(), l = S.files.filter((f) => (u.f === 'All' || f.f === u.f) && f.t.toLowerCase().includes(q));
    return `<section class="p"><div class="ph">${seg('evidence.f', ['All', ...FW()], u.f, 'Framework')}<label for="fq" class="sr">Filter files</label><input id="fq" type="search" placeholder="Filter files" value="${esc(u.q)}" style="margin-left:auto;width:180px"><button class="btn alt" type="button" data-pack>Export list</button><label class="btn" style="display:grid;place-items:center;cursor:pointer">Add file<input id="up" type="file" class="sr"></label></div><div class="pb">${l.length ? `<table><thead><tr><th scope="col">File</th><th scope="col">Framework</th><th scope="col">Added by</th><th scope="col">Added</th><th scope="col">Valid until</th><th scope="col">Status</th><th scope="col"><span class="sr">Actions</span></th></tr></thead><tbody>${l.map((f) => { const late = f.e < '2027-03-01'; return `<tr><th scope="row">${esc(f.t)}</th><td>${f.f}</td><td>${esc(f.o)}</td><td>${day(f.d)}</td><td>${day(f.e)}</td><td>${late ? chip('Expires soon', 'red') : chip('Valid', 'green')}</td><td>${late ? `<button class="link" type="button" data-renew="${f.id}">Renew</button>` : `<button class="link" type="button" data-fdel="${f.id}">Remove</button>`}</td></tr>`; }).join('')}</tbody></table>` : '<p class="none">No files match.</p>'}</div><p class="mut" style="padding:9px 14px;border-top:1px solid var(--line);font-size:12px">Demo only: a file you add stays on your device. Only its name appears here.</p></section>`;
  },
  reports() {
    const u = U.reports, o = open(), own = {};
    o.forEach((r) => { own[r.o] = (own[r.o] || 0) + 1; });
    const hb = (l, max) => l.map(([n, v, c]) => `<div class="hb"><span>${esc(n)}</span><div class="bar" style="--c:${c}"><i style="width:${max ? 100 * v / max : 0}%"></i></div><b style="font-weight:500">${v}</b></div>`).join('');
    const sv = ['High', 'Medium', 'Low'].map((s) => [s, o.filter((r) => r.s === s).length, COL[s]]), ow = Object.entries(own).sort((a, b) => b[1] - a[1]).map(([n, v]) => [n, v, 'var(--bl)']);
    return `<div class="rp"><section class="p"><div class="ph"><h2>Controls in place, <span id="rn">${pct(u.f)}% today</span></h2>${seg('reports.f', ['All', ...FW()], u.f, 'Framework')}${seg('reports.n', ['6 months', '12 months'], u.n + ' months', 'Period')}<button class="btn alt" type="button" data-csv>Export CSV</button><button class="btn" type="button" data-print>Print</button></div><div class="ch" id="chart"></div></section>
    <section class="p"><div class="ph"><h2>Open risks by owner</h2></div><div class="pb pad">${ow.length ? hb(ow, Math.max(...ow.map((x) => x[1]))) : '<p class="none">No open risks.</p>'}</div></section>
    <section class="p"><div class="ph"><h2>Open risks by severity</h2></div><div class="pb pad">${hb(sv, Math.max(1, ...sv.map((x) => x[1])))}</div></section></div>`;
  },
  team() {
    return `<div class="split"><section class="p"><div class="ph"><h2>${S.team.length} people</h2></div><div class="pb"><table><thead><tr><th scope="col">Name</th><th scope="col">Team</th><th scope="col">Role</th><th scope="col">Open risks</th><th scope="col"><span class="sr">Actions</span></th></tr></thead><tbody>${S.team.map((p) => `<tr><th scope="row"><span style="display:flex;gap:10px;align-items:center">${av(p.t)}${esc(p.t)}</span></th><td>${esc(p.p)}</td><td><select data-role="${p.id}" aria-label="Role for ${esc(p.t)}"${p.id === 1 ? ' disabled' : ''}>${opts(['Admin', 'Editor', 'Viewer'], p.r)}</select></td><td>${open().filter((r) => r.o === p.t).length}</td><td>${p.id === 1 ? '<span class="mut">You</span>' : `<button class="link" type="button" data-out="${p.id}">Remove</button>`}</td></tr>`).join('')}</tbody></table></div></section>
    <section class="p"><div class="ph"><h2>Add a person</h2></div><div class="pb pad"><form id="inv" class="d"><div class="f"><label for="i1">Name</label><input id="i1" name="t" required maxlength="40"></div><div class="f"><label for="i2">Team</label><input id="i2" name="p" required maxlength="40"></div><div class="f"><label for="i3">Role</label><select id="i3" name="r"><option>Editor</option><option>Viewer</option><option>Admin</option></select></div><button class="btn" type="submit">Add to demo</button></form><h3 style="font-size:14px;margin:20px 0 2px">What each role can do</h3><table class="perm"><thead><tr><th scope="col">&nbsp;</th><th scope="col">Admin</th><th scope="col">Editor</th><th scope="col">Viewer</th></tr></thead><tbody>${[['See everything', 1, 1, 1], ['Edit risks', 1, 1, 0], ['Manage people', 1, 0, 0]].map(([n, ...k]) => `<tr><th scope="row" style="font-weight:400">${n}</th>${k.map((x) => `<td>${x ? 'Yes' : 'No'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section></div>`;
  },
};

function chart() {
  const box = el('chart'); if (!box) return;
  const u = U.reports, w = box.clientWidth - 32, h = box.clientHeight - 22;
  if (w < 50 || h < 50) return;
  const T = Object.values(S.fw).reduce((a, x) => a + x[1], 0);
  const past = u.f === 'All' ? PAST.GDPR.map((_, i) => Math.round(FW().reduce((a, f) => a + PAST[f][i] * S.fw[f][1], 0) / T)) : PAST[u.f];
  const v = [...past, pct(u.f)].slice(-u.n), m = MONTHS.slice(-u.n), L = 34, B = 22, X = (i) => L + i * (w - L - 14) / (v.length - 1), Y = (p) => 8 + (1 - p / 100) * (h - B - 8);
  box.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Controls in place rose from ${v[0]}% in ${m[0]} to ${v[v.length - 1]}% in January">${[0, 25, 50, 75, 100].map((p) => `<line x1="${L}" x2="${w}" y1="${Y(p)}" y2="${Y(p)}" stroke="#f0f0f3"/><text x="0" y="${Y(p) + 4}">${p}%</text>`).join('')}<defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d8df5" stop-opacity=".28"/><stop offset="1" stop-color="#3d8df5" stop-opacity="0"/></linearGradient></defs><path d="M${X(0)} ${Y(0)}${v.map((p, i) => `L${X(i)} ${Y(p)}`).join('')}L${X(v.length - 1)} ${Y(0)}z" fill="url(#gr)"/><path d="M${v.map((p, i) => `${X(i)} ${Y(p)}`).join('L')}" fill="none" stroke="#3d8df5" stroke-width="2.2"/>${m.map((t, i) => `<text x="${X(i)}" y="${h - 3}" text-anchor="middle">${t}</text>`).join('')}<line id="cx" y1="8" y2="${h - B}" stroke="#9aa0ab" stroke-dasharray="3 4" visibility="hidden"/><rect id="cp" width="10" height="10" rx="5" fill="#3d8df5" stroke="#fff" stroke-width="2" x="${X(v.length - 1) - 5}" y="${Y(v[v.length - 1]) - 5}"/></svg><div class="tip" id="tp" hidden></div>`;
  const at = (i) => { const x = X(i), y = Y(v[i]); el('cx').setAttribute('x1', x); el('cx').setAttribute('x2', x); el('cx').setAttribute('visibility', 'visible'); el('cp').setAttribute('x', x - 5); el('cp').setAttribute('y', y - 5); const t = el('tp'); t.hidden = false; t.textContent = `${m[i]}: ${v[i]}%`; t.style.left = Math.min(w - 20, Math.max(50, x + 14)) + 'px'; t.style.top = Math.max(30, y - 6) + 'px'; };
  box.onpointermove = (e) => { const r = box.getBoundingClientRect(); at(Math.max(0, Math.min(v.length - 1, Math.round((e.clientX - r.left - 16 - L) / ((w - L - 14) / (v.length - 1)))))); };
  box.onpointerleave = () => { el('tp').hidden = true; el('cx').setAttribute('visibility', 'hidden'); el('cp').setAttribute('x', X(v.length - 1) - 5); el('cp').setAttribute('y', Y(v[v.length - 1]) - 5); };
}
new ResizeObserver(chart).observe(view);

let cur = 'overview';
function nav() {
  const n = { risks: open().length, rules: S.rules.filter((r) => !r.seen).length };
  el('nav').innerHTML = NAV.map(([k, t, d]) => `<a href="#${k}"${k === cur ? ' aria-current="page"' : ''}>${ico(d)}${t}${n[k] ? `<b>${n[k]}</b>` : ''}</a>`).join('');
  const q = pct('All'); el('ready').innerHTML = `<p>Audit ready<span>${q}%</span></p><div class="ticks" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i class="${i < Math.round(q * .22) ? 'on' : ''}"></i>`).join('')}</div><a class="btn alt" href="#reports" style="text-decoration:none">View report</a>`;
  el('stack').innerHTML = S.team.slice(0, 4).map((p) => av(p.t)).join('');
  const a = alerts(); el('bell').innerHTML = ico('M6 17V9a6 6 0 0 1 12 0v8zM3 17h18M10 21h4') + (a.length ? '<i></i>' : '');
  el('alerts').innerHTML = a.map((x) => `<a href="#${x.g}" data-go="${x.g}" data-id="${x.i}">${esc(x.t)}<small>${x.s}</small></a>`).join('') || '<p>No alerts right now.</p>';
}
function alerts() {
  return [...S.rules.filter((r) => !r.seen).map((r) => ({ g: 'rules', i: r.id, t: r.t, s: `New rule change, ${r.f}` })), ...sort(open()).filter((r) => r.d <= '2027-01-16').map((r) => ({ g: 'risks', i: r.id, t: r.t, s: r.d < TODAY ? 'Overdue' : `Due ${day(r.d)}` }))];
}
function draw() {
  const a = document.activeElement, keep = a && view.contains(a) ? (a.id ? '#' + a.id : [...a.attributes].filter((x) => x.name.startsWith('data-')).map((x) => `[${x.name}="${CSS.escape(x.value)}"]`).join('')) : '';
  const sc = [...view.querySelectorAll('.pb,.cards')].map((x) => x.scrollTop);
  view.innerHTML = V[cur](); [...view.querySelectorAll('.pb,.cards')].forEach((x, i) => { if (sc[i]) x.scrollTop = sc[i]; });
  if (keep) { const n = view.querySelector(keep); if (n) n.focus({ preventScroll: true }); }
  nav(); save(); if (cur === 'reports') chart();
}
function route() {
  const k = location.hash.slice(1), was = cur; cur = V[k] ? k : 'overview';
  const t = NAV.find((n) => n[0] === cur)[1]; el('title').textContent = t; document.title = `${t} | NOVA demo`;
  if (was !== cur) { view.innerHTML = ''; view.classList.remove('go'); void view.offsetWidth; view.classList.add('go'); }
  menu(false); pops(); draw(); window.scrollTo(0, 0);
}
const go = (g, id) => { if (U[g] && 'sel' in U[g] && id) { U[g].sel = +id; if (U[g].c) U[g].c = 'All'; if (g === 'risks') Object.assign(U.risks, { st: 'All', f: '', s: '' }); if (g === 'rules') U.rules.tab = 'All'; } if (location.hash === '#' + g) { pops(); draw(); } else location.hash = g; };
const menu = (on) => { el('side').classList.toggle('open', on); el('burger').setAttribute('aria-expanded', on); };
const pops = () => { el('hits').hidden = true; el('alerts').hidden = true; el('bell').setAttribute('aria-expanded', false); };
const csv = (name, rows) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map((c) => { let v = String(c); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast('File downloaded.'); };

document.addEventListener('click', (e) => {
  const b = e.target.closest('button,a,label'); if (!e.target.closest('.rel,.search')) pops();
  if (!b) return; const d = b.dataset;
  if (d.go) { e.preventDefault(); return go(d.go, d.id); }
  if (d.seg) { const [g, k] = d.seg.split('.'); U[g][k] = k === 'n' ? parseInt(d.v, 10) : k === 'one' ? d.v === 'New text' : d.v; return draw(); }
  if (d.sel) { U[cur].sel = +d.sel; draw(); if (innerWidth <= 860) { const s = view.querySelectorAll('.p')[1]; if (s) s.scrollIntoView({ block: 'start' }); } return; }
  if (d.done) { setStatus(by('risks', d.done), 'Done'); return draw(); }
  if (d.undo) { setStatus(by('risks', d.undo), 'To do'); return draw(); }
  if (d.del) { const r = by('risks', d.del); S.risks = S.risks.filter((x) => x !== r); U.risks.sel = (sort(open())[0] || {}).id; toast('Risk deleted.'); return draw(); }
  if (d.fw) { Object.assign(U.risks, { f: d.fw, s: '', st: 'Open', view: 'Table' }); const f = sort(open()).find((r) => r.f === d.fw); if (f) U.risks.sel = f.id; location.hash = 'risks'; return; }
  if (d.read) { const r = by('rules', d.read); r.seen = !r.seen; if (r.seen) log('read', r.t); return draw(); }
  if (d.action) { const r = by('rules', d.action); r.act = true; r.seen = true; U.risks.sel = addRisk(r.w, r.f, 'Medium', S.team[0].t, '2027-01-26'); toast('Action created. Find it under Risks.'); return draw(); }
  if (d.mrisk) { const m = by('models', d.mrisk); const id = addRisk(`${m.t}: add ${CHECKS.filter((_, i) => !m.k[i]).join(' and ').toLowerCase()}`, 'EU AI Act', m.c, m.o, '2027-01-26'); toast('Risk created.'); return go('risks', id); }
  if (d.doc) { by('vendors', U.vendors.sel).k[d.doc] = d.to; toast(d.to === 'Yes' ? 'Document received.' : 'Marked as requested. The demo sends no email.'); return draw(); }
  if (d.renew) { const f = by('files', d.renew); f.d = TODAY; f.e = '2028-01-12'; log('renewed', f.t); toast('Renewed for one year.'); return draw(); }
  if (d.fdel) { S.files = S.files.filter((f) => f.id !== +d.fdel); toast('File removed.'); return draw(); }
  if (d.out) { S.team = S.team.filter((p) => p.id !== +d.out); toast('Person removed.'); return draw(); }
  if ('pack' in d) return csv('nova-evidence-sample.csv', [['File', 'Framework', 'Added by', 'Added', 'Valid until'], ...S.files.map((f) => [f.t, f.f, f.o, f.d, f.e])]);
  if ('csv' in d) return csv('nova-report-sample.csv', [['Framework', 'Controls in place', 'Controls', 'Percent'], ...FW().map((f) => [f, ...S.fw[f], pct(f)]), [], ['Open risk', 'Framework', 'Severity', 'Owner', 'Due'], ...sort(open()).map((r) => [r.t, r.f, r.s, r.o, r.d])]);
  if ('print' in d) return window.print();
});
view.addEventListener('change', (e) => {
  const t = e.target, d = t.dataset;
  if (d.f) { const [g, k] = d.f.split('.'); U[g][k] = t.value; }
  else if (d.e) { const r = by('risks', U.risks.sel); if (d.e === 'st') setStatus(r, t.value); else if (d.e !== 'd' || t.value) { r[d.e] = t.value; toast('Saved.'); } }
  else if (d.check) { const m = by('models', U.models.sel); m.k[d.check] = t.checked ? 1 : 0; }
  else if (d.m) by('models', U.models.sel)[d.m] = t.value;
  else if ('vd' in d) { if (t.value) by('vendors', U.vendors.sel).d = t.value; }
  else if ('vc' in d) by('vendors', U.vendors.sel).c = t.value;
  else if (d.role) { by('team', d.role).r = t.value; toast('Role updated.'); }
  else if (t.id === 'up' && t.files[0]) { const f = U.evidence.f; S.files.unshift({ id: nid('files'), t: t.files[0].name, f: f === 'All' ? 'SOC 2' : f, o: 'Maya Rao', d: TODAY, e: '2028-01-12' }); log('added the file', t.files[0].name); toast('File added to the demo.'); }
  else return;
  draw();
});
view.addEventListener('input', (e) => { if (e.target.id === 'fq') { U.evidence.q = e.target.value; const p = e.target.selectionStart; draw(); const n = el('fq'); n.focus(); n.setSelectionRange(p, p); } });
view.addEventListener('submit', (e) => { e.preventDefault(); const f = new FormData(e.target); S.team.push({ id: nid('team'), t: f.get('t').trim() || 'New person', p: f.get('p').trim(), r: f.get('r') }); log('added', S.team[S.team.length - 1].t); toast('Person added. The demo sends no invite.'); draw(); });
let drag;
view.addEventListener('dragstart', (e) => { const c = e.target.closest('.kc'); if (c) { drag = c.dataset.sel; e.dataTransfer.setData('text/plain', drag); } });
view.addEventListener('dragover', (e) => { const c = e.target.closest('.col'); if (c && drag) { e.preventDefault(); view.querySelectorAll('.col').forEach((x) => x.classList.toggle('over', x === c)); } });
view.addEventListener('drop', (e) => { const c = e.target.closest('.col'); if (c && drag) { e.preventDefault(); U.risks.sel = +drag; setStatus(by('risks', drag), c.dataset.col); drag = null; draw(); } });
view.addEventListener('dragend', () => { drag = null; view.querySelectorAll('.over').forEach((x) => x.classList.remove('over')); });

const find = el('find');
find.addEventListener('input', () => {
  const q = find.value.trim().toLowerCase(), h = el('hits'); if (!q) { h.hidden = true; return; }
  const all = [...S.risks.map((x) => ['risks', x, 'Risk']), ...S.rules.map((x) => ['rules', x, 'Rule change']), ...S.models.map((x) => ['models', x, 'AI model']), ...S.vendors.map((x) => ['vendors', x, 'Vendor']), ...S.files.map((x) => ['evidence', x, 'Evidence']), ...S.team.map((x) => ['team', x, 'Person'])].filter(([, x]) => `${x.t} ${x.f || ''} ${x.p || ''}`.toLowerCase().includes(q)).slice(0, 8);
  h.innerHTML = all.map(([g, x, k], i) => `<a href="#${g}" class="${i ? '' : 'on'}" data-go="${g}" data-id="${x.id}">${esc(x.t)}<small>${k}</small></a>`).join('') || '<p>Nothing found.</p>'; h.hidden = false;
});
find.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = el('hits').querySelector('a.on'); if (a && !el('hits').hidden) { a.click(); find.value = ''; find.blur(); } } if (e.key === 'Escape') { pops(); find.blur(); } if (e.key.startsWith('Arrow')) { const l = [...el('hits').querySelectorAll('a')], i = l.findIndex((x) => x.classList.contains('on')); if (l.length && /Up|Down/.test(e.key)) { e.preventDefault(); l[i].classList.remove('on'); const n = l[(i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length]; n.classList.add('on'); n.scrollIntoView({ block: 'nearest' }); } } });
document.addEventListener('keydown', (e) => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !el('dlg').open) { e.preventDefault(); find.focus(); } if (e.key === 'Escape') { pops(); menu(false); } });
el('burger').innerHTML = ico('M3 6h18M3 12h18M3 18h18');
el('burger').onclick = () => menu(!el('side').classList.contains('open'));
el('bell').onclick = () => { const h = el('alerts'); h.hidden = !h.hidden; el('hits').hidden = true; el('bell').setAttribute('aria-expanded', !h.hidden); };
el('reset').onclick = () => { S = seed(); U.risks.sel = U.rules.sel = U.models.sel = U.vendors.sel = 1; toast('Demo data reset.'); draw(); };
el('new').onclick = () => {
  const d = el('dlg');
  d.innerHTML = `<form method="dialog"><h2 id="dt">New risk</h2><div class="f"><label for="n1">What is the risk?</label><input id="n1" required maxlength="90"></div><div class="two"><div class="f"><label for="n2">Framework</label><select id="n2">${opts(FW())}</select></div><div class="f"><label for="n3">Severity</label><select id="n3">${opts(['High', 'Medium', 'Low'], 'Medium')}</select></div></div><div class="two"><div class="f"><label for="n4">Owner</label><select id="n4">${opts(PEOPLE())}</select></div><div class="f"><label for="n5">Due date</label><input id="n5" type="date" value="2027-01-26" required></div></div><div class="act"><button class="btn" type="submit">Add risk</button><button class="btn alt" type="button" id="nx">Cancel</button></div></form>`;
  el('nx').onclick = () => d.close();
  d.querySelector('form').onsubmit = (e) => { e.preventDefault(); const t = el('n1').value.trim(); if (!t) return; const id = addRisk(t, el('n2').value, el('n3').value, el('n4').value, el('n5').value); d.close(); toast('Risk added.'); go('risks', id); };
  d.showModal();
};
addEventListener('hashchange', route);
route();
