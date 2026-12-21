import { today, dateLabel, validateMenu, renderMenu } from './menu.js';

const form = document.querySelector('.editor-form');
const rows = document.querySelector('#editor-rows');
const template = document.querySelector('#row-template');
const add = document.querySelector('#add');
const status = document.querySelector('#editor-status');
const preview = document.querySelector('.editor-preview');
const storageKey = 'food-gallery-menu-draft-v1';

function readForm() {
  const values = new FormData(form);
  const names = values.getAll('name');
  const prices = values.getAll('price');
  const notes = values.getAll('note');
  return { date: values.get('date'), items: names.map((name, index) => ({ name, price: prices[index], note: notes[index] })) };
}

function formChanged() {
  preview.hidden = true;
  status.textContent = '';
  try {
    localStorage.setItem(storageKey, JSON.stringify(readForm()));
  } catch {
    // Editing and downloading still work when storage is unavailable.
  }
}

function appendRow(item = { name: '', price: '', note: '' }) {
  const row = template.content.firstElementChild.cloneNode(true);
  for (const input of row.querySelectorAll('input')) input.value = item[input.name] || '';
  rows.append(row);
  add.disabled = rows.children.length >= 40;
  return row;
}

function readDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(storageKey));
    if (draft && typeof draft.date === 'string' && Array.isArray(draft.items)) {
      return { date: draft.date, items: draft.items.slice(0, 40).filter(item => item && typeof item === 'object') };
    }
  } catch {
    // Start with an empty draft when storage is missing or unreadable.
  }
  return { date: today(), items: [] };
}

const draft = readDraft();
form.elements.date.value = draft.date || today();
for (const item of draft.items) appendRow(item);
if (!rows.children.length) appendRow();
form.hidden = false;

form.addEventListener('input', formChanged);
add.addEventListener('click', () => {
  appendRow().querySelector('input').focus();
  formChanged();
});
rows.addEventListener('click', event => {
  const remove = event.target.closest('.remove');
  if (!remove) return;
  remove.closest('.editor-row').remove();
  if (!rows.children.length) appendRow();
  add.disabled = false;
  add.focus();
  formChanged();
});

function validFormMenu() {
  if (!form.reportValidity()) return null;
  const menu = validateMenu(readForm());
  if (!menu) status.textContent = 'Provjerite datum, naziv i cijene. Ako unosite cijenu, mora biti veća od 0 KM.';
  return menu;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const menu = validFormMenu();
  if (!menu) return;

  document.querySelector('#preview-date').textContent = dateLabel(menu.date);
  renderMenu(document.querySelector('#preview-list'), menu.items);
  preview.hidden = false;
  status.textContent = 'Pregled je spreman.';
  preview.scrollIntoView({ block: 'nearest' });
});

document.querySelector('#download').addEventListener('click', () => {
  const menu = validFormMenu();
  if (!menu) return;

  const file = new Blob([`${JSON.stringify(menu, null, 2)}\n`], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'dnevni-meni.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Datoteka je spremna za objavu u repozitoriju.';
});
