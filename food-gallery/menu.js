const sarajevoDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Sarajevo', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function today() {
  const values = Object.fromEntries(sarajevoDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function dateLabel(date) {
  const [year, month, day] = date.split('-').map(Number);
  return `${day}. ${month}. ${year}.`;
}

export function validateMenu(data) {
  if (!data || typeof data.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return null;
  const parsed = new Date(`${data.date}T12:00:00Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== data.date) return null;
  if (!Array.isArray(data.items) || !data.items.length || data.items.length > 40) return null;

  const items = [];
  for (const item of data.items) {
    if (!item || typeof item.name !== 'string' || typeof item.price !== 'string' || typeof item.note !== 'string') return null;
    const name = item.name.trim();
    const price = item.price.trim().replace(',', '.');
    const note = item.note.trim();
    if (!name || name.length > 90 || note.length > 160) return null;
    if (price && (!/^\d{1,4}(?:\.\d{1,2})?$/.test(price) || Number(price) <= 0)) return null;
    items.push({ name, price: price ? Number(price).toFixed(2) : '', note });
  }
  return { date: data.date, items };
}

export function renderMenu(list, items) {
  list.replaceChildren();
  for (const item of items) {
    const row = document.createElement('li');
    const name = document.createElement('strong');
    const price = document.createElement('span');
    name.textContent = item.name;
    price.textContent = item.price ? `${item.price.replace('.', ',')} KM` : '';
    row.append(name, price);
    if (item.note) {
      const note = document.createElement('small');
      note.textContent = item.note;
      row.append(note);
    }
    list.append(row);
  }
}
