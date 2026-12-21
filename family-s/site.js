const form = document.querySelector('#order-form');
const kind = form.elements.kind;
const date = form.elements.date;
const draft = document.querySelector('#draft');
const draftText = document.querySelector('#draft-text');
const status = document.querySelector('#status');
const localDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Sarajevo', year: 'numeric', month: '2-digit', day: '2-digit' });
const amountLabel = new Intl.NumberFormat('bs-BA', { useGrouping: false, maximumFractionDigits: 2 });

function setMinimumDate() {
  const fields = Object.fromEntries(localDay.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  date.min = `${fields.year}-${fields.month}-${fields.day}`;
}

function invalidateDraft() {
  draft.hidden = true;
  status.textContent = '';
}

function formatDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return `${day}. ${month}. ${year}.`;
}

setMinimumDate();
date.addEventListener('focus', setMinimumDate);
document.querySelector('.order-panel').hidden = false;
document.querySelectorAll('[data-kind]').forEach(link => {
  link.addEventListener('click', () => {
    kind.value = link.dataset.kind;
    invalidateDraft();
    kind.focus({ preventScroll: true });
  });
});

form.addEventListener('input', invalidateDraft);
form.addEventListener('submit', event => {
  event.preventDefault();
  setMinimumDate();
  if (!form.reportValidity()) return;

  const order = new FormData(form);
  const occasion = order.get('occasion').trim();
  const notes = order.get('notes').trim();
  const budget = order.get('budget');
  const day = order.get('date');
  const details = [
    `Vrsta: ${order.get('kind')}`,
    occasion && `Povod: ${occasion}`,
    day && `Datum: ${formatDate(day)}`,
    budget && `Budžet: ${amountLabel.format(Number(budget)).replace('.', ',')} KM`,
    order.get('handover'),
    notes && `Želje: ${notes}`,
  ];

  draftText.value = details.filter(Boolean).join('\n');
  draft.hidden = false;
  status.textContent = 'Upit je spreman za poziv.';
  draftText.focus({ preventScroll: true });
  draft.scrollIntoView({ block: 'nearest' });
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draftText.value);
    status.textContent = 'Upit je kopiran.';
  } catch {
    draftText.focus();
    draftText.select();
    status.textContent = 'Tekst je označen. Odaberite opciju Kopiraj na uređaju.';
  }
});

const map = document.querySelector('#map');
const mapSlot = document.querySelector('#map-slot');
map.addEventListener('toggle', () => {
  if (!map.open || mapSlot.firstElementChild) return;
  const frame = document.createElement('iframe');
  frame.title = 'Mapa Sarajevo City Centera';
  frame.src = 'https://www.openstreetmap.org/export/embed.html?bbox=18.40005,43.85229,18.41465,43.85849&layer=mapnik&marker=43.85539,18.40735';
  mapSlot.append(frame);
});
