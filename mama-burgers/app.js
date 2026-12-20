'use strict';

const byId = (id) => document.getElementById(id);
const search = byId('search');
const clear = byId('clear');
const filterBar = byId('filters');
const list = byId('menu-list');
const dialog = byId('dish');
const plural = new Intl.PluralRules('bs');
const itemLabel = { one: 'stavka', few: 'stavke', other: 'stavki' };
let active = 'all';
let lastTrigger = null;

const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'dj');
const money = (price) => `${price.toFixed(2).replace('.', ',')} KM`;
const groups = MENU.map(([id, title, entries]) => ({
  id, title, entries: entries.map(([name, price, details = '', photo = '']) => ({
    name, price, details, photo, category: id, title,
    searchable: normalize(`${name} ${details} ${title}`),
  })),
}));
const itemsByName = new Map(groups.flatMap(group => group.entries.map(dish => [dish.name, dish])));

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function setFilter(id) {
  active = id;
  for (const button of filterBar.children) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === active));
  }
}

function openDish(dish, trigger) {
  if (!dish || dialog.open) return;
  const photo = byId('dish-image');
  photo.hidden = !dish.photo;
  if (dish.photo) {
    photo.src = `assets/${dish.photo}.webp`;
    photo.alt = dish.name;
  }
  byId('dish-title').textContent = dish.name;
  byId('dish-category').textContent = dish.title;
  byId('dish-description').textContent = dish.details;
  byId('dish-price').textContent = money(dish.price);
  byId('dish-note').textContent = dish.category === 'kombinacije'
    ? 'Cijena odabira iz javnog menija. Provjeri ukupan iznos s burgerom na platformi.'
    : 'Cijena iz ponude za dostavu.';
  lastTrigger = trigger;
  dialog.showModal();
}

function renderGroup(group, entries, open) {
  const section = element('details', '', 'menu-group');
  section.open = open;
  const summary = element('summary');
  const icon = element('span');
  icon.setAttribute('aria-hidden', 'true');
  summary.append(element('span', group.title), icon);
  const rows = element('ul', '', 'menu-items');
  for (const dish of entries) {
    const row = element('li', '', 'menu-item');
    const button = element('button', '', 'item-button');
    button.type = 'button';
    button.dataset.item = dish.name;
    button.setAttribute('aria-haspopup', 'dialog');
    const text = element('span');
    text.append(element('span', dish.name, 'item-name'));
    if (dish.details) text.append(element('span', dish.details, 'item-description'));
    button.append(text, element('span', money(dish.price), 'item-price'));
    row.append(button);
    rows.append(row);
  }
  section.append(summary, rows);
  return section;
}

function render() {
  const words = normalize(search.value).trim().split(/\s+/).filter(Boolean)
    .map(word => word.length > 5 ? word.replace(/[aeiou]$/, '') : word);
  const fullMenu = active === 'all' && !words.length;
  const content = document.createDocumentFragment();
  let count = 0;
  for (const group of groups) {
    if (active !== 'all' && active !== group.id) continue;
    const found = group.entries.filter(item => words.every(word => item.searchable.includes(word)));
    if (!found.length) continue;
    content.append(renderGroup(group, found, !fullMenu || count === 0));
    count += found.length;
  }
  if (!count) content.append(element('p', 'Nema rezultata. Promijeni pretragu ili odaberi „Sve“.', 'empty'));
  list.replaceChildren(content);
  byId('status').textContent = `${count} ${itemLabel[plural.select(count)] || itemLabel.other}`;
  clear.hidden = !search.value;
}

for (const [id, label] of [['all', 'Sve'], ...groups.map(group => [group.id, group.title])]) {
  const button = element('button', label);
  button.type = 'button';
  button.dataset.filter = id;
  filterBar.append(button);
}

filterBar.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  setFilter(button.dataset.filter);
  render();
});
search.addEventListener('input', render);
clear.addEventListener('click', () => {
  search.value = '';
  render();
  search.focus();
});
list.addEventListener('click', event => {
  const trigger = event.target.closest('[data-item]');
  if (trigger) openDish(itemsByName.get(trigger.dataset.item), trigger);
});
document.querySelectorAll('[data-feature]').forEach(link => {
  link.addEventListener('click', event => {
    const item = itemsByName.get(link.dataset.feature);
    if (!item) return;
    event.preventDefault();
    openDish(item, link);
  });
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  lastTrigger?.focus({ preventScroll: true });
  lastTrigger = null;
});
document.querySelectorAll('a[href="#meni"]:not([data-feature])').forEach(link => {
  link.addEventListener('click', () => {
    if (!search.value && active === 'all') return;
    search.value = '';
    setFilter('all');
    render();
  });
});

byId('map').addEventListener('toggle', event => {
  const slot = byId('map-slot');
  if (!event.currentTarget.open || slot.childElementCount) return;
  const url = new URL('https://www.openstreetmap.org/export/embed.html');
  url.search = new URLSearchParams({ bbox: '18.4030,43.8529,18.4124,43.8581', layer: 'mapnik', marker: '43.8553759,18.4075831' });
  const frame = element('iframe');
  frame.title = 'Mama Burgers u Sarajevo City Centru na OpenStreetMapu';
  frame.src = url.href;
  frame.referrerPolicy = 'no-referrer';
  slot.append(frame);
});

setFilter('all');
render();
byId('menu-app').hidden = false;
