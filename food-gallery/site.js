import { today, dateLabel, validateMenu, renderMenu } from './menu.js';

async function loadMenu() {
  try {
    const response = await fetch('./dnevni-meni.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const menu = validateMenu(await response.json());
    if (!menu || menu.date !== today()) return;

    document.querySelector('#menu-date').textContent = dateLabel(menu.date);
    renderMenu(document.querySelector('#menu-list'), menu.items);
    document.querySelector('#menu-fallback').hidden = true;
    document.querySelector('#menu-live').hidden = false;
  } catch {
    // The phone link in the fallback remains available if the menu cannot load.
  }
}

loadMenu();

const map = document.querySelector('#map');
const mapSlot = document.querySelector('#map-slot');
map.addEventListener('toggle', () => {
  if (!map.open || mapSlot.firstElementChild) return;
  const frame = document.createElement('iframe');
  frame.title = 'Mapa Sarajevo City Centra';
  frame.src = 'https://www.openstreetmap.org/export/embed.html?bbox=18.40005,43.85229,18.41465,43.85849&layer=mapnik&marker=43.85539,18.40735';
  mapSlot.append(frame);
});
