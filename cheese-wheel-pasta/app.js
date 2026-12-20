'use strict';

const byId = (id) => document.getElementById(id);
const shop = byId('menu-list');
const search = byId('search');
const clear = byId('clear');
const filters = byId('filters');
const form = byId('pasta-form');
const baseChoices = byId('pasta-bases');
const selection = byId('pasta-choice');
const copyStatus = byId('copy-status');
const plural = new Intl.PluralRules('bs');
const labels = { one: 'stavka', few: 'stavke', other: 'stavki' };
const filtersList = [['all', 'Sve'], ['pasta', 'Paste'], ['tortilje', 'Tortilje'], ['burgeri', 'Burgeri'], ['slatko', 'Deserti'], ['pica', 'Pića'], ['ostalo', 'Salate i ostalo']];
let category = 'all';

const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'dj');
const money = (value) => `${value.toFixed(2).replace('.', ',')} KM`;
const bases = MENU.find(group => group.id === 'baze').items.map(([name, price]) => ({ name: name.replace(/ baza$/, ''), price }));
const groups = MENU.map(group => ({
  ...group,
  items: group.items.map(([name, price, ingredients]) => ({
    name, price, ingredients, index: normalize(`${name} ${ingredients} ${group.title}`),
  })),
}));

function make(tag, content, className) {
  const child = document.createElement(tag);
  if (content) child.textContent = content;
  if (className) child.className = className;
  return child;
}

function setFilter(next) {
  category = next;
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
}

function drawGroup(group, items, open) {
  const details = make('details', '', 'menu-group');
  details.open = open;
  const header = make('summary');
  const symbol = make('span');
  symbol.setAttribute('aria-hidden', 'true');
  header.append(make('span', group.title), symbol);
  const rows = make('ul', '', 'menu-rows');
  for (const item of items) {
    const row = make('li', '', 'menu-row');
    const info = make('div');
    info.append(make('h3', item.name));
    if (item.ingredients) info.append(make('p', item.ingredients));
    row.append(info, make('p', money(item.price), 'price'));
    rows.append(row);
  }
  details.append(header, rows);
  return details;
}

function render() {
  const words = normalize(search.value).trim().split(/\s+/).filter(Boolean)
    .map(word => word.length > 5 ? word.replace(/[aeiou]$/, '') : word);
  const full = category === 'all' && !words.length;
  const content = document.createDocumentFragment();
  let count = 0;
  for (const group of groups) {
    if (category !== 'all' && category !== group.filter) continue;
    const matches = group.items.filter(item => words.every(word => item.index.includes(word)));
    if (!matches.length) continue;
    content.append(drawGroup(group, matches, !full || group.id === 'paste'));
    count += matches.length;
  }
  if (!count) content.append(make('p', 'Nema rezultata. Promijeni pretragu ili odaberi „Sve“.', 'empty'));
  shop.replaceChildren(content);
  byId('status').textContent = `${count} ${labels[plural.select(count)] || labels.other}`;
  clear.hidden = !search.value;
}

for (const [id, title] of filtersList) {
  const button = make('button', title);
  button.type = 'button';
  button.dataset.filter = id;
  filters.append(button);
}

filters.addEventListener('click', event => {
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
document.querySelectorAll('a[href="#meni"]').forEach(link => {
  link.addEventListener('click', () => {
    search.value = link.dataset.recipe || '';
    setFilter(link.dataset.recipe ? 'pasta' : 'all');
    render();
  });
});

for (const [i, base] of bases.entries()) {
  const label = make('label', '', 'base-choice');
  const input = make('input');
  input.type = 'radio';
  input.name = 'base';
  input.value = String(i);
  input.checked = i === 0;
  label.append(input, make('span', base.name));
  baseChoices.append(label);
}

function updateChoice() {
  const choices = new FormData(form);
  const base = bases[Number(choices.get('base'))];
  if (!base) return;
  const sauce = choices.get('sauce');
  const addons = choices.getAll('addon');
  selection.textContent = [base.name, sauce, ...addons].join(' · ');
  byId('base-price').textContent = `Cijena baze ${money(base.price)}`;
  byId('gluten-note').hidden = !base.name.includes('Gluten Free');
  copyStatus.textContent = '';
}

form.addEventListener('change', updateChoice);
form.addEventListener('submit', event => event.preventDefault());
byId('copy-choice').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(selection.textContent);
    copyStatus.textContent = 'Izbor je kopiran.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(selection);
    const highlight = window.getSelection();
    highlight.removeAllRanges();
    highlight.addRange(range);
    copyStatus.textContent = 'Izbor je označen. Kopiraj ga iz menija uređaja.';
  }
});

byId('map').addEventListener('toggle', event => {
  const slot = byId('map-slot');
  if (!event.currentTarget.open || slot.childElementCount) return;
  const url = new URL('https://www.openstreetmap.org/export/embed.html');
  url.search = new URLSearchParams({ bbox: '18.4035,43.8526,18.4127,43.8581', layer: 'mapnik', marker: '43.8553997,18.4081149' });
  const map = make('iframe');
  map.title = 'Lokacija Cheese Wheel Pasta u Sarajevo City Centru';
  map.src = url.href;
  map.referrerPolicy = 'no-referrer';
  slot.append(map);
});

setFilter('all');
render();
byId('menu-app').hidden = false;
form.hidden = false;
updateChoice();
