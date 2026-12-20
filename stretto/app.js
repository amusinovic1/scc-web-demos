'use strict';

const byId = (id) => document.getElementById(id);
const menu = byId('meni');
const search = byId('search');
const filters = byId('menu-filters');
const results = byId('results');
const status = byId('results-status');
const languageButtons = byId('langs');
const clear = byId('clear');
const messages = {
  bs: {
    title: 'Meni', kicker: 'Jelovnik i piće', all: 'Sve', clear: 'Obriši',
    placeholder: 'Pretraži jelo, sastojak ili piće', categories: 'Kategorije menija', language: 'Jezik menija',
    prices: 'Cijene su prepisane iz javno dostupnog menija. Aktuelne cijene, dostupnost i alergene provjeri u restoranu.',
    source: 'Pogledaj izvorne fotografije menija', empty: 'Nema rezultata. Promijeni izraz ili odaberi „Sve“.',
    unpriced: 'Na upit', item: { one: 'stavka', few: 'stavke', other: 'stavki' },
  },
  en: {
    title: 'Menu', kicker: 'Food & drinks', all: 'All', clear: 'Clear',
    placeholder: 'Search dishes, ingredients or drinks', categories: 'Menu categories', language: 'Menu language',
    prices: 'Prices come from publicly shared menu photos. Ask the restaurant about current prices, availability and allergens.',
    source: 'View the original menu photos', empty: 'No matches. Try a different search or select “All”.',
    unpriced: 'Ask staff', item: { one: 'item', other: 'items' },
  },
};
let language = 'bs';
let category = 'all';

function make(tag, value, className) {
  const el = document.createElement(tag);
  if (value) el.textContent = value;
  if (className) el.className = className;
  return el;
}

function fold(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'dj');
}

const groups = MENU.map(([id, bs, en, rows]) => ({
  id, title: { bs, en }, items: rows.map(([name, english, price, ingredients = '', englishIngredients = '']) => ({
    names: { bs: name, en: english }, facts: { bs: ingredients, en: englishIngredients }, price,
    index: fold(`${name} ${english} ${ingredients} ${englishIngredients} ${bs} ${en}`),
  })),
}));

function updateFilters() {
  const labels = [['all', messages[language].all], ...groups.map(group => [group.id, group.title[language]])];
  function makeFilter([id, label]) {
    const button = make('button', label);
    button.type = 'button';
    button.dataset.category = id;
    button.setAttribute('aria-pressed', String(category === id));
    return button;
  }
  if (!filters.childElementCount) filters.append(...labels.map(makeFilter));
  for (const [i, [id, label]] of labels.entries()) {
    filters.children[i].textContent = label;
    filters.children[i].setAttribute('aria-pressed', String(category === id));
  }
}

function renderGroup(group, items, expanded) {
  const panel = make('details', '', 'menu-group');
  panel.open = expanded;
  const summary = make('summary');
  const indicator = make('span', '', 'disclosure');
  indicator.setAttribute('aria-hidden', 'true');
  summary.append(make('span', group.title[language]), indicator);
  const rows = make('ul', '', 'items');
  for (const item of items) {
    const row = make('li', '', 'item');
    const info = make('div');
    info.append(make('h3', item.names[language]));
    if (item.facts[language]) info.append(make('p', item.facts[language]));
    const numeric = item.price === null ? null : item.price.toFixed(2);
    const price = numeric ? `${language === 'bs' ? numeric.replace('.', ',') : numeric} KM` : messages[language].unpriced;
    row.append(info, make('p', price, 'price'));
    rows.append(row);
  }
  panel.append(summary, rows);
  return panel;
}

function render() {
  const words = fold(search.value).trim().split(/\s+/).filter(Boolean);
  const complete = category === 'all' && !words.length;
  const display = document.createDocumentFragment();
  let count = 0;
  for (const group of groups) {
    if (category !== 'all' && category !== group.id) continue;
    const matches = group.items.filter(item => words.every(word => item.index.includes(word)));
    if (!matches.length) continue;
    display.append(renderGroup(group, matches, !complete || count === 0));
    count += matches.length;
  }
  const labels = messages[language];
  if (!count) display.append(make('p', labels.empty, 'empty'));
  results.replaceChildren(display);
  const plural = new Intl.PluralRules(language).select(count);
  status.textContent = `${count} ${labels.item[plural] || labels.item.other}`;
  clear.hidden = !search.value;
}

function translate() {
  const labels = messages[language];
  menu.lang = language;
  byId('menu-title').textContent = labels.title;
  byId('menu-kicker').textContent = labels.kicker;
  byId('price-note').textContent = labels.prices;
  byId('menu-source').textContent = labels.source;
  byId('search-label').textContent = language === 'bs' ? 'Pretraži meni' : 'Search menu';
  search.placeholder = labels.placeholder;
  clear.textContent = labels.clear;
  filters.setAttribute('aria-label', labels.categories);
  languageButtons.setAttribute('aria-label', labels.language);
  for (const button of languageButtons.children) {
    button.setAttribute('aria-pressed', String(language === button.dataset.language));
  }
  updateFilters();
  render();
}

languageButtons.addEventListener('click', event => {
  const button = event.target.closest('[data-language]');
  if (!button) return;
  language = button.dataset.language;
  translate();
});
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  category = button.dataset.category;
  updateFilters();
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
    const nextCategory = link.dataset.category || 'all';
    if (!search.value && category === nextCategory) return;
    category = nextCategory;
    search.value = '';
    updateFilters();
    render();
  });
});

byId('map').addEventListener('toggle', event => {
  const slot = byId('map-slot');
  if (!event.currentTarget.open || slot.childElementCount) return;
  const url = new URL('https://www.openstreetmap.org/export/embed.html');
  url.search = new URLSearchParams({ bbox: '18.4042,43.8531,18.4131,43.8582', layer: 'mapnik', marker: '43.8556657,18.4086844' });
  const frame = make('iframe');
  frame.title = 'Stretto Caffe u Sarajevo City Centru na OpenStreetMapu';
  frame.src = url.href;
  frame.referrerPolicy = 'no-referrer';
  slot.append(frame);
});

translate();
languageButtons.hidden = false;
byId('interactive-menu').hidden = false;
