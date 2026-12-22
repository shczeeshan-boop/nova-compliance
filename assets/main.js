// NOVA site: feature tabs, mobile menu, sign-up form, dashboard filter and export
const $ = (s, r = document) => [...r.querySelectorAll(s)];
const show = (key, on) => {
  $(`[data-if="${key}"]`).forEach((e) => { e.hidden = !on; });
  $(`[data-exp="${key}"]`).forEach((e) => e.setAttribute('aria-expanded', on));
};
const actions = {
  menu: () => show('open', $('[data-if="open"]')[0].hidden),
  assign: () => { show('todo', false); show('done', true); },
};
[0, 1, 2].forEach((n) => { actions['pick' + n] = () => [0, 1, 2].forEach((i) => show('on' + i, i === n)); });
$('[data-click]').forEach((b) => b.addEventListener('click', () => actions[b.dataset.click]()));
$('[data-if="open"] a').forEach((a) => a.addEventListener('click', () => show('open', false)));

$('[data-submit]').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  $('[data-name]').forEach((n) => { n.textContent = f.elements.name.value; });
  show('form', false);
  show('sent', true);
}));

const filter = document.getElementById('q');
const rows = $('#risks tbody tr');
if (filter) filter.addEventListener('input', () => {
  const q = filter.value.trim().toLowerCase();
  rows.forEach((r) => { r.hidden = !r.textContent.toLowerCase().includes(q); });
  document.getElementById('none').hidden = rows.some((r) => !r.hidden);
});
const exp = document.getElementById('export');
if (exp) exp.addEventListener('click', () => {
  const cells = (r) => $('th,td', r).map((c) => '"' + c.textContent.trim().replace(/"/g, '""') + '"').join(',');
  const csv = [cells($('#risks thead tr')[0]), ...rows.filter((r) => !r.hidden).map(cells)].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'nova-open-risks-sample.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
