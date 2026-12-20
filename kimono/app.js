'use strict';

const byId = (id) => document.getElementById(id);
const categories = [
  ['sve', 'Sve'], ['sushi', 'Sushi'], ['topla', 'Wok i topla jela'],
  ['supe', 'Ramen i supe'], ['dorucak', 'Doručak'], ['deserti', 'Deserti'],
  ['pice', 'Piće'], ['posebno', 'Posebna ponuda'], ['ostalo', 'Salate i ostalo'],
];
const newDishCategories = {
  'Spicy chicken ramen': 'supe', 'Hokaido supa': 'supe',
  'Katsu onion rings tuna': 'topla', 'Gyoze vegan': 'topla', 'Gyoza apple': 'deserti',
  'Black hokaido roll': 'sushi', 'Kimono vegan roll': 'sushi',
  'Nera Etwa roll': 'sushi', 'Tempura shrimp roll': 'sushi',
};
const dishPhotos = {
  'California Roll': 'california', 'Samurai Platter': 'samurai',
  'Spicy chicken ramen': 'ramen', 'Kimono vegan roll': 'vegan',
};
const plural = new Intl.PluralRules('bs-BA');
const itemLabel = { one: 'stavka', few: 'stavke', other: 'stavki' };
const search = byId('pretraga');
const list = byId('menu-list');
const status = byId('menu-status');
const clear = byId('clear');
const filters = byId('filters');
let selected = 'sve';

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function normalize(value) {
  return value.toLocaleLowerCase('bs').normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'dj');
}

function renderGroup(group, items, open) {
  const details = element('details', '', 'menu-group');
  details.open = open;
  const summary = element('summary');
  const icon = element('span');
  icon.setAttribute('aria-hidden', 'true');
  summary.append(element('span', group.title), icon);
  const rows = element('ul', '', 'menu-items');
  for (const { name, price, ingredients } of items) {
    const row = element('li', '', 'menu-item');
    const info = element('div', '', 'item-info');
    if (dishPhotos[name]) {
      const photo = element('img');
      photo.src = `assets/${dishPhotos[name]}.webp`;
      photo.alt = '';
      photo.loading = 'lazy';
      photo.width = 56;
      photo.height = 56;
      info.append(photo);
    }
    const copy = element('div');
    copy.append(element('h3', name));
    if (ingredients) copy.append(element('p', ingredients));
    info.append(copy);
    row.append(info, element('p', `${price.toFixed(2).replace('.', ',')} KM`, 'price'));
    rows.append(row);
  }
  details.append(summary, rows);
  return details;
}

function setCategory(category) {
  selected = category;
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.category === selected));
  }
}

const groups = MENU_GROUPS.map(group => ({
  ...group,
  items: group.items.map(([name, price, ingredients]) => ({
    name, price, ingredients, searchable: normalize(`${name} ${ingredients} ${group.title}`),
  })),
}));

function render() {
  const query = normalize(search.value).trim();
  const terms = query.split(/\s+/).filter(Boolean);
  clear.hidden = !search.value;
  const fullMenu = selected === 'sve' && !terms.length;
  const displayed = document.createDocumentFragment();
  let matches = 0;
  for (const group of groups) {
    const items = group.items.filter(item => {
      const inCategory = selected === 'sve' || group.filter === selected
        || (group.id === 'novo' && newDishCategories[item.name] === selected);
      return inCategory && terms.every(term => item.searchable.includes(term));
    });
    if (!items.length) continue;
    displayed.append(renderGroup(group, items, !fullMenu || matches === 0));
    matches += items.length;
  }
  if (!matches) displayed.append(element('p', 'Nema rezultata. Promijeni pretragu ili odaberi „Sve“.', 'menu-empty'));
  list.replaceChildren(displayed);
  status.textContent = `${matches} ${itemLabel[plural.select(matches)]} u prikazu`;
}

for (const [key, label] of categories) {
  const button = element('button', label);
  button.type = 'button';
  button.dataset.category = key;
  filters.append(button);
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  setCategory(button.dataset.category);
  render();
});
search.addEventListener('input', render);
clear.addEventListener('click', () => {
  search.value = '';
  render();
  search.focus();
});

document.querySelectorAll('[data-dish]').forEach(link => {
  link.addEventListener('click', () => {
    search.value = link.dataset.dish;
    setCategory('sve');
    render();
  });
});

document.querySelectorAll('a[href="#meni"]:not([data-dish])').forEach(link => {
  link.addEventListener('click', () => {
    if (!search.value && selected === 'sve') return;
    search.value = '';
    setCategory('sve');
    render();
  });
});

byId('map').addEventListener('toggle', (event) => {
  const slot = byId('map-slot');
  if (!event.currentTarget.open || slot.childElementCount) return;
  const frame = document.createElement('iframe');
  const url = new URL('https://www.openstreetmap.org/export/embed.html');
  url.search = new URLSearchParams({
    bbox: '18.4016,43.8529,18.4129,43.8582',
    layer: 'mapnik',
    marker: '43.85539,18.40735',
  });
  frame.title = 'Mapa Sarajeva s označenim Sarajevo City Centrom';
  frame.src = url.href;
  frame.referrerPolicy = 'no-referrer';
  slot.append(frame);
});

setCategory('sve');
render();
byId('menu-app').hidden = false;
