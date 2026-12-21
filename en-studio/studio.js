const search = document.querySelector('#service-search');
const status = document.querySelector('#search-status');
const clear = document.querySelector('.clear');
const groups = Array.from(document.querySelectorAll('.service-group'), (element) => ({
  element,
  rows: Array.from(element.querySelectorAll('.service-row'), (row) => ({
    element: row,
    text: normalize(`${row.textContent} ${element.querySelector('summary').textContent}`),
  })),
}));
const empty = document.querySelector('.empty-state');
let previouslyOpen;

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    .replaceAll('đ', 'd').replace(/\bbrad[aeu]\b/g, 'brad').trim();
}

function filterServices() {
  const query = normalize(search.value);
  const terms = query ? query.split(/\s+/) : [];
  let matches = 0;

  if (query && !previouslyOpen) {
    previouslyOpen = groups.map(({ element }) => element.open);
  }

  groups.forEach(({ element, rows }, index) => {
    for (const row of rows) {
      row.element.hidden = !terms.every((term) => row.text.includes(term));
    }
    const count = rows.filter(({ element: row }) => !row.hidden).length;
    element.hidden = count === 0;
    if (query) element.open = count > 0;
    else if (previouslyOpen) element.open = previouslyOpen[index];
    matches += count;
  });

  if (!query) previouslyOpen = undefined;
  empty.hidden = matches > 0;
  clear.hidden = search.value.length === 0;
  status.textContent = query ? `Broj pronađenih usluga: ${matches}.` : '';
}

document.querySelector('.filter').hidden = false;
search.addEventListener('input', filterServices);
clear.addEventListener('click', () => {
  search.value = '';
  filterServices();
  search.focus();
});
filterServices();

const map = document.querySelector('#map');
const mapSlot = document.querySelector('#map-slot');
map.addEventListener('toggle', () => {
  if (!map.open || mapSlot.firstElementChild) return;
  const frame = document.createElement('iframe');
  frame.title = 'Mapa Sarajevo City Centera';
  frame.src = 'https://www.openstreetmap.org/export/embed.html?bbox=18.399849,43.852385,18.414449,43.858585&layer=mapnik&marker=43.855485,18.407149';
  mapSlot.append(frame);
});
