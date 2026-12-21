const search = document.querySelector('#search');
const buttons = [...document.querySelectorAll('[data-filter]')];
const groups = [...document.querySelectorAll('[data-group]')];
const status = document.querySelector('.status');
const empty = document.querySelector('.empty');
let active = 'all';

function normalize(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd').trim();
}

function update() {
  const query = normalize(search.value);
  const terms = query ? query.split(/\s+/) : [];
  let count = 0;
  for (const group of groups) {
    let matches = 0;
    for (const row of group.querySelectorAll('li')) {
      const text = normalize(row.innerText || row.textContent);
      row.hidden = !terms.every(term => text.includes(term));
      if (!row.hidden) matches++;
    }
    group.hidden = (active !== 'all' && active !== group.dataset.group) || !matches;
    if (!group.hidden) count += matches;
  }
  empty.hidden = count > 0;
  status.textContent = query || active !== 'all' ? `Broj rezultata: ${count}.` : '';
}

document.querySelector('.filter').hidden = false;
search.addEventListener('input', update);
for (const button of buttons) {
  button.addEventListener('click', () => {
    active = button.dataset.filter;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    update();
  });
}

const map = document.querySelector('#map');
const mapSlot = document.querySelector('#map-slot');
map.addEventListener('toggle', () => {
  if (!map.open || mapSlot.firstElementChild) return;
  const frame = document.createElement('iframe');
  frame.title = 'Mapa Sarajevo City Centra';
  frame.src = 'https://www.openstreetmap.org/export/embed.html?bbox=18.40005,43.85229,18.41465,43.85849&layer=mapnik&marker=43.85539,18.40735';
  mapSlot.append(frame);
});
