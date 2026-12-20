'use strict';

const byId = (id) => document.getElementById(id);
const form = byId('birthday-form');
const date = byId('date');
const draft = byId('draft');
const draftText = byId('draft-text');
const copyStatus = byId('copy-status');
const localDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Sarajevo', dateStyle: 'short' });

function updateDateMinimum() {
  date.min = localDate.format(new Date());
}

function formatDate(value) {
  const [year, month, day] = value.split('-');
  return `${day}.${month}.${year}.`;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  updateDateMinimum();
  if (!form.reportValidity()) return;

  const age = byId('age').value.trim();
  const slot = byId('slot').value;
  const notes = byId('notes').value.trim();
  const topics = new FormData(form).getAll('topic');
  const lines = [
    'Pozdrav! Zanima me dječiji rođendan u PlayLandu u SCC-u.',
    date.value ? `Željeni datum: ${formatDate(date.value)}` : 'Datum je fleksibilan.',
    `Okviran broj djece: ${byId('guests').value}.`,
  ];
  if (age) lines.push(`Uzrast: ${age}.`);
  if (slot) lines.push(`Dio dana: ${slot.toLowerCase()}.`);
  if (topics.length) lines.push(`Zanimaju me detalji o ${topics.join(', ')}.`);
  if (notes) lines.push(`Napomena: ${notes}`);
  lines.push('Možete li mi javiti koji su termini slobodni? Hvala!');

  draftText.textContent = lines.join('\n');
  copyStatus.textContent = '';
  form.hidden = true;
  draft.hidden = false;
  byId('draft-title').focus();
});

byId('edit').addEventListener('click', () => {
  draft.hidden = true;
  form.hidden = false;
  date.focus();
});

byId('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draftText.textContent);
    copyStatus.textContent = 'Upit je kopiran.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(draftText);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Upit je označen. Kopiraj tekst iz menija uređaja.';
  }
});

byId('map').addEventListener('toggle', event => {
  const slot = byId('map-slot');
  if (!event.currentTarget.open || slot.childElementCount) return;
  const url = new URL('https://www.openstreetmap.org/export/embed.html');
  url.search = new URLSearchParams({ bbox: '18.4029,43.8529,18.4124,43.8582', layer: 'mapnik', marker: '43.85539,18.40735' });
  const frame = document.createElement('iframe');
  frame.title = 'Sarajevo City Centar, ulaz za PlayLand na četvrtom spratu';
  frame.src = url.href;
  frame.referrerPolicy = 'no-referrer';
  slot.append(frame);
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateDateMinimum();
});

updateDateMinimum();
form.hidden = false;
